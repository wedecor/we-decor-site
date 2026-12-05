'use client';

import { useEffect } from 'react';

export default function GlobalError({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body
        className="min-h-screen flex flex-col items-center justify-center p-8 text-center"
        style={{ background: '#fbf7ef', color: '#23262b', fontFamily: 'Georgia, serif' }}
      >
        <p className="text-xs uppercase tracking-[0.2em] mb-6" style={{ color: '#81632c' }}>
          Something went wrong
        </p>
        <h2 className="font-display text-3xl font-light mb-8">Please try again</h2>
        {/* global-error renders its own <html>, so it cannot use lux-btn-primary
            from globals.css — these styles are inlined on purpose and must be
            kept in step with it by hand. */}
        <button
          type="button"
          className="rounded-[4px] px-8 py-3.5 text-sm font-medium tracking-wide text-[#fbf7ef] transition-all duration-300 ease-out active:scale-[0.98]"
          style={{ background: '#23262b', border: '1px solid #23262b' }}
          onClick={reset}
        >
          Try again
        </button>
      </body>
    </html>
  );
}
