import type { ReactNode } from "react";
import {
  blogPosts,
  collabRequests,
  mentors,
  showcaseProjects,
  vacancies,
} from "../_content/previews";
import { Avatar } from "./bits";

function PreviewWindow({
  path,
  caption,
  tilt,
  children,
}: {
  path: string;
  caption: string;
  tilt: "left" | "right";
  children: ReactNode;
}) {
  const rotation = tilt === "left" ? "lg:-rotate-[1.5deg]" : "lg:rotate-[1.5deg]";
  return (
    <figure
      className={`w-full max-w-md overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_22px_44px_-22px_rgb(var(--window-shadow)/0.45)] transition-[rotate,translate,box-shadow] duration-500 ease-out-expo hover:-translate-y-1.5 hover:shadow-[0_32px_56px_-24px_rgb(var(--window-shadow)/0.5)] lg:hover:rotate-0 ${rotation}`}
    >
      <div className="flex items-center gap-3 border-b border-line px-4 py-2.5">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
          <span className="size-2.5 rounded-full bg-line" />
        </span>
        <span className="min-w-0 flex-1 truncate font-mono text-xs text-ink-soft">
          nepal-dev.com/{path}
        </span>
        <span className="rounded-full bg-crimson px-2.5 py-0.5 text-xs font-semibold text-white">
          Preview
        </span>
      </div>
      <div className="p-4 sm:p-5">{children}</div>
      <figcaption className="sr-only">{caption}</figcaption>
    </figure>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="shrink-0 whitespace-nowrap rounded-md border border-line px-1.5 py-0.5 font-mono text-[0.6875rem] text-ink-soft">
      {children}
    </span>
  );
}

export function CollaboratePreview({ tilt }: { tilt: "left" | "right" }) {
  return (
    <PreviewWindow
      path="collaborate"
      tilt={tilt}
      caption="Sketch of the planned collaboration board, with sample content."
    >
      <p className="font-display text-base font-semibold">
        Looking for collaborators
      </p>
      <ul className="mt-3 divide-y divide-line">
        {collabRequests.map((request) => (
          <li key={request.title} className="flex items-start gap-3 py-3">
            <Avatar name={request.by} />
            <div className="min-w-0">
              <p className="text-sm font-medium leading-snug">
                {request.title}
              </p>
              <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-ink-soft">
                <Tag>{request.stack}</Tag>
                <span>Needs {request.needs}</span>
              </p>
            </div>
          </li>
        ))}
      </ul>
    </PreviewWindow>
  );
}

const thumbTints = [
  "bg-crimson",
  "bg-blue",
  "bg-ink",
  "bg-[var(--ridge-mid)]",
];

export function ShowcasePreview({ tilt }: { tilt: "left" | "right" }) {
  return (
    <PreviewWindow
      path="showcase"
      tilt={tilt}
      caption="Sketch of the planned project showcase, with sample content."
    >
      <ul className="grid grid-cols-2 gap-3">
        {showcaseProjects.map((project, index) => (
          <li
            key={project.name}
            className="overflow-hidden rounded-xl border border-line"
          >
            <div
              aria-hidden="true"
              className={`flex h-14 items-end p-2 ${thumbTints[index % thumbTints.length]}`}
            >
              <span className="h-1.5 w-10 rounded-full bg-white/70" />
            </div>
            <div className="p-3">
              <p className="font-mono text-sm font-medium [overflow-wrap:anywhere]">
                {project.name}
              </p>
              <p className="mt-1 text-xs leading-snug text-ink-soft">
                {project.summary}
              </p>
              <p className="mt-2 text-xs text-ink-soft">by {project.by}</p>
            </div>
          </li>
        ))}
      </ul>
    </PreviewWindow>
  );
}

export function WritingPreview({ tilt }: { tilt: "left" | "right" }) {
  return (
    <PreviewWindow
      path="writing"
      tilt={tilt}
      caption="Sketch of the planned list of members' blog posts, with sample content."
    >
      <ul className="divide-y divide-line">
        {blogPosts.map((post) => (
          <li key={post.title} className="py-3 first:pt-0 last:pb-0">
            <p className="font-display text-base font-semibold leading-snug">
              {post.title}
            </p>
            <p className="mt-1.5 text-xs text-ink-soft">
              {post.by} · {post.minutes} min read
            </p>
          </li>
        ))}
      </ul>
    </PreviewWindow>
  );
}

export function VacanciesPreview({ tilt }: { tilt: "left" | "right" }) {
  return (
    <PreviewWindow
      path="jobs"
      tilt={tilt}
      caption="Sketch of the planned vacancies list, with sample content."
    >
      <ul className="divide-y divide-line">
        {vacancies.map((vacancy) => (
          <li
            key={vacancy.role}
            className="flex items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium">{vacancy.role}</p>
              <p className="mt-1 text-xs text-ink-soft">
                {vacancy.company} · {vacancy.location}
              </p>
            </div>
            <Tag>{vacancy.type}</Tag>
          </li>
        ))}
      </ul>
    </PreviewWindow>
  );
}

export function MentoringPreview({ tilt }: { tilt: "left" | "right" }) {
  return (
    <PreviewWindow
      path="mentors"
      tilt={tilt}
      caption="Sketch of the planned mentor directory, with sample content."
    >
      <ul className="divide-y divide-line">
        {mentors.map((mentor) => (
          <li
            key={mentor.name}
            className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"
          >
            <Avatar name={mentor.name} />
            <div className="min-w-0">
              <p className="text-sm font-medium">{mentor.name}</p>
              <p className="mt-0.5 text-xs text-ink-soft">
                {mentor.topic} · {mentor.availability}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </PreviewWindow>
  );
}
