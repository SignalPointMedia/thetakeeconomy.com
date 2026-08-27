/* data.js — The Signal Archive catalog data
   In production this would be generated from a CMS / Cloudinary asset index.
   Each entry represents one "box" on the index gallery: an issue, a feature, or a dossier. */

const SIGNAL_CATALOG = [
  {
    id: 'vol-12',
    weight: 'xl',
    kind: 'Issue',
    title: 'The Sovereign Stack',
    volume: 'Vol. XII',
    date: '2026',
    description:
      'Our cover story on data sovereignty architecture, AI governance at the network edge, and a conversation with the engineers building the sovereign home protocol.',
    image: 'assets/covers/vol12.jpg',
    href: 'issue.html?v=12',
    pages: 68,
  },
  {
    id: 'vol-11',
    weight: 'lg',
    kind: 'Issue',
    title: 'Signal Through the Storm',
    volume: 'Vol. XI',
    date: '2026',
    description:
      'Field dispatches on infrastructure resilience, decentralized systems under pressure, and what a decade of broadband builds taught us about staying online.',
    image: 'assets/covers/vol11.jpg',
    href: 'issue.html?v=11',
    pages: 72,
  },
  {
    id: 'vol-10',
    weight: 'lg',
    kind: 'Issue',
    title: 'Concentric Circles',
    volume: 'Vol. X',
    date: '2025',
    description:
      'A tenth-volume retrospective on the return of the home server, privacy-first architecture, and why the smallest network is sometimes the strongest one.',
    image: 'assets/covers/vol10.jpg',
    href: 'issue.html?v=10',
    pages: 64,
  },
  {
    id: 'feature-ai-governance',
    weight: 'md',
    kind: 'Feature',
    title: 'AI Governance at the Edge',
    volume: 'Vol. XII · Feature',
    date: 'Aug 2026',
    description:
      'Who governs a model that runs on your own hardware? A field report from the frontier of decentralized AI accountability.',
    image: 'assets/scans/vol12-spread-02.jpg',
    href: 'issue.html?v=12&page=2',
    pages: 6,
  },
  {
    id: 'feature-qa-sovereignty',
    weight: 'md',
    kind: 'Interview',
    title: 'Q&A: A Digital Sovereignty Architect',
    volume: 'Vol. XII · Interview',
    date: 'Aug 2026',
    description:
      'True independence isn\u2019t isolation \u2014 it\u2019s resilience through controlled interdependence. A conversation on building national data frameworks.',
    image: 'assets/scans/vol12-spread-03.jpg',
    href: 'issue.html?v=12&page=3',
    pages: 4,
  },
  {
    id: 'field-notes-12',
    weight: 'sm',
    kind: 'Field Notes',
    title: 'Three Principles for Model Custody',
    volume: 'Vol. XII · Notes',
    date: 'Aug 2026',
    description: 'A working list for teams deciding how much of their AI stack to keep in-house.',
    image: 'assets/scans/vol12-page-04.jpg',
    href: 'issue.html?v=12&page=4',
    pages: 1,
  },
  {
    id: 'dossier-sovereign-stack',
    weight: 'sm',
    kind: 'Dossier',
    title: 'The Sovereign Stack, Annotated',
    volume: 'Vol. XII · Dossier',
    date: 'Aug 2026',
    description:
      'Our cover feature with editor annotations \u2014 sourcing, corrections, and the interviews that didn\u2019t make the final cut.',
    image: 'assets/scans/vol12-spread-01.jpg',
    href: 'issue.html?v=12&page=1',
    pages: 3,
  },
  {
    id: 'archive-note',
    weight: 'sm',
    kind: 'Archive Note',
    title: 'How We Scan the Back Catalog',
    volume: 'Editorial',
    date: 'Jul 2026',
    description:
      'A short note on our page-scanning pipeline, deep-zoom delivery, and why every issue since Vol. I stays browsable at full resolution.',
    image: 'assets/scans/vol12-spread-01.jpg',
    href: 'issue.html?v=12&page=1',
    pages: 1,
  },
];

/* Issue-level page data used by the flipbook reader. Vol. 12 has full page scans;
   other volumes reuse placeholder imagery to demonstrate the reader at scale. */
