/** Inline critical CSS — first paint is ivory, before Tailwind hydrates. */
export default function CriticalStyles() {
  return (
    <style
      dangerouslySetInnerHTML={{
        __html: `
          :root {
            --lux-bg: #fbf7ef;
            --lux-elevated: #f4efe4;
            --lux-ivory: #23262b;
            --lux-ink: #23262b;
            /* Must match --lux-secondary in globals.css and textSecondary in
               lib/design/tokens.ts. Three files, one value, or body text
               shifts a shade after hydration. */
            --lux-secondary: #666a6e;
            --lux-gold: #81632c;
            --nav-height: 4.25rem;
          }
          @media (min-width: 768px) {
            :root { --nav-height: 5.75rem; }
          }
          html, body { margin: 0; background: var(--lux-bg); color: var(--lux-ivory); }
          /*
           * Desktop gets the aspect ratio, mobile gets a height.
           *
           * Desktop: aspect-ratio, not min-height: 88vh. The hero shows the
           * whole photograph, and an 88vh box on a wide viewport is ~2:1
           * against a 16:9 image, so object-cover sliced the top and bottom off.
           *
           * Mobile: 16/9 at 375px wide is a 211px strip — shorter than the
           * 564px of headline, body and buttons sitting on top of it, so
           * overflow:hidden clipped the lot and the h1 rendered at top:-293px,
           * off-screen. Every phone visitor saw a homepage with no headline.
           * Hence 100svh below 768px — 88svh left the trust strip peeking
           * under the floating WhatsApp control. Never give this element a
           * definite height its own content cannot fit inside.
           */
          .lux-hero-root {
            position: relative; isolation: isolate;
            display: flex; align-items: flex-end; overflow: hidden;
            background: var(--lux-bg);
            min-height: 100vh; min-height: 100svh;
          }
          @media (min-width: 768px) {
            .lux-hero-root { aspect-ratio: 16 / 9; min-height: max(56.25vw, 39rem); }
          }
          .lux-hero-media { position: absolute; inset: 0; z-index: 0; overflow: hidden; }
          .lux-hero-media img { object-fit: cover !important; width: 100% !important; height: 100% !important; }
          .lux-hero-content {
            position: relative; z-index: 2; width: 100%; max-width: 72rem;
            margin: 0 auto; padding: calc(var(--nav-height) + 1.5rem) 1.5rem 6.75rem;
            color: #fbf7ef;
          }
          @media (min-width: 768px) {
            .lux-hero-content { padding: calc(var(--nav-height) + 2rem) 1.5rem 5rem; }
          }
          .lux-nav-shell {
            position: fixed; top: 0; left: 0; right: 0; z-index: 100;
            background: rgba(251, 247, 239, 0.98);
            border-bottom: 1px solid rgba(228, 182, 82, 0.45);
          }
          @media (min-width: 768px) {
            .lux-nav-shell {
              background: rgba(251, 247, 239, 0.92);
              backdrop-filter: blur(14px);
              -webkit-backdrop-filter: blur(14px);
            }
          }
        `,
      }}
    />
  );
}
