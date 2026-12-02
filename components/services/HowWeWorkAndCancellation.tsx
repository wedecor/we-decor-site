import { CANCELLATION_POLICY } from '@/lib/local-seo/north-blr';
import { FREE_SITE_VISIT } from '@/lib/content/business-facts';

const STEPS = [
  {
    step: '01',
    title: 'Site visit / photos on WhatsApp',
    detail: `Share photos on WhatsApp or book a ${FREE_SITE_VISIT}.`,
  },
  {
    step: '02',
    title: 'Floor plan + quote',
    detail: 'Receive a clear layout plan and an itemized quote for your event.',
  },
  {
    step: '03',
    title: 'Setup on the morning of the event',
    detail: 'Our crew arrives early with fresh florals, frames, and lighting tested on site.',
  },
  {
    step: '04',
    title: 'Teardown included',
    detail: 'After the ceremony wraps, we dismantle and clear everything cleanly.',
  },
] as const;

export default function HowWeWorkAndCancellation() {
  const policy = CANCELLATION_POLICY;

  return (
    <>
      <section className="lux-section bg-lux-bg border-t border-white/[0.06]">
        <div className="lux-container">
          <h2 className="lux-heading-sm mb-8">How we work</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STEPS.map((item) => (
              <div key={item.step} className="lux-panel p-5">
                <p className="text-xs tracking-[0.2em] text-lux-gold font-medium mb-2">
                  STEP {item.step}
                </p>
                <h3 className="font-display text-lg text-lux-ivory mb-2">{item.title}</h3>
                <p className="text-sm text-lux-muted leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {policy !== null ? (
        <section className="lux-section bg-lux-bg border-t border-white/[0.06]">
          <div className="lux-container max-w-4xl">
            <h2 className="lux-heading-sm mb-4">Booking &amp; cancellation policy</h2>
            <p className="text-sm md:text-base text-lux-muted mb-3">
              Advance to confirm your date: {policy.advancePercent}%
              {policy.noticeDays ? ` · Cancellation notice: ${policy.noticeDays} days` : ''}
            </p>
            <ul className="space-y-1.5 text-sm text-lux-muted list-disc pl-5 m-0">
              {policy.refundRules.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </>
  );
}
