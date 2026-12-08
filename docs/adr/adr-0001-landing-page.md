# ADR-0001: Coming-soon landing page with feature previews

- **Status:** Approved
- **Proposed on:** 2026-12-08
- **Approved by:** Puncoz Nepal
- **Approved on:** 2026-12-08
- **App flow:** [`docs/app-flow/landing-page.md`](../app-flow/landing-page.md)

## Context

`/` still renders the create-next-app starter page. The project needs a landing page that says what
nepal-dev.com is — a platform for Nepali software engineers and developers anywhere in the world —
and that feels like a community rather than a product brochure.

Nothing behind the page exists: no members, projects, blog listings, vacancies, mentors,
authentication or persistence. `AGENTS.md` §5 forbids presenting data that does not exist as though
it were real.

The owner's direction, given on 2026-12-08:

1. The page is a **coming-soon page**: it says the platform is not here yet.
2. It also shows **what the platform will look like and may include**, in a very creative design.
   Content inside those previews may be dummy.
3. The primary call to action **scrolls within the page**. It does not sign anyone up, leave the
   site or collect anything.

(Before point 1 was given, the owner had chosen unlabelled dummy data on a page that looked live.
The coming-soon direction replaces that; it is recorded under Alternatives.)

## Decision

### Scope

Replace the starter page at `/` with a single, static coming-soon page. No other route is added.

### Concept — "the trail to base camp"

The page tells the launch as a trek. The platform is the summit, still ahead; the page is the trail
map. A single trail line runs down the page from the hero, and each of the five things the platform
is for is a **camp** on that trail. At every camp sits a **preview**: a small mock window, drawn
slightly tilted like a postcard pinned to the map, showing what that part of the platform may look
like.

### Sections, top to bottom

1. **Header** — wordmark, a "Coming soon" status pill with a pulsing dot, one "Peek inside" button
   that scrolls to the trail.
2. **Hero** — a Devanagari greeting, the headline, one sentence on what the platform is, a plain
   statement that it is being built, the primary button ("Peek inside", scrolls to the trail), and a
   layered Himalayan ridgeline with a dotted route climbing to a flagged summit.
3. **The trail** — five camps joined by the trail line, alternating left and right on wide screens:

   | Camp | Pillar | Preview window shows |
   |---|---|---|
   | 1 | Collaborate | a "looking for collaborators" board with two or three requests |
   | 2 | Showcase | a project card grid |
   | 3 | Writing | a list of blog posts with author and reading time |
   | 4 | Vacancies | a short list of open roles |
   | 5 | Mentoring | mentor cards with what they teach and when |

   Each camp has a number, a name, two lines on what it is for, and its preview window.
4. **Wherever you are** — a band of place chips (cities where Nepali developers live and work) to
   carry the "wherever in the world" idea. Place names only, no counts.
5. **Summit band** — "For the community, by the community", a line saying the platform is being
   built in the open, and a button that scrolls back to the top.
6. **Footer** — wordmark, the "Coming soon" pill, a copyright line.

### Preview content — how `AGENTS.md` §5 is honoured

- The page states that the platform is coming soon in the header, the hero and the footer, so the
  surface says it is not built, as §5 requires.
- Dummy content appears **only inside preview windows**. Each window carries a visible "Preview"
  tag in its title bar, and the trail section opens with one line saying the previews are sketches
  of what is planned, with sample content.
- **No figures about the community**: no member count, no city count, no statistics of any kind.
- All sample content lives in **one module**, `src/app/_content/previews.ts`, typed, with a comment
  pointing at this ADR. Nothing invented is written inline in a component.
- Every person, company, project and blog in that module is **invented**. No real person's name is
  used knowingly, no real company or product is named, and nothing carries a link, an email
  address, a phone number or any other contact detail.
- Preview windows are **pictures, not interfaces**: nothing inside one is a link or a button, and
  each is marked up as a figure with a caption so assistive technology announces it as an
  illustration.
- Avatars are initials on a coloured tile. No photographs and no remote images.
- Each preview is deleted in the change that ships the real feature behind it.
- On approval, `AGENTS.md` §5's invariant gains one sentence naming this allowance: sample content
  may appear inside a preview that is labelled as one, on a surface that says it is not built.

### Visual direction

- **Mood:** warm, hand-made, a little playful — a trail map and pinned postcards, not corporate
  SaaS. Slightly off-white paper background, soft rounded shapes, generous type.
- **Colour:** the two colours of the Nepali flag as accents — crimson `#DC143C` for primary actions,
  the trail line and the summit flag; deep blue `#003893` for the ridgeline and secondary accents —
  over warm neutrals. Dark theme follows the system preference, as the scaffold already does, and
  reads as the same trail at night.
- **Type:** Bricolage Grotesque for headings, Geist (already in the scaffold) for body, Geist Mono
  for camp numbers and small labels, and Mukta for the Devanagari greeting ("नमस्ते"). All load
  through `next/font/google`, which the scaffold already uses and which self-hosts the files at
  build time — no package is added.
- **Motifs:** inline-SVG ridgeline in layered tints; a dashed trail line with camp markers; preview
  windows with a three-dot title bar, tilted one or two degrees in alternating directions; a faint
  contour-line texture behind the hero.
- **Motion:** CSS only — the status dot pulses, the hero enters gently, preview windows straighten
  and lift on hover. All of it is disabled under `prefers-reduced-motion`.

### Implementation shape

