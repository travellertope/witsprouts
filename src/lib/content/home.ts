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

export type Moment = {
  title: string;
  meta: string;
  thumbnail: string;
  href?: string;
};

export const moments: Moment[] = [
  {
    title: 'Shortlist Spotlight: Oyin Osikoya — “The truth can still live inside a story that is not literally true”',
    meta: “Shortlist Spotlight · Nov 2026”,
    thumbnail: “/images/prize-2026/longlist/oyin-osikoya.png”,
    href: “/journal/shortlist-spotlight-oyin-osikoya”,
  },
  {
    title: 'Shortlist Spotlight: Nengi Adoki — “Every story is trying to restore something that was lost”',
    meta: “Shortlist Spotlight · Nov 2026”,
    thumbnail: “/images/prize-2026/longlist/nengi-adoki.jpg”,
    href: “/journal/shortlist-spotlight-nengi-adoki”,
  },
  {
    title: 'Shortlist Spotlight: Dorcas Rotimi — “Spoken word is the last free space”',
    meta: “Shortlist Spotlight · Nov 2026”,
    thumbnail: “/images/prize-2026/longlist/dorcas-rotimi.jpg”,
    href: “/journal/shortlist-spotlight-dorcas-rotimi”,
  },
  {
    title: 'Shortlist Spotlight: Agbeye Oburumu — “The poem has to survive the moment it was written for”',
    meta: “Shortlist Spotlight · Oct 2026”,
    thumbnail: “/images/prize-2026/longlist/agbeye-oburumu.jpg”,
    href: “/journal/shortlist-spotlight-agbeye-oburumu”,
  },
];

export type NewsItem = {
  title: string;
  date: string;
  thumbnail: string;
  href: string;
  category?: string;
};

export const news: NewsItem[] = [
  {
    title: 'Shortlist Spotlight: Oyin Osikoya — “The truth can still live inside a story that is not literally true”',
    date: "Nov 20, 2026",
    thumbnail: "/images/prize-2026/longlist/oyin-osikoya.png",
    href: "/journal/shortlist-spotlight-oyin-osikoya",
    category: "Shortlist Spotlight",
  },
  {
    title: 'Shortlist Spotlight: Nengi Adoki — “Every story is trying to restore something that was lost”',
    date: "Nov 13, 2026",
    thumbnail: "/images/prize-2026/longlist/nengi-adoki.jpg",
    href: "/journal/shortlist-spotlight-nengi-adoki",
    category: "Shortlist Spotlight",
  },
  {
    title: 'Shortlist Spotlight: Dorcas Rotimi — “Spoken word is the last free space”',
    date: "Nov 6, 2026",
    thumbnail: "/images/prize-2026/longlist/dorcas-rotimi.jpg",
    href: "/journal/shortlist-spotlight-dorcas-rotimi",
    category: "Shortlist Spotlight",
  },
  {
    title: 'Shortlist Spotlight: Agbeye Oburumu — “The poem has to survive the moment it was written for”',
    date: "Oct 30, 2026",
    thumbnail: "/images/prize-2026/longlist/agbeye-oburumu.jpg",
    href: "/journal/shortlist-spotlight-agbeye-oburumu",
    category: "Shortlist Spotlight",
  },
  {
    title: "Witsprouts Opens Nominations For The 2nd Edition Of The Storytelling Prize",
    date: "Aug 3, 2026",
    thumbnail: "/images/home/news-nominations.jpg",
    href: "#",
  },
  {
    title: "Rachel Ajisafe Wins ₦500,000 Inaugural Witsprouts Storytelling Prize",
    date: "Oct 9, 2025",
    thumbnail: "/images/home/news-award.jpg",
    href: "#",
  },
  {
    title: "Witsprouts Launches Storytelling Prize To Revive Oral Narratives Across Generations",
    date: "May 9, 2025",
    thumbnail: "/images/home/news-oral-storytelling.jpg",
    href: "#",
  },
  {
    title: "The Witsprouts Project Calls For Submissions To Inaugural Storytelling Prize",
    date: "Mar 22, 2025",
    thumbnail: "/images/home/news-submissions.jpg",
    href: "#",
  },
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

