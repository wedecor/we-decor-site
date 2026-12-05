'use client';

import React, { useCallback, useEffect, useRef, useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { CONTACT } from '@/lib/contact';
import { trackLeadSubmitFailure, trackLeadSubmitSuccess } from '@/lib/analytics/conversion-events';
import { trackFormSubmit, trackQuoteRequest } from '@/lib/analytics/events';
import TurnstileField from '@/components/TurnstileField';
import TrackedWhatsAppLink from '@/components/analytics/TrackedWhatsAppLink';
import EventTypeField from '@/components/contact/EventTypeField';
import EventDateField from '@/components/contact/EventDateField';
import LocationField from '@/components/contact/LocationField';
import type { EventTypeOption } from '@/lib/services/leads/eventTypeOptions';
import { buildWhatsAppEnquiryUrl } from '@/lib/services/leads/whatsappMessage';
import { stashLeadWhatsAppUrl } from '@/lib/services/leads/thankYouHandoff';

const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || '';

export type ContactFormEventType = EventTypeOption;
export type ContactFormArea = { slug: string; name: string };

type ContactFormProps = {
  eventTypes: ContactFormEventType[];
  areas: ContactFormArea[];
};

type FieldKey = 'name' | 'phone' | 'eventType' | 'eventDate' | 'location' | 'message';
const FIELD_KEYS: readonly FieldKey[] = [
  'name',
  'phone',
  'eventType',
  'eventDate',
  'location',
  'message',
];

type FieldErrors = Partial<Record<FieldKey | 'turnstile' | '_form', string>>;

type SubmitState = 'idle' | 'submitting' | 'success' | 'error';

/**
 * Failures the visitor cannot fix by editing the form. For these we offer the
 * enquiry on WhatsApp instead, so a broken backend never costs us the lead.
 */
const NO_FALLBACK_CODES = new Set(['VALIDATION_ERROR', 'CAPTCHA_FAILED', 'SPAM_DETECTED']);

export default function ContactForm({ eventTypes, areas }: ContactFormProps) {
  const router = useRouter();
  const [prefillLocation, setPrefillLocation] = useState('');
  const [submitState, setSubmitState] = useState<SubmitState>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [turnstileToken, setTurnstileToken] = useState('');
  const [fallbackWaUrl, setFallbackWaUrl] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const submitLock = useRef(false);

  const resetTurnstile = useCallback(() => {
    setTurnstileToken('');
  }, []);

  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get('area');
    const match = slug ? areas.find((a) => a.slug === slug) : undefined;
    if (match) setPrefillLocation(match.name);
  }, [areas]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitLock.current || submitState === 'submitting') return;

    setErrors({});
    setStatusMessage('');
    setFallbackWaUrl(null);
    const form = e.currentTarget;
    const fd = new FormData(form);

    let place: unknown = null;
    const placeRaw = String(fd.get('place') ?? '');
    if (placeRaw) {
      try {
        place = JSON.parse(placeRaw);
      } catch {
        place = null;
      }
    }

    const payload = {
      name: String(fd.get('name') ?? ''),
      phone: String(fd.get('phone') ?? ''),
      eventType: String(fd.get('eventType') ?? ''),
      eventDate: String(fd.get('eventDate') ?? '') || null,
      location: String(fd.get('location') ?? '') || null,
      message: String(fd.get('message') ?? ''),
      place,
      website: String(fd.get('website') ?? ''),
      turnstileToken: turnstileToken || undefined,
      pageUrl: typeof window !== 'undefined' ? window.location.href : undefined,
    };

    const clientWhatsAppUrl = () =>
      buildWhatsAppEnquiryUrl({
        name: payload.name,
        eventTypeLabel:
          eventTypes.find((t) => t.value === payload.eventType)?.label || payload.eventType,
        eventDate: payload.eventDate,
        area: payload.location,
        phone: payload.phone,
        message: payload.message,
      });

    if (TURNSTILE_SITE_KEY && !turnstileToken) {
      setErrors({ turnstile: 'Please complete the security check' });
      return;
    }

    submitLock.current = true;
    setSubmitState('submitting');
    // Attempts are `form_submit` only. `generate_lead` is reserved for a lead
    // the server confirmed it delivered — see trackLeadSubmitSuccess below.
    trackFormSubmit('contact_form', 'attempt');
    let succeeded = false;

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        credentials: 'same-origin',
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.success) {
        const details = data?.error?.details as
          Array<{ path: string; message: string }> | undefined;
        const fieldErrors: FieldErrors = {};
        if (details?.length) {
          for (const d of details) {
            const key = d.path as FieldKey;
            if (FIELD_KEYS.includes(key) && !fieldErrors[key]) {
              fieldErrors[key] = d.message;
            }
          }
        }
        const code = data?.error?.code as string | undefined;
        if (code === 'CAPTCHA_FAILED')
          fieldErrors.turnstile = 'Security check failed. Please try again.';
        if (code === 'RATE_LIMITED')
          fieldErrors._form = 'Too many attempts. Please wait or call us.';
        if (!fieldErrors._form) {
          fieldErrors._form =
            data?.error?.message || 'Could not send your enquiry. Please try again.';
        }
        setErrors(fieldErrors);
        setSubmitState('error');
        setStatusMessage('');
        requestAnimationFrame(() => {
          const ordered: readonly FieldKey[] = [
            'name',
            'phone',
            'eventType',
            'eventDate',
            'location',
            'message',
          ];
          const firstKey = ordered.find((k) => fieldErrors[k]);
          if (!firstKey) return;
          const id =
            firstKey === 'eventType'
              ? 'eventType-search'
              : firstKey === 'location'
                ? 'location-search'
                : firstKey;
          formRef.current?.querySelector<HTMLElement>(`#${id}`)?.focus();
        });
        if (!code || !NO_FALLBACK_CODES.has(code)) {
          const serverUrl = data?.error?.whatsappUrl as string | undefined;
          setFallbackWaUrl(
            serverUrl?.startsWith('https://wa.me/') ? serverUrl : clientWhatsAppUrl()
          );
        }
        trackLeadSubmitFailure(code || 'api_error');
        trackFormSubmit('contact_form', 'error', { reason: code || 'api_error' });
        resetTurnstile();
        return;
      }

      succeeded = true;
      setSubmitState('success');
      setStatusMessage(data.message || 'Thank you! We received your enquiry.');
      trackLeadSubmitSuccess({ leadId: data.leadId, eventType: payload.eventType });
      trackFormSubmit('contact_form', 'success', { event_type: payload.eventType });
      trackQuoteRequest('contact_form', { event_type: payload.eventType });

      // No window.open here: after an await the popup blocker eats it. The
      // thank-you page shows this link as a button instead.
      if (typeof data.whatsappUrl === 'string') stashLeadWhatsAppUrl(data.whatsappUrl);

      form.reset();
      setPrefillLocation('');
      resetTurnstile();
      router.push('/thank-you');
    } catch {
      setSubmitState('error');
      setErrors({
        _form: 'Network error. Please check your connection or send your enquiry on WhatsApp.',
      });
      setFallbackWaUrl(clientWhatsAppUrl());
      trackLeadSubmitFailure('network_error');
      trackFormSubmit('contact_form', 'error', { reason: 'network_error' });
      resetTurnstile();
    } finally {
      submitLock.current = false;
      if (!succeeded) {
        setSubmitState((s) => (s === 'submitting' ? 'error' : s));
      }
    }
  }

  const isSubmitting = submitState === 'submitting';

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      // space-y-10 put 65-89px between fields that are themselves only 53px
      // tall, so the form ran to 989px on a 812px phone — more gap than field,
      // and only two inputs visible at a time. 18px keeps it to one screen.
      className="space-y-[1.125rem] relative"
      noValidate
      aria-busy={isSubmitting}
    >
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" className="lux-label">
          Your name <span className="text-lux-gold">*</span>
        </label>
        <input
          id="name"
          name="name"
          required
          autoComplete="name"
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? 'name-error' : undefined}
          placeholder="Full name"
          className="lux-input"
        />
        {errors.name ? (
          <p id="name-error" className="text-lux-error text-xs mt-1 font-medium" role="alert">
            {errors.name}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor="phone" className="lux-label">
          Phone <span className="text-lux-gold">*</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? 'phone-error' : undefined}
          placeholder="+91 …"
          className="lux-input"
        />
        {errors.phone ? (
          <p id="phone-error" className="text-lux-error text-xs mt-1 font-medium" role="alert">
            {errors.phone}
          </p>
        ) : null}
      </div>

      <EventTypeField options={eventTypes} error={errors.eventType} />

      <EventDateField error={errors.eventDate} />

      <LocationField areas={areas} initialValue={prefillLocation} error={errors.location} />

      <div>
        <label htmlFor="message" className="lux-label">
          Event notes (optional)
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? 'message-error' : undefined}
          placeholder="Theme, venue, or budget range (optional)"
          className="lux-input resize-none min-h-[96px]"
        />
        {errors.message ? (
          <p id="message-error" className="text-lux-error text-xs mt-1 font-medium" role="alert">
            {errors.message}
          </p>
        ) : null}
      </div>

      {TURNSTILE_SITE_KEY ? (
        <div>
          <TurnstileField
            siteKey={TURNSTILE_SITE_KEY}
            onToken={setTurnstileToken}
            onExpire={resetTurnstile}
            onError={resetTurnstile}
          />
          {errors.turnstile ? (
            <p className="text-lux-error text-xs mt-1 font-medium" role="alert">
              {errors.turnstile}
            </p>
          ) : null}
        </div>
      ) : null}

      {errors._form ? (
        <p className="text-lux-error text-sm font-medium" role="alert">
          {errors._form}
        </p>
      ) : null}

      {fallbackWaUrl ? (
        <TrackedWhatsAppLink
          href={fallbackWaUrl}
          source="contact_form_fallback"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full lux-btn-secondary"
        >
          Send this enquiry on WhatsApp
        </TrackedWhatsAppLink>
      ) : null}

      {submitState === 'success' ? (
        <p className="text-lux-gold text-sm font-medium" role="status">
          {statusMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full lux-btn-primary disabled:opacity-75 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Sending…' : 'Submit enquiry'}
      </button>

      <div className="pt-4 border-t border-lux-line">
        <p className="text-xs text-lux-text-muted mb-1 tracking-wide">Direct line</p>
        <TrackedWhatsAppLink
          href={CONTACT.waUrl()}
          source="contact_form_direct_line"
          className="inline-flex min-h-[44px] items-center text-lux-gold font-light hover:underline transition-colors duration-300"
          target="_blank"
          rel="noopener noreferrer"
        >
          WhatsApp {CONTACT.primary.display}
        </TrackedWhatsAppLink>
      </div>
    </form>
  );
}
