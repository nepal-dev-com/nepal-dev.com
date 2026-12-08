<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

---

# nepal-dev.com — working agreement

This file governs how work is done in this repository, by people and by AI agents alike.

Read this file **before** touching anything. It holds on every task. If a change alters how work is
done here, updating this file is part of that change.

## 1. What this project is

**nepal-dev.com** is a platform for Nepali software engineers and developers, wherever in the world
they live and work: a place to collaborate, showcase their work, list the blog posts they write, post
and find vacancies, and offer or find tutoring and mentoring. It is built **for the community, by the
community**.

Full framing, the stack and how to run it live in [`README.md`](README.md).

The repository is a fresh Next.js scaffold. No feature, data model or authentication exists yet —
each arrives through the gate in §2.

## 2. The ADR gate — non-negotiable

**Every feature and functional change starts with an ADR (architecture decision record), and no
implementation begins before the repository owner approves it.**

### Workflow

1. **Propose.** Copy the ADR template (§8) to `docs/adr/adr-NNNN-kebab-title.md` using the *next free
   number* from the index, `docs/adr/README.md`. Set **`Status: Proposed`** and add the index row
   straight away, so ADRs in flight cannot collide on a number.
   **If the change reaches the UI, write its app flow in the same change:**
   `docs/app-flow/<feature-slug>.md`. See *App flow* below.
2. **Stop.** Do not write application code. Tell the owner the ADR, and its app flow if it has one,
   are ready for review.
3. **Revise** in place while the owner has feedback — status stays `Proposed`.
4. **On explicit approval only:** set `Status: Approved`, fill `Approved by: Puncoz Nepal` and
   `Approved on: <date>`, update the index row, *then* implement.
5. **Never** edit an approved ADR's Decision section. Supersede it with a new ADR and cross-link both
   files.

### Does my change need an ADR?

| Change | ADR? |
|---|---|
| New feature, module, route group, or domain concept | **Yes** |
| Data model, persistence, auth, authorization, external integration | **Yes** |
| New dependency, or a change to build / lint / test tooling | **Yes** |
| Changing something an approved ADR already decided | **Yes — superseding ADR** |
| Cross-cutting conventions (layout, naming, error handling, styling) | **Yes** |
| Bug fix restoring documented behaviour, no decision changed | No |
| Typos, formatting, comments, copy | No |

Unclear which side the change falls on? It needs an ADR.

### App flow — required with every ADR that changes the UI

An ADR that adds or changes anything a person sees ships `docs/app-flow/<feature-slug>.md` — entry
points, the flow between screens, one plain-text mockup per screen, and each screen's states (empty,
loading, error, signed-out) — and is reviewed together with it. Sample values in a mockup are
invented, never a real person's. Not needed for a bug fix or a change nothing visible reflects.
Unsure whether a person would notice? Write it.

## 3. Execution rules

- **Never commit.** No `git commit`, no `git push`, no rebase, no history rewriting, no branch
  switching. Leave every change in the working tree — the owner reviews the whole set and commits
  manually. Reading git state (`status`, `diff`, `log`) is fine. This rule is for AI agents; people
  commit their own work.
- **Don't stop for per-change review.** Once an ADR is approved, carry out *all* the work it covers
  end to end. The owner reviews the finished set, not each step.
- **Keep docs in the same change.** An implementation is incomplete until the design documents,
  `README.md`, this file and the ADR index reflect it (see §8).
- **Keep tests in the same change.** A change is not complete without tests for its happy path and its
  obvious failure paths — small changes included. A bug fix starts with a test that fails for the
  bug's reason. No test tooling is set up yet; choosing it is itself an ADR (§2). Until then, say
  plainly what was verified by hand instead.
- **Leave the managed Next.js blocks alone.** `next dev` rewrites the content between the
  `<!-- BEGIN:nextjs-agent-… -->` and `<!-- END:nextjs-agent-… -->` markers at the top and bottom of
  this file. Never edit inside them; project content goes between the two blocks.
