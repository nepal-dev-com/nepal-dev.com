import { Arrow, ButtonLink, Pennant, StatusPill, Wordmark } from "./bits";

// Cities with well-known Nepali communities; they make no claim about members (ADR-0001).
const places = [
  "Kathmandu",
  "Pokhara",
  "Biratnagar",
  "Butwal",
  "Sydney",
  "Tokyo",
  "Dallas",
  "London",
  "Berlin",
  "Doha",
  "Toronto",
  "Dubai",
];

export function Places() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
      <h2 className="text-balance font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
        Wherever you are.
      </h2>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">
        Nepali developers build from all over the world. This is meant to be
        the one place that&rsquo;s home for all of them.
      </p>
      <ul className="mt-10 flex flex-wrap gap-x-5 gap-y-1 font-display text-3xl font-medium tracking-[-0.02em] sm:text-5xl sm:leading-tight">
        {places.map((place, index) => (
          <li
            key={place}
            className={index % 3 === 0 ? "text-ink" : "text-ink-soft/70"}
          >
            {place}
          </li>
        ))}
        <li className="text-crimson-text">and wherever you are.</li>
      </ul>
    </section>
  );
}

export function Summit() {
  return (
    <section className="bg-crimson text-white">
      <div className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Pennant className="absolute bottom-0 right-8 hidden h-[78%] w-auto text-white/95 md:block" />
        <h2 className="relative max-w-[16ch] text-balance font-display text-[clamp(2.5rem,7vw,5rem)] font-semibold leading-[0.98] tracking-[-0.035em]">
          For the community, by the community.
        </h2>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-white">
          nepal-dev.com is being built in the open by Nepali developers, for
          Nepali developers. The summit&rsquo;s still ahead.
        </p>
        <div className="mt-8">
          <ButtonLink href="#top" tone="paper">
            Back to top
            <Arrow direction="up" />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function SiteFooter() {
  return (
    <footer className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 sm:px-8">
      <Wordmark />
      <StatusPill />
      <p className="text-sm text-ink-soft">&copy; 2026 nepal-dev.com</p>
    </footer>
  );
}