const SIGNAL_ISSUES = {
  12: {
    title: 'The Sovereign Stack',
    volume: 'Vol. XII',
    date: 'August 2026',
    cover: 'assets/covers/vol12.jpg',
    pages: [
      { type: 'cover', image: 'assets/covers/vol12.jpg', label: 'Cover' },
      { type: 'spread', image: 'assets/scans/vol12-spread-01.jpg', label: 'Pages 22\u201323', title: 'The Sovereign Stack' },
      { type: 'spread', image: 'assets/scans/vol12-spread-02.jpg', label: 'Pages 24\u201325', title: 'AI Governance at the Edge' },
      { type: 'spread', image: 'assets/scans/vol12-spread-03.jpg', label: 'Pages 34\u201335', title: 'Q&A: A Digital Sovereignty Architect' },
      { type: 'page', image: 'assets/scans/vol12-page-04.jpg', label: 'Page 12', title: 'Field Notes' },
    ],
  },
  11: {
    title: 'Signal Through the Storm',
    volume: 'Vol. XI',
    date: 'April 2026',
    cover: 'assets/covers/vol11.jpg',
    pages: [
      { type: 'cover', image: 'assets/covers/vol11.jpg', label: 'Cover' },
      { type: 'spread', image: 'assets/scans/vol12-spread-01.jpg', label: 'Pages 8\u20139', title: 'Infrastructure Under Pressure' },
      { type: 'spread', image: 'assets/scans/vol12-spread-02.jpg', label: 'Pages 18\u201319', title: 'Decentralized by Design' },
    ],
  },
  10: {
    title: 'Concentric Circles',
    volume: 'Vol. X',
    date: 'December 2025',
    cover: 'assets/covers/vol10.jpg',
    pages: [
      { type: 'cover', image: 'assets/covers/vol10.jpg', label: 'Cover' },
      { type: 'spread', image: 'assets/scans/vol12-spread-03.jpg', label: 'Pages 10\u201311', title: 'The Return of the Home Server' },
      { type: 'page', image: 'assets/scans/vol12-page-04.jpg', label: 'Page 30', title: 'Field Notes' },
    ],
  },
};

/* Box Builder: "AI computer" skill folders + discoverable references.
   In production, each reference would be discovered live via automated search
   (audio libraries, video indexes, image search, AI-generated drafts) and
   built directly into a page box. Here the discovery results are mocked
   to demonstrate the authoring concept. */
const BUILDER_FOLDERS = {
  audio: {
    label: 'Audio',
    description: 'Interview recordings, ambient field audio, and narration discoverable for embedding as an audio box.',
    references: [
      { id: 'a1', title: 'Full interview: Sovereignty Architect (42:18)', source: 'Editorial archive', tag: 'Interview audio', boxType: 'quote', preview: 'quote' },
      { id: 'a2', title: 'Field recording: Server room ambience', source: 'Location audio', tag: 'Ambient', boxType: 'meta', preview: 'meta' },
      { id: 'a3', title: 'Narrated read-aloud: The Sovereign Stack', source: 'AI narration, auto-generated', tag: 'Narration', boxType: 'body', preview: 'body' },
      { id: 'a4', title: 'Podcast clip: Home Server Revival (Ep. 14)', source: 'External discovery', tag: 'Podcast', boxType: 'quote', preview: 'quote' },
    ],
  },
  video: {
    label: 'Video',
    description: 'B-roll, explainer clips, and motion assets discoverable for embedding as a video-driven image box.',
    references: [
      { id: 'v1', title: 'B-roll: Data center rack pan (0:22)', source: 'Stock discovery', tag: 'B-roll', boxType: 'image', preview: 'image' },
      { id: 'v2', title: 'Explainer: What is a sovereign stack?', source: 'AI-generated explainer', tag: 'Explainer', boxType: 'image', preview: 'image' },
      { id: 'v3', title: 'Studio interview cutdown (1:04)', source: 'Editorial archive', tag: 'Interview video', boxType: 'image', preview: 'image' },
    ],
  },
  image: {
    label: 'Image',
    description: 'Photography, diagrams, and illustration discoverable and croppable directly into an image box.',
    references: [
      { id: 'i1', title: 'Server rack under dramatic lighting', source: 'Archive / T. Reynolds', tag: 'Photography', boxType: 'image', preview: 'image' },
      { id: 'i2', title: 'Network topology diagram', source: 'AI-generated diagram', tag: 'Diagram', boxType: 'image', preview: 'image' },
      { id: 'i3', title: 'Concentric brass rings, cover study', source: 'Archive / Vol. X', tag: 'Illustration', boxType: 'image', preview: 'image' },
      { id: 'i4', title: 'Storm over transmission tower', source: 'Archive / Vol. XI', tag: 'Photography', boxType: 'image', preview: 'image' },
      { id: 'i5', title: 'Halftone texture, print scan detail', source: 'Scan library', tag: 'Texture', boxType: 'image', preview: 'image' },
      { id: 'i6', title: 'Shield icon set, editorial ads', source: 'Icon library', tag: 'Icon', boxType: 'ad', preview: 'ad' },
    ],
  },
  ai: {
    label: 'AI',
    description: 'Drafted headlines, summaries, and pull-quotes an AI skill can generate and drop straight into a box.',
    references: [
      { id: 'ai1', title: 'Draft headline set (5 variations)', source: 'AI-generated', tag: 'Headline', boxType: 'headline', preview: 'headline' },
      { id: 'ai2', title: 'Pull-quote extraction from full transcript', source: 'AI-generated', tag: 'Pull-quote', boxType: 'quote', preview: 'quote' },
      { id: 'ai3', title: 'SEO description draft (155 characters)', source: 'AI-generated', tag: 'SEO copy', boxType: 'meta', preview: 'meta' },
      { id: 'ai4', title: 'Body copy summary, 200 words', source: 'AI-generated', tag: 'Summary', boxType: 'body', preview: 'body' },
      { id: 'ai5', title: 'Suggested classified ad copy', source: 'AI-generated', tag: 'Ad copy', boxType: 'ad', preview: 'ad' },
    ],
  },
};
