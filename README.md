# nepal-dev.com

> A platform for Nepali software engineers and developers, wherever in the world they live and
> work — for the community, by the community.

**Status:** early development — the repository is a fresh Next.js scaffold; no feature is built yet.

---

## Why this exists

Nepali developers are spread across the world: in Nepal and far from it, in companies of every size,
freelancing, studying, teaching. What they build, write and know is scattered just as widely, and
there is no one place where the community can find each other.

nepal-dev.com is meant to be that place. Members will be able to:

- **Collaborate** with other Nepali developers, across countries and time zones.
- **Showcase their work** — the projects and products they have built.
- **List the blog posts they write**, so good writing from the community is easy to find.
- **Post and find vacancies.**
- **Offer and find tutoring and mentoring.**
- …and more, as the community asks for it.

It is built **for the community, by the community**: the people who use it are the people who shape
and build it.

> None of the above is built yet, and nothing is in scope until an ADR says it is — see
> [How we work](#how-we-work).

---

## Tech stack

| | |
|---|---|
| Framework | [Next.js](https://nextjs.org) 16.5.0 (App Router), with `cacheComponents` and `partialPrefetching` enabled |
| UI | React 19.3.1 |
| Language | TypeScript 5 (strict) |
| Styling | Tailwind CSS 4.3.3 (CSS-first, via `@tailwindcss/turbopack`) |
| Typography | Geist · Geist Mono, via `next/font/google` |
| Linting | ESLint 10 + `eslint-config-next` (core-web-vitals + typescript) |
| Package manager | [Bun](https://bun.sh) 1.4.5 |

Persistence, authentication, the component layer and test tooling are not decided yet. Each will be
chosen in an ADR.

---

## Getting started

Requires [Bun](https://bun.sh) 1.4.5 or newer.

```bash
bun install
bun run dev
```

Open [http://localhost:3000](http://localhost:3000). No environment variables are needed yet.

### Scripts

| Command | What it does |
|---|---|
| `bun run dev` | Start the development server |
| `bun run build` | Production build |
| `bun run start` | Serve the production build |
| `bun run lint` | Lint with ESLint |

---

## Project structure

```
.
├── AGENTS.md            # working agreement for people and AI agents — read it first
├── README.md
├── docs/                # ADRs, templates and design documents
├── src/                 # @/* → ./src/*
│   └── app/             # Next.js routes (App Router): layout.tsx, page.tsx, globals.css
├── public/              # static assets
├── next.config.ts
├── eslint.config.mjs
└── tsconfig.json
```

`docs/` holds `adr/` for decisions, `_templates/` for document starting points, and one directory
per kind of design document beside them — `app-flow/` so far.

---

## How we work

**Every feature and functional change starts with an ADR (architecture decision record), and no
implementation begins until the repository owner has approved it.**

1. Write an ADR in `docs/adr/` with `Status: Proposed` — alongside the design documents the change
   requires (an app flow whenever the UI changes; PRD, ERD, DFD, RBAC matrix and so on as needed).
2. The owner reviews it — revise in place until it is right.
3. On approval the status becomes `Approved`, with the approver and date recorded.
4. Only then is the change implemented, in full, with every affected document updated in the same
   pass.

An approved ADR's decision is never rewritten; a change of mind is a new ADR that supersedes it, so
the history of why the decision changed is preserved. The design documents work the opposite way —
they are **living snapshots**, edited in place so they always show the system as it is right now,
never a log of what changed.

Anything genuinely undetermined is raised as a question with options and a recommendation, not
settled by assumption.

Why this much ceremony: the expensive mistakes in a greenfield codebase are structural, and they are
cheapest to catch before any code exists. For a community platform there is a second reason — a
written decision is something every contributor can read, question and build on, whenever they
arrive.

Contributors — human or AI — should read [`AGENTS.md`](AGENTS.md) first. It is the authoritative
working agreement for this repository: the ADR gate, the rules that hold on every task, the code
style, the security rules and the documentation duties.

### Skills

AI agents working here may have **skills** installed: packaged workflows for brainstorming,
debugging, planning, review and design. They are recommendations about *method*, not authority.
**`AGENTS.md`, the ADRs and the design documents outrank every one of them** — no skill authorises
implementing before an ADR is approved, committing, adding a dependency, or deciding a security
question on the owner's behalf. Where a skill is cut short by a rule here, that is stated rather than
silently skipped. [`AGENTS.md` §11](AGENTS.md) has the full precedence rule.

### Security

The platform will hold members' personal data and publish content its members write, so security is
treated as a property of every change rather than a pre-deploy event. Every ADR carries a mandatory
security section, and questions of what is public, who may see or edit what, and what is moderated
are decided by the owner and recorded — never assumed. The standing rules are in
[`AGENTS.md` §7](AGENTS.md).

Next.js inlines any `NEXT_PUBLIC_*` variable into the browser bundle, so that prefix publishes a
value to the world and is never used for a secret.

> **If a secret is ever committed, rotate it immediately.** Removing it from the working tree — or
> from git history — is not sufficient. Any value that was pushed must be treated as compromised
> from that moment.
