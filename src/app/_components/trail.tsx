import type { ComponentType } from "react";
import { Pennant } from "./bits";
import {
  CollaboratePreview,
  MentoringPreview,
  ShowcasePreview,
  VacanciesPreview,
  WritingPreview,
} from "./previews";

type Camp = {
  name: string;
  blurb: string;
  Preview: ComponentType<{ tilt: "left" | "right" }>;
};

const camps: Camp[] = [
  {
    name: "Collaborate",
    blurb:
      "Find people to build with: a side project, an open-source idea, a study group that actually meets.",
    Preview: CollaboratePreview,
  },
  {
    name: "Showcase",
    blurb:
      "Put what you've built where other Nepali developers will see it, use it and tell you what they think.",
    Preview: ShowcasePreview,
  },
  {
    name: "Writing",
    blurb:
      "One list of the posts Nepali developers write, wherever they publish them.",
    Preview: WritingPreview,
  },
  {
    name: "Vacancies",
    blurb: "Post a role or find one, in Nepal, abroad or fully remote.",
    Preview: VacanciesPreview,
  },
  {
    name: "Mentoring",
    blurb:
      "Teach what you know. Learn what you don't from someone who's been there.",
    Preview: MentoringPreview,
  },
];

export function Trail() {
  return (
    <section id="trail" className="bg-paper-2">
      <div className="mx-auto w-full max-w-6xl px-5 pb-20 sm:px-8 lg:pb-28">
        <div className="relative lg:pt-16">
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-5 -translate-x-1/2 border-l-2 border-dashed border-crimson-text/60 lg:left-1/2"
          />

          <div className="relative pl-14 pt-6 lg:mx-auto lg:max-w-xl lg:bg-paper-2 lg:px-6 lg:pb-10 lg:pt-10 lg:text-center">
            <h2 className="text-balance font-display text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
              Five camps on the way up.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              Each one is a part of the platform we&rsquo;re building. The
              windows are sketches of what&rsquo;s planned, with sample
              content.
            </p>
          </div>

          <ol className="relative space-y-16 pt-14 lg:space-y-28 lg:pt-20">
            {camps.map(({ name, blurb, Preview }, index) => {
              const previewFirst = index % 2 === 1;
              return (
                <li
                  key={name}
                  className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-6 pl-14 lg:grid-cols-2 lg:gap-28 lg:pl-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-0 flex size-10 -translate-x-1/2 items-center justify-center rounded-full bg-crimson font-mono text-sm font-semibold text-white ring-8 ring-paper-2 lg:left-1/2 lg:top-1/2 lg:-translate-y-1/2"
                  >
                    {index + 1}
                  </span>
                  <div
                    className={
                      previewFirst
                        ? "lg:order-2"
                        : "lg:justify-self-end lg:text-right"
                    }
                  >
                    <h3 className="font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
                      <span className="sr-only">Camp {index + 1}: </span>
                      {name}
                    </h3>
                    <p className="mt-3 max-w-sm text-lg leading-relaxed text-ink-soft">
                      {blurb}
                    </p>
                  </div>
                  <div
                    className={
                      previewFirst ? "lg:order-1 lg:justify-self-end" : ""
                    }
                  >
                    <Preview tilt={previewFirst ? "left" : "right"} />
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="relative flex pt-16 lg:justify-center lg:pt-24">
            <span className="flex size-10 items-center justify-center rounded-full bg-paper-2 text-crimson-text ring-8 ring-paper-2">
              <Pennant className="h-8 w-6" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
