'use client';

import Link from 'next/link';
import { Disclosure, Transition } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { CONTACT } from '@/lib/contact';
import TrackedWhatsAppLink from '@/components/analytics/TrackedWhatsAppLink';
import { SITE_FAQS } from '@/lib/content/site-faq';

const faqs = SITE_FAQS;

const FAQ_LOCATION_LINKS: Record<string, string> = {
  Indiranagar: '/locations/indiranagar',
  Jayanagar: '/locations/jayanagar',
  Malleshwaram: '/locations/malleshwaram',
};

function renderFaqAnswer(answer: string) {
  const parts = answer.split(/(Indiranagar|Jayanagar|Malleshwaram)/g);
  return parts.map((part, i) => {
    const href = FAQ_LOCATION_LINKS[part];
    if (!href) return part;
    return (
      <Link
        key={`${part}-${i}`}
        href={href}
        className="text-lux-gold underline underline-offset-4 hover:text-lux-ivory transition-colors"
      >
        {part}
      </Link>
    );
  });
}

export default function FAQ() {
  return (
    <div>
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <Disclosure key={index}>
            {({ open }) => (
              <div className="lux-accordion overflow-hidden transition-colors duration-500 hover:border-lux-gold/25">
                <Disclosure.Button className="flex w-full justify-between items-center gap-4 px-7 py-6 text-left hover:bg-white/[0.02] transition-colors">
                  <span className="font-display text-lg md:text-xl font-light text-lux-ivory pr-4">
                    {faq.question}
                  </span>
                  <ChevronDownIcon
                    className={`w-5 h-5 shrink-0 text-lux-gold transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
                    aria-hidden
                  />
                </Disclosure.Button>
                <Transition
                  enter="transition duration-300 ease-out"
                  enterFrom="opacity-0 -translate-y-1"
                  enterTo="opacity-100 translate-y-0"
                  leave="transition duration-200 ease-in"
                  leaveFrom="opacity-100"
                  leaveTo="opacity-0"
                >
                  <Disclosure.Panel className="px-7 pb-6 pt-0">
                    <p className="text-sm md:text-base text-lux-secondary font-light leading-[1.75]">
                      {renderFaqAnswer(faq.answer)}
                    </p>
                  </Disclosure.Panel>
                </Transition>
              </div>
            )}
          </Disclosure>
        ))}
      </div>
      <div className="mt-16">
        <p className="text-lux-secondary font-light mb-6">Still have questions?</p>
        <TrackedWhatsAppLink
          href={CONTACT.waUrlForHome()}
          source="faq_page"
          target="_blank"
          rel="noopener noreferrer"
          className="lux-btn-primary"
        >
          Ask on WhatsApp
        </TrackedWhatsAppLink>
      </div>
    </div>
  );
}
