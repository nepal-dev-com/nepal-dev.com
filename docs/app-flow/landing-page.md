# App flow: Coming-soon landing page

- **ADR:** [ADR-0001](../adr/adr-0001-landing-page.md)

Living document: describes the feature as it stands. Sample values in mockups are invented, never a
real person's.

## Entry points

- Typing or following a link to `https://nepal-dev.com/`.
- There is no other route, so nothing inside the site links here yet.

## Flow

One screen. All navigation is scrolling within it.

```
Header "Peek inside" ───► #trail
Hero "Peek inside ↓" ───► #trail
Summit "Back to top ↑" ─► top of page
```

Preview windows are illustrations: nothing inside one can be clicked. Nothing on the page leaves the
site, opens a form or signs anyone in.

## Screens

### Coming soon — `/`

Desktop (`lg` and up). `●` is the pulsing status dot, `┊` the dashed trail line, `①`–`⑤` the numbered camp markers. The
places are large type, not chips.

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ nepal-dev.com                          (● Coming soon)       [ Peek inside ] │
├──────────────────────────────────────────────────────────────────────────────┤
│  नमस्ते                                                                       │
│                                                        ⚑                     │
│  A home for Nepali developers,                        /\                     │
│  wherever they are.                              /\  /··\                    │
│                                                 /  \/ ·  \    /\             │
│  Collaborate, show your work, share what   /\  /    ·     \  /  \            │
│  you write, find work and find a mentor.  /  \/   ·        \/    \           │
│                                          /      ·                 \          │
│  We're still on the trail up. Here's     ┊ ·  ·                              │
│  the map.                                ┊                                   │
│                                          ┊                                   │
│  [ Peek inside ↓ ]                       ┊                                   │
├──────────────────────────────────────────┊───────────────────────────────────┤
│  Five camps on the way up.               ┊                          #trail   │
│  Each one is a part of the platform we're building. The windows are          │
│  sketches of what's planned, with sample content.                            │
│                                          ┊                                   │
│                                          ┊   ┌─ ● ● ●  ───────── Preview ─┐  │
│  Collaborate                             ①   │ Looking for collaborators  │  │
│  Find people to build with — a side      ┊   │ ▸ BS date library — TS     │  │
│  project, an open-source idea, a study   ┊   │   needs: reviewer          │  │
│  group.                                  ┊   │ ▸ Offline trail maps — Rust│  │
│                                          ┊   │   needs: designer          │  │
│                                          ┊   └────────────────────────────┘  │
│                                          ┊                    (tilted +1.5°) │
│  ┌─ ● ● ●  ───────── Preview ─┐          ┊                                   │
│  │ ┌────────┐ ┌────────┐      │          ②   Showcase                        │
│  │ │ bs-    │ │ trail- │      │          ┊   Put what you've built where     │
│  │ │calendar│ │ offline│      │          ┊   other developers will see it.   │
│  │ │ by A.K.│ │ by B.T.│      │          ┊                                   │
│  │ └────────┘ └────────┘      │          ┊                                   │
│  └────────────────────────────┘          ┊                                   │
│  (tilted −1.5°)                          ┊                                   │
│                                          ┊                                   │
│                                          ┊   ┌─ ● ● ●  ───────── Preview ─┐  │
│  Writing                                 ③   │ Date maths in Bikram       │  │
│  One list of the posts Nepali            ┊   │ Sambat, without tears      │  │
│  developers write, wherever they         ┊   │ Aarohi K. · 8 min          │  │
│  publish them.                           ┊   │ ────────────────────────── │  │
│                                          ┊   │ On-call, from Kathmandu to │  │
│                                          ┊   │ Berlin · Bibek T. · 6 min  │  │
│                                          ┊   └────────────────────────────┘  │
│                                          ┊                                   │
│  ┌─ ● ● ●  ───────── Preview ─┐          ┊                                   │
│  │ Senior Backend Engineer    │          ④   Vacancies                       │
│  │ Himchuli Labs · Kathmandu  │          ┊   Post a role, or find one —      │
│  │ ────────────────────────── │          ┊   in Nepal, abroad or remote.     │
│  │ React Native Developer     │          ┊                                   │
│  │ Phedi Works · Remote       │          ┊                                   │
│  └────────────────────────────┘          ┊                                   │
│                                          ┊                                   │
│                                          ┊   ┌─ ● ● ●  ───────── Preview ─┐  │
│  Mentoring                               ⑤   │ (NS) Nabin S.              │  │
│  Teach what you know. Learn what         ┊   │ System design · 2 slots/mo │  │
│  you don't, from someone who's been      ┊   │ (RG) Rachana G.            │  │
│  there.                                  ┊   │ Moving into data · weekends│  │
│                                          ┊   └────────────────────────────┘  │
│                                          ⚑                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│  Wherever you are.                                                           │
│  Kathmandu  Pokhara  Biratnagar  Butwal  Sydney  Tokyo  Dallas  London  …    │
│  and wherever you are.                                                       │
├──────────────────────────────────────────────────────────────────────────────┤
│                  For the community, by the community.                        │
│            Being built in the open. The summit's still ahead.                │
│                          [ Back to top ↑ ]                                   │
├──────────────────────────────────────────────────────────────────────────────┤
│ nepal-dev.com            (● Coming soon)                             © 2026  │
└──────────────────────────────────────────────────────────────────────────────┘
```

Mobile (below `md`):

```
┌──────────────────────────┐
│ nepal-dev.com   (● Soon) │
├──────────────────────────┤
│ नमस्ते                    │
│ A home for Nepali        │
│ developers, wherever     │
│ they are.                │
│ Collaborate, show your   │
│ work, share what you…    │
│ We're still on the trail │
│ up. Here's the map.      │
│ [ Peek inside ↓ ]        │
│      ⚑/\    /\           │
│ __/\_/  \/\/  \_________ │
├──────────────────────────┤
│ ┊ Five camps on the way  │
│ ┊ up.                    │
│ ① Collaborate            │
│ ┊ Find people to build…  │
│ ┊ ┌─ ● ● ● ── Preview ─┐ │
│ ┊ │ Looking for        │ │
│ ┊ │ collaborators …    │ │
│ ┊ └────────────────────┘ │
│ ② Showcase …             │
│ ┊ (same pattern, 3–5)    │
│ ⚑                        │
├──────────────────────────┤
│ Wherever you are.        │
│ Kathmandu  Pokhara  …    │
│ and wherever you are.    │
├──────────────────────────┤
│ For the community,       │
│ by the community.        │
│ [ Back to top ↑ ]        │
├──────────────────────────┤
│ nepal-dev.com  (● Soon)  │
│ © 2026                   │
└──────────────────────────┘
```

Below `md` the trail line runs down the left edge, camps stack in one column, preview windows sit
under their text and are not tilted, and the header shows the status pill in place of the "Peek
inside" button.

**States**

| State | What the person sees |
|---|---|
| Default | The page above. It says "coming soon"; sample content appears only inside windows tagged "Preview". |
| Empty | Does not occur — the content is fixed in the build. |
| Loading | None — the page is static HTML; there is no spinner or skeleton. |
| Error | None of its own — the page fetches nothing. An unknown URL shows the framework's default not-found page. |
| Signed-out | The only state. There is no sign-in, so everyone sees the same page. |
| Dark theme | Same layout as a night trail: dark warm-neutral background, lighter ridgeline tints, following the system preference. |
| Reduced motion | Status dot does not pulse, nothing animates in or on hover, and scrolling is instant. |
