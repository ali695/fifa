export type MatchStatus = "Not Started" | "Live" | "Half-Time" | "Full-Time";

export type Team = {
  slug: string;
  name: string;
  short: string;
  region: string;
  colors: [string, string];
  fanCount: string;
  story: string;
};

export type Match = {
  id: string;
  home: string;
  away: string;
  homeScore: number;
  awayScore: number;
  status: MatchStatus;
  minute?: number;
  stage: string;
  venue: string;
  date: string;
  hype: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  body: string[];
};

export const teams: Team[] = [
  { slug: "usa", name: "United States", short: "USA", region: "North America", colors: ["#1b4fff", "#ff315a"], fanCount: "4.8M", story: "Home soil, young stars and a crowd ready to turn every night into a statement." },
  { slug: "england", name: "England", short: "ENG", region: "Europe", colors: ["#ffffff", "#d82035"], fanCount: "6.1M", story: "A nation with history on its shoulders and a generation chasing the missing final touch." },
  { slug: "brazil", name: "Brazil", short: "BRA", region: "South America", colors: ["#f5c542", "#32ff8f"], fanCount: "9.5M", story: "Rhythm, pressure and that unmistakable feeling that magic is never far away." },
  { slug: "france", name: "France", short: "FRA", region: "Europe", colors: ["#2f80ff", "#ffffff"], fanCount: "7.2M", story: "Power, elegance and tournament muscle from a squad built for decisive nights." },
  { slug: "germany", name: "Germany", short: "GER", region: "Europe", colors: ["#ffffff", "#10131f"], fanCount: "5.9M", story: "Reset energy, ruthless habits and a football culture that never accepts silence." },
  { slug: "argentina", name: "Argentina", short: "ARG", region: "South America", colors: ["#74c7ff", "#ffffff"], fanCount: "8.4M", story: "Emotion everywhere, songs everywhere, and belief that travels louder than any drum." },
  { slug: "spain", name: "Spain", short: "ESP", region: "Europe", colors: ["#ff315a", "#f5c542"], fanCount: "5.1M", story: "Control, technique and a new wave trying to make possession feel dangerous again." },
  { slug: "japan", name: "Japan", short: "JPN", region: "Asia", colors: ["#ffffff", "#2f80ff"], fanCount: "3.7M", story: "Speed, discipline and the calm confidence of a team nobody wants to chase." },
];

export const matches: Match[] = [
  {
    id: "usa-eng-2026",
    home: "United States",
    away: "England",
    homeScore: 1,
    awayScore: 1,
    status: "Live",
    minute: 67,
    stage: "Group Stage",
    venue: "MetLife Stadium",
    date: "2026-06-14T20:00:00-04:00",
    hype: "A heavyweight group-night roar with both fanbases flooding the timeline.",
  },
  {
    id: "bra-ger-2026",
    home: "Brazil",
    away: "Germany",
    homeScore: 0,
    awayScore: 0,
    status: "Not Started",
    stage: "Group Stage",
    venue: "AT&T Stadium",
    date: "2026-06-15T18:00:00-05:00",
    hype: "History in the air and a fixture that needs no extra electricity.",
  },
  {
    id: "fra-jpn-2026",
    home: "France",
    away: "Japan",
    homeScore: 2,
    awayScore: 1,
    status: "Half-Time",
    minute: 45,
    stage: "Group Stage",
    venue: "BC Place",
    date: "2026-06-15T17:00:00-07:00",
    hype: "France lead, Japan are still pressing, and the second half has chaos written all over it.",
  },
  {
    id: "arg-esp-2026",
    home: "Argentina",
    away: "Spain",
    homeScore: 3,
    awayScore: 2,
    status: "Full-Time",
    stage: "Knockouts",
    venue: "Rose Bowl",
    date: "2026-06-28T19:30:00-07:00",
    hype: "A five-goal classic that already feels like it belongs in tournament folklore.",
  },
];