- Server components only; no `"use client"`, no client-side JavaScript of our own, no new
  dependency. In-page navigation is plain anchor links with CSS smooth scrolling.
- `src/app/page.tsx` composes one component per section from `src/app/_components/`. Design tokens
  (colours, fonts) are defined once in `src/app/globals.css` through Tailwind's `@theme`.
- `src/app/layout.tsx` gets real metadata (title, description) and the fonts. The unused starter
  SVGs in `public/` are removed.
- On narrow screens the trail line runs down the left edge and camps stack in one column, each
  preview window under its text and no longer tilted.
- Semantic landmarks, one `h1`, a skip link, visible focus states, and text contrast of at least
  WCAG AA in both themes.

## Alternatives considered

**Framing and content**

| Option | Trade-off | Outcome |
|---|---|---|
| Page looks live, with unlabelled dummy members, posts, vacancies and figures | Liveliest; visitors can take it for a real community; suspends §5 | Owner's first choice, then replaced by the coming-soon direction |
| Coming soon, text only — pillars described, no previews | Fully honest and simplest; shows nothing of what the platform will look like | Not chosen — the owner wants the look shown |
| **Coming soon, with labelled preview windows holding sample content** | Shows the intended product while staying honest; needs a one-sentence allowance in §5 | **Chosen** |

**Primary call to action**

| Option | Trade-off | Outcome |
|---|---|---|
| Link to the project's GitHub repository | Fits "by the community"; needs a public repo URL | Recommended by the agent; not chosen |
| **Scroll within the page** | Nothing to build or decide; the page has no conversion step yet | **Chosen by the owner** |
| Email waitlist | The natural coming-soon action, but collects personal data; needs persistence and its own security decisions | Not chosen — would be its own ADR |

**Creative concept**

| Option | Trade-off | Outcome |
|---|---|---|
| **Trail to base camp — camps on a trail, previews as pinned postcards** | Distinctly Nepali, gives the page a story and a reason to scroll; relies on illustration done well in SVG | **Chosen (agent's call)** |
| Terminal session — the page "boots" the platform, features as command output | Speaks to developers; a common developer-site look, and says nothing about Nepal or community | Rejected |
| Blueprint — features as wireframe drawings on grid paper | Reads clearly as "not built yet"; cold, little community feeling | Rejected |

**How it is built**

| Option | Trade-off | Outcome |
|---|---|---|
| **Static server components, Tailwind, CSS-only motion** | No dependency, no client JS, fastest page; motion is limited to what CSS does | **Chosen** |
| Add an animation library for scroll-driven effects | Richer motion; a new dependency and client components for a temporary page | Rejected — not worth a dependency yet |
| Add a component library | Faster later; the component layer is an undecided, cross-cutting choice that deserves its own ADR | Rejected — out of scope |

## Consequences

- `/` becomes the coming-soon page; the starter page and its assets are gone.
- `AGENTS.md` §5 gains the preview allowance on approval.
- Every later feature ADR (collaboration, showcase, writing, vacancies, mentoring) inherits a duty:
  delete its camp's preview and decide what the landing page shows in its place.
- The colour and type tokens set here are the first styling convention in the repository. A later
  design-system ADR may supersede them.
- No test tooling exists, so this ships without automated tests (see Verification).

## Security considerations

- **No data is collected, stored or sent.** No form, no cookie, no analytics, no third-party script,
  no request from the browser to another origin — fonts are self-hosted by `next/font`.
- **No personal data.** Everything shown about a person is invented. Residual risk: an invented
  Nepali name can coincide with a real person's. Mitigation: no photographs, no employer that
  exists, no contact detail and no link inside any preview, so nothing on the page can be attributed
  to, or used to reach, a real individual.
- **Misleading content.** A visitor could mistake a preview for live data — for instance a job
  seeker reading a sample vacancy. Mitigation: the page says "coming soon" in three places, every
  preview window is tagged "Preview", previews are not interactive, and no real company is named.
- **No secret** is introduced, and no `NEXT_PUBLIC_` variable.

## Assumptions and open questions

Assumptions made by the agent — correct any of them during review:

- "What it looks like / what it may include" is met by labelled preview windows, and the earlier
  "unlabelled dummy data" answer no longer applies now that the page is a coming-soon page.
- **No launch date and no countdown** are shown, because none has been decided; the page says
  "coming soon" and nothing more specific.
- No community figures are shown at all.
- English copy throughout, with only the short Devanagari greeting in the hero.
- Light and dark themes both ship, following the system preference; no manual toggle.
- The wordmark is set in type (`nepal-dev.com`); there is no logo to use yet.
- The trail concept and the visual direction are the agent's call, since the brief was "beautiful,
  modern, community vibes" and "very creative".
- The place chips name cities with well-known Nepali communities, chosen by the agent; they make no
  claim about members.

Open questions for the owner: none blocking. Say so if a launch date, a repository link or a
waitlist should appear — the last would need its own ADR.

## Verification

No test tooling is chosen yet (`AGENTS.md` §3), so nothing automated is added. Verified by hand:

- `bun run lint` and `bun run build` pass.
- The page is opened in a browser at mobile, tablet and desktop widths, in light and dark themes, and
  with reduced motion enabled.
- Both in-page buttons land where they should; keyboard tabbing reaches every link with a visible
  focus ring; the skip link works.
- The browser's network panel shows no request to another origin.
- A search of `src/` confirms no invented name exists outside `src/app/_content/previews.ts`.