- **Never guess — ask.** See §4.
- **Report honestly.** If something is blocked, unverified, or skipped, say so plainly, including
  anything taken on trust because it could not be checked.

## 4. Never guess — ask

Picking something plausible and moving on is the failure.

- **Verifiable** (a framework API, what existing code or config does) → **go and check**; never
  assert from memory, and don't ask the owner either.
- **Undetermined** (product behaviour, scope, priority, a domain name, a trade-off) → **ask**, with
  two to four concrete options, a recommendation listed first, and what follows from each.
- **Assumptions are never silent**: stated in the response and written into the ADR or design
  document.
- **Ask at ADR time.** Mid-implementation: finish everything that does not depend on the answer, then
  ask.

This matters more here than in most projects: what the community needs — who may post a vacancy, how
a mentor is listed, what a profile shows — is a product decision, not an implementation detail.

## 5. Stack and invariants

**Next.js 16.5.0 / React 19.3.1 / TypeScript 5 (strict) / Tailwind CSS 4.3.3**, **bun** 1.4.5 as
package manager, App Router under `src/app/`, `@/*` → `./src/*`.
`bun run dev` · `bun run build` · `bun run lint`.

`next.config.ts` turns on `cacheComponents` and `partialPrefetching`, and loads CSS through
`@tailwindcss/turbopack`. Persistence, authentication, the component layer and test tooling are **not
decided** — each is an ADR, not a default to reach for.

### Always-on invariants

- Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code; never assert
  framework behaviour from recall. The same goes for React and Tailwind: check the installed version.
- Use **bun**. No `npm`, `yarn` or `pnpm` command, and no second lockfile beside `bun.lock`.
- No dependency is added without an approved ADR (§2).
- Never render data that does not exist. An unbuilt surface says it is not built; it never shows
  sample members, posts, vacancies or mentors as though they were real.
  Sample content may appear only inside a preview that is labelled as one, on a surface that says
  it is not built (ADR-0001).
- Nothing personal is written to `public/`, and no personal data or secret enters git.
- Run `bun run lint` and `bun run build` before declaring work complete.

## 6. Code style — comments

**Comments explain *why*. The code explains *what*. If the code is self-explanatory, write no comment
at all.** Default to none; never restate the code; prefer a reference to an ADR over prose; a line or
two, no banners or `=====` section headers. Configuration files are different — a comment may
describe what a key does.

## 7. Security

This platform will hold **members' personal data** — names, contact details, where they live and
work — and publish **content written by its members**: profiles, project showcases, blog listings,
vacancies, tutoring and mentoring offers. Security is a property of **every change**, not a
pre-deploy event, and every ADR carries a *Security considerations* section — "None, and why" is a
valid answer; an omitted section is not.

**Never guess at a security decision.** Whether a field is public, who may see or edit a record, who
may contact whom, what is moderated, what happens to data on deletion — **the owner decides, and it
is recorded** (§4).

- **No secret is ever a string literal** — not in source, config, comments or tests.
- **Anything reaching the browser is public.** A `NEXT_PUBLIC_` prefix is an act of publication.
- **Authorization is server-side, always.** Hiding a UI element is not a permission.
- **Ownership is verified on every object access.** Never trust an identifier from the client.
- **Everything a member submits is untrusted input** — text, links, images, files. It is validated
  on the server and never rendered as raw HTML.
- **A member decides what of theirs is public.** Contact details are not exposed to other members or
  to the open web unless a recorded decision says so.
- **Personal data never goes to logs, `localStorage`, or a response that does not need it.**
- **Errors to clients are generic.** Traces and queries stay server-side.

## 8. Documentation duties

ADRs and design documents live under `docs/`, in one directory per type. Design documents are
**living** — a snapshot of the system as it stands, edited in place; what is no longer true is
deleted, never kept as a log of what changed. ADRs are the opposite: immutable once approved.

**Templates.** One starting point per document type — ADR, PRD, app flow, architecture, DFD, ERD,
state, sequence, API, RBAC, security — belongs in `docs/_templates/`. ADR and app flow exist; for any other type, the first
document of that type adds its template in the same change, and later ones are copied from it.