export const standings = [
  {
    group: "Group A",
    rows: [
      { team: "United States", played: 2, wins: 1, draws: 1, losses: 0, goals: "3:1", points: 4 },
      { team: "England", played: 2, wins: 1, draws: 1, losses: 0, goals: "4:2", points: 4 },
      { team: "Japan", played: 2, wins: 1, draws: 0, losses: 1, goals: "2:2", points: 3 },
      { team: "Spain", played: 2, wins: 0, draws: 0, losses: 2, goals: "1:5", points: 0 },
    ],
  },
  {
    group: "Group B",
    rows: [
      { team: "Brazil", played: 2, wins: 2, draws: 0, losses: 0, goals: "5:1", points: 6 },
      { team: "France", played: 2, wins: 1, draws: 0, losses: 1, goals: "3:3", points: 3 },
      { team: "Germany", played: 2, wins: 1, draws: 0, losses: 1, goals: "2:2", points: 3 },
      { team: "Argentina", played: 2, wins: 0, draws: 0, losses: 2, goals: "2:6", points: 0 },
    ],
  },
];

export const articles: Article[] = [
  {
    slug: "why-the-first-week-feels-like-a-final",
    title: "Why the First Week Already Feels Like a Final",
    excerpt: "The group stage is where nerves become stories, and the first wave of matches can rewrite a fanbase overnight.",
    category: "Match Previews",
    author: "Maya Reyes",
    date: "2026-06-01",
    readTime: "5 min",
    body: [
      "World Cup football has a strange clock. A month looks long on paper, then the first whistle arrives and everything starts moving at sprint speed.",
      "The opening week is not only about points. It is about national mood, shirt sales, family group chats, early heroes, missed chances and the kind of small moments that become permanent memory.",
      "For fans, the first week is when the tournament becomes personal. You learn who looks heavy, who looks fearless and which fixture suddenly feels impossible to miss.",
    ],
  },
  {
    slug: "the-watchalong-era-of-football-fandom",
    title: "The Watchalong Era of Football Fandom",
    excerpt: "Fans do not only watch matches now. They gather, react, clip, predict, argue and build a second stadium online.",
    category: "Fan Culture",
    author: "Jon Bell",
    date: "2026-06-03",
    readTime: "4 min",
    body: [
      "The modern matchday has two crowds. One is inside the stadium. The other is everywhere else, loud through phones, laptops and living rooms.",
      "Watchalongs work because they respect the nervous energy of fans. They do not replace the match; they give the emotion somewhere to go.",
      "The best watchalong coverage is honest about its role: no footage, no borrowed broadcast sound, only commentary, score context and the shared release when the ball hits the net.",
    ],
  },
  {
    slug: "how-to-read-a-group-table-without-panicking",
    title: "How to Read a Group Table Without Panicking",
    excerpt: "Goal difference, head-to-head pressure and the final round maths can make calm people refresh like maniacs.",
    category: "Tactical Notes",
    author: "Elena Kovacs",
    date: "2026-06-05",
    readTime: "6 min",
    body: [
      "A group table is a story disguised as numbers. Points tell you who is comfortable. Goal difference tells you who can breathe.",
      "The final matchday is where the table becomes emotional. One goal in another stadium can change everything about what your team needs.",
      "The cleanest way to follow it is simple: track points first, then goal difference, then the live fixture state. Panic is optional, though football rarely agrees.",
    ],
  },
  {
    slug: "the-rise-of-shareable-fan-identity",
    title: "The Rise of Shareable Fan Identity",
    excerpt: "From fantasy names to jersey cards, fans want quick ways to make the tournament feel like theirs.",
    category: "Viral Moments",
    author: "Nadia Cole",
    date: "2026-06-07",
    readTime: "3 min",
    body: [
      "A World Cup is global, but fandom is intensely personal. Your name, your number, your lucky ritual and your impossible prediction all matter.",
      "Shareable fan tools tap into that tiny emotional truth. They let people say: this is how I watch, this is who I back, this is the version of me that turns up on matchday.",
      "That is why a simple jersey card can travel so quickly. It is playful, but it carries identity.",
    ],
  },
];

export function findTeam(nameOrSlug: string) {
  const key = nameOrSlug.toLowerCase();
  return teams.find((team) => team.slug === key || team.name.toLowerCase() === key);
}

export function findMatch(id: string) {
  return matches.find((match) => match.id === id) ?? matches[0];
}
