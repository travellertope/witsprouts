// Placeholder content matching the shape future WordPress queries will return.
// Swap these arrays for WPGraphQL/REST fetches once the CMS is connected.

export type Person = {
  initials: string;
  tag: string;
  name: string;
  role: string;
  photoUrl?: string;
};

export const storytellers: Person[] = [
  { initials: "RA", tag: "2025 Prize Winner", name: "Rachel Ajisafe", role: "Storyteller", photoUrl: "/images/people/rachel-ajisafe.jpg" },
  { initials: "DA", tag: "2025 Finalist", name: "Debbie Ajom", role: "Storyteller", photoUrl: "/images/people/debbie-ajom.jpg" },
  { initials: "KR", tag: "2025 Finalist", name: "Keesh Rowland", role: "Storyteller", photoUrl: "/images/people/keesh-rowland.jpg" },
  { initials: "JI", tag: "2025 Judge", name: "Jude Idada", role: "Writer & Filmmaker" },
];


export type Partner = {
  name: string;
  tag: string;
  logo?: string;
};

export const partners: Partner[] = [
  { name: "Hill-Top Creative Arts Foundation", tag: "2025 Storytelling Prize Partner" },
  { name: "Orange Poetry", tag: "2025 Storytelling Prize Partner" },
  { name: "The Moveee", tag: "2025 Storytelling Prize Partner" },
];

