import { longlist2026, type Nominee } from "./longlist2026";

const shortlistSlugs = [
  "agbeye-oburumu",
  "dorcas-rotimi",
  "nengi-adoki",
  "oyin-osikoya",
];

export type { Nominee };

export const shortlist2026: Nominee[] = shortlistSlugs.map(
  (slug) => longlist2026.find((n) => n.slug === slug)!
);
