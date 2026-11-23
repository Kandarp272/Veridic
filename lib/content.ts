/**
 * Editorial content. Kept out of components so copy can be edited without
 * touching layout.
 */

export type ResearchThread = {
  index: string;
  slug: string;
  title: string;
  question: string;
  body: string;
  inProduction: string;
};

export const researchThreads: ResearchThread[] = [
  {
    index: "01",
    slug: "vision-in-the-wild",
    title: "Vision that survives a real room",
    question: "How little of a face do you need before recognition holds?",
    body: "Classroom cameras are badly placed, backlit by a window, and pointed at people who will not sit still. We work on recognition that degrades gracefully under those conditions instead of assuming a studio frame.",
    inProduction: "Partner-school deployments test recognition at the back of the room, in daylight and in shadow.",
  },
  {
    index: "02",
    slug: "on-device-inference",
    title: "Inference on the device, not the cloud",
    question: "What can a ₹8,000 Android phone do without a network?",
    body: "Most Indian schools do not have the bandwidth that cloud-first products quietly assume. We treat the device as the primary compute target and design models to fit inside it, so the system keeps working when the connection does not.",
    inProduction: "Attendance and engagement signals computed locally, then synced once.",
  },
  {
    index: "03",
    slug: "language-as-spoken",
    title: "Language as it is actually spoken",
    question: "Can a model follow a teacher who switches languages mid-sentence?",
    body: "Indian classrooms mix Hindi, Gujarati and English inside a single explanation, over noise from forty students. Transcription and topic extraction are built for that reality rather than clean studio audio.",
    inProduction: "Lecture capture that students can search by topic after class.",
  },
  {
    index: "04",
    slug: "reading-the-room",
    title: "Reading a room without watching people",
    question: "What is the least data needed to tell a teacher they are losing the class?",
    body: "Attention is not a label we put on a student. We look for the smallest aggregate signal that helps a teacher change pace in the moment, and we discard everything not needed to produce it.",
    inProduction: "A single engagement indicator for the teacher, never a public score for a child.",
  },
];

export type Principle = { title: string; body: string };

export const principles: Principle[] = [
  {
    title: "Ship to learn.",
    body: "A result that never meets a user is a hypothesis. Every research thread we keep has a route into something people use, because the field is where the interesting failures live.",
  },
  {
    title: "Constraints first.",
    body: "We start from the worst realistic setup: one weak connection, a mid-range phone, forty students and forty minutes. Anything that only works in ideal conditions is not finished.",
  },
  {
    title: "Collect less.",
    body: "The cheapest data to protect is the data we never stored. Where a representation is enough to do the work, that is what we keep.",
  },
  {
    title: "Measure where it runs.",
    body: "Benchmark accuracy is the beginning of a claim, not the claim. We report accuracy on the hardware and in the rooms we deploy into.",
  },
];

export const product = {
  name: "Shikshak Sahayak",
  byline: "A classroom operating layer for Indian schools.",
  status: "Alpha",
  statusDetail: "First cohort of 50 pilot schools, priority to Gujarat.",
  // Framed as a design position rather than a legal guarantee; the binding text
  // lives in the product's own privacy policy.
  privacyPosition: [
    "Enrolment stores a mathematical embedding. A photograph is not written to disk.",
    "The school decides retention, and remains the controller of its students' data.",
    "Engagement is reported for the class, never as a public attribute of a student.",
    "Enrolment of a minor happens with written parental consent, recorded at the school.",
  ],
} as const;

export const hiring = {
  intro:
    "We are a small team in Ahmedabad working across research and product. There are no separate research and engineering tracks here: the people who train a model are close enough to the classroom to watch it fail.",
  lookingFor: [
    {
      title: "Applied ML",
      body: "Vision or speech, with a bias toward models that fit on a device and a tolerance for messy data.",
    },
    {
      title: "Mobile and frontend",
      body: "Android or React, for interfaces a teacher can use while forty students are waiting.",
    },
    {
      title: "Field deployment",
      body: "The unglamorous work: installing, training, and staying reachable when something breaks on a Monday.",
    },
  ],
  process: [
    { step: "Write to us", body: "A short note and something you have built. It does not need to be polished." },
    { step: "A working conversation", body: "One call about a real problem from our roadmap, not a puzzle." },
    { step: "A paid trial task", body: "A scoped piece of real work, paid, so both sides see how it feels." },
    { step: "Offer", body: "Usually inside two weeks of the first call." },
  ],
  note:
    "If there is no role listed that fits, that is expected. We hire ahead of the org chart. Apply to the general pool.",
} as const;

export type LabNote = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  readingTime: string;
};

/**
 * Lab notes. Empty until there is something real to publish - an empty state is
 * more honest than three invented posts. Add entries here and the index,
 * sitemap and metadata pick them up.
 */
export const labNotes: LabNote[] = [];
