import { Arrow, ButtonLink, StatusPill, Wordmark } from "./bits";

export function SiteHeader() {
  return (
    <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
      <Wordmark />
      <div className="flex items-center gap-3">
        <StatusPill />
        <a
          href="#trail"
          className="hidden h-10 items-center rounded-full border border-ink px-4 text-sm font-medium text-ink transition-colors duration-300 hover:bg-ink hover:text-paper md:inline-flex"
        >
          Peek inside
        </a>
      </div>
    </header>
  );
}

function Ridgeline() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 520"
      preserveAspectRatio="xMidYMax slice"
      className="block h-[240px] w-full sm:h-[320px] lg:h-auto"
    >
      <circle
        cx="1250"
        cy="120"
        r="52"
        fill="var(--sun)"
        className="animate-sunrise"
      />
      <path
        fill="var(--ridge-far)"
        d="M0 520V330l120-80 90 50 120-110 100 80 90-50 120 80 120-100 100 60 100-140 120-80 90 90 80-40 90 110 100-50v370Z"
      />
      <path
        fill="var(--ridge-snow)"
        d="m1080 40-40 27 18 5 12 18 16-20 16 18 18-8Z"
      />
      <path
        fill="var(--ridge-mid)"
        d="M0 520V400l140-60 120 50 140-90 120 70 140-50 140 80 140-90 120 70 140-90 120 80 120-50v200Z"
      />
      <path
        fill="none"
        stroke="var(--crimson-text)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="2 12"
        d="M720 520c20-50-30-80 40-110s140-30 170-90 70-120 100-190 40-60 50-86"
      />
      <g className="text-crimson-text">
        <path
          d="M1080 42V6"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path d="m1081 7 22 9h-13l13 11h-22Z" fill="currentColor" />
      </g>
      <path
        fill="var(--paper-2)"
        d="M0 520v-60c200-40 320 10 520-10 180-18 300 30 480 5 180-25 300 15 440-15v80Z"
      />
    </svg>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden="true" className="contours absolute inset-0" />
      <SiteHeader />
      <div className="relative mx-auto w-full max-w-6xl px-5 pt-10 sm:px-8 sm:pt-16 lg:pt-20">
        <p
          lang="ne"
          className="animate-rise font-deva text-3xl text-crimson-text sm:text-4xl"
        >
          नमस्ते
        </p>
        <h1 className="mt-3 max-w-[14ch] animate-rise text-balance font-display text-[clamp(2.75rem,8vw,5.75rem)] font-semibold leading-[0.95] tracking-[-0.035em] [animation-delay:80ms]">
          A home for Nepali developers, wherever they are.
        </h1>
        <p className="mt-6 max-w-xl animate-rise text-lg leading-relaxed text-ink-soft [animation-delay:160ms] sm:text-xl">
          Collaborate, show your work, share what you write, find work and
          find a mentor. We&rsquo;re still on the trail up. Here&rsquo;s the
          map.
        </p>
        <div className="mt-8 animate-rise [animation-delay:240ms]">
          <ButtonLink href="#trail">
            Peek inside
            <Arrow direction="down" />
          </ButtonLink>
        </div>
      </div>
      <div className="relative mt-6 lg:-mt-44">
        <Ridgeline />
      </div>
    </section>
  );
}