| File | Update when |
|---|---|
| Design documents in `docs/<type>/` | The code no longer matches them. An implementation is **not complete** while one contradicts it. |
| `docs/adr/README.md` | An ADR is written or changes status — keep the index and the next free number accurate |
| `AGENTS.md` (this file) | A rule, an always-on invariant, the stack or the repository map changes |
| `README.md` | What the project is, how to run it, or how it is laid out changes |

## 9. Repository map

```
AGENTS.md  README.md
src/app/         Next.js routes (App Router) — layout.tsx, page.tsx, globals.css
public/          static assets, served to anyone
next.config.ts   eslint.config.mjs   tsconfig.json   package.json   bun.lock
docs/            adr/ (binding, immutable once approved) · _templates/ · app-flow/ (living)
                 not created yet, each arrives with its first document:
                 prd/ architecture/ dfd/ erd/ state/ sequence/ api/ rbac/ security/ (living)
```

## 10. Quick checklist

- [ ] Read `AGENTS.md`, `README.md`, and the relevant ADRs.
- [ ] Which installed skills fit this task? Invoke them and name them — process skills first (§11).
- [ ] Does this need an ADR? If yes — write it, `Status: Proposed`, index it, and stop.
- [ ] Does it change the UI? Then write `docs/app-flow/<feature>.md` with it and ask for both to be
      reviewed.
- [ ] Any undetermined product decision? Ask with options and a recommendation (§4).
- [ ] ADR approved by the owner? Only then write code.
- [ ] Read the relevant `node_modules/next/dist/docs/` guide before writing Next.js code.
- [ ] Complete the whole approved scope in one pass.
- [ ] Comments only where they explain *why* (§6).
- [ ] Security: apply §7. Any doubt → ask, never assume.
- [ ] Design documents updated in place to match the code — snapshot, not changelog.
- [ ] `AGENTS.md`, `README.md` and `docs/adr/README.md` updated as needed.
- [ ] Tests written or updated — happy path **and** the obvious failures; or what was verified
      instead, stated plainly.
- [ ] `bun run lint` and `bun run build` pass.
- [ ] Leave everything uncommitted for the owner's review.

## 11. Skills

Agents working here may have **skills** installed — packaged workflows for brainstorming, debugging,
planning, review and design. **Use them**, but they are advisory: they are written for a generic
project and carry their own opinions about process.

### 11.1 Order of precedence

```
1. AGENTS.md and docs/   binding   — ADRs, design documents, this file
2. Installed skills      advisory  — follow unless (1) says otherwise
3. Default behaviour     last      — only where neither of the above covers the situation
```

**A skill never grants permission this repository withholds:**

| No skill authorises… | Because |
|---|---|
| Writing application code before an approved ADR | §2 |
| `git commit`, `git push`, rebase, or switching branches | §3 |
| Adding a dependency, or changing build / lint / test tooling | §2 · §5 |
| A documentation layout other than `docs/` as §8 describes it | §8 |
| Explanatory *what*-comments, banners, or `=====` section headers | §6 |
| Deciding a security or privacy question on the owner's behalf | §4 · §7 |
| Asserting Next.js or React behaviour from recall | §5 — read `node_modules/next/dist/docs/` |

A skill followed faithfully can produce work that looks disciplined and has quietly bypassed the
gate — invisible in the diff, because the diff looks like good work.

### 11.2 Skills stop at the gate

**Process skills come first** — brainstorming before any creative work, systematic debugging before
proposing any fix — then the skill that implements. A skill whose workflow ends with "now implement"
ends, here, at `Status: Proposed`.

### 11.3 Name the skill; report what you dropped

**Name it.** When a skill is invoked, say so. The owner reviewing a change should be able to see what
method produced it.

**Report what you dropped.** When a skill's workflow is cut short by a rule above, say which skill,
which step, and which rule overrode it. An agent that silently drops half a workflow is
indistinguishable from one that never invoked it.

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
