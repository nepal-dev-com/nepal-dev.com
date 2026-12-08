// Everything in this file is invented sample content for the labelled previews on the
// coming-soon page (ADR-0001). Delete each block when the real feature behind it ships.

export type CollabRequest = {
  title: string;
  stack: string;
  needs: string;
  by: string;
};

export type ShowcaseProject = {
  name: string;
  summary: string;
  by: string;
  stack: string;
};

export type BlogPost = {
  title: string;
  by: string;
  minutes: number;
};

export type Vacancy = {
  role: string;
  company: string;
  location: string;
  type: string;
};

export type Mentor = {
  name: string;
  topic: string;
  availability: string;
};

export const collabRequests: CollabRequest[] = [
  {
    title: "A Bikram Sambat date library",
    stack: "TypeScript",
    needs: "a reviewer",
    by: "Aarohi K.",
  },
  {
    title: "Offline trail maps for trekkers",
    stack: "Rust",
    needs: "a designer",
    by: "Bibek T.",
  },
  {
    title: "Friday-night systems study group",
    stack: "Any language",
    needs: "three more people",
    by: "Rachana G.",
  },
];

export const showcaseProjects: ShowcaseProject[] = [
  {
    name: "bs-calendar",
    summary: "Nepali dates that just work",
    by: "Aarohi K.",
    stack: "TypeScript",
  },
  {
    name: "trail-offline",
    summary: "Maps with no signal needed",
    by: "Bibek T.",
    stack: "Rust · WASM",
  },
  {
    name: "pasal-ledger",
    summary: "Bookkeeping for small shops",
    by: "Prakriti M.",
    stack: "Laravel · Vue",
  },
  {
    name: "deva-keys",
    summary: "A Devanagari keyboard",
    by: "Sujan R.",
    stack: "Kotlin",
  },
];

export const blogPosts: BlogPost[] = [
  {
    title: "Date maths in Bikram Sambat, without tears",
    by: "Aarohi K.",
    minutes: 8,
  },
  {
    title: "What moving from Kathmandu to Berlin taught me about on-call",
    by: "Bibek T.",
    minutes: 6,
  },
  {
    title: "Shipping a Devanagari keyboard in Kotlin",
    by: "Sujan R.",
    minutes: 11,
  },
];

export const vacancies: Vacancy[] = [
  {
    role: "Senior Backend Engineer",
    company: "Himchuli Labs",
    location: "Kathmandu · Hybrid",
    type: "Full-time",
  },
  {
    role: "React Native Developer",
    company: "Phedi Works",
    location: "Remote",
    type: "Contract",
  },
  {
    role: "Platform Engineer",
    company: "Himchuli Labs",
    location: "Remote · APAC",
    type: "Full-time",
  },
];

export const mentors: Mentor[] = [
  {
    name: "Nabin S.",
    topic: "System design",
    availability: "Two slots a month",
  },
  {
    name: "Rachana G.",
    topic: "Moving into data engineering",
    availability: "Weekends",
  },
  {
    name: "Dipesh L.",
    topic: "Your first open-source contribution",
    availability: "Async reviews",
  },
];
