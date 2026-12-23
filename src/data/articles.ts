import heroImg from "@/assets/news-hero-1.jpg";
import politicsImg from "@/assets/news-politics.jpg";
import sportsImg from "@/assets/news-sports.jpg";
import businessImg from "@/assets/news-business.jpg";
import techImg from "@/assets/news-tech.jpg";
import entImg from "@/assets/news-entertainment.jpg";
import worldImg from "@/assets/news-world.jpg";
import featureImg from "@/assets/news-feature.jpg";

export type Category =
  | "Politics"
  | "Sports"
  | "Business"
  | "Entertainment"
  | "Tech"
  | "World"
  | "Opinion";

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  image: string;
  category: Category;
  author: string;
  authorRole: string;
  publishedAt: string; // ISO
  readMinutes: number;
  isVideo?: boolean;
  views: number;
  tags: string[];
  featured?: boolean;
}

export const categories: Category[] = [
  "Politics",
  "World",
  "Business",
  "Sports",
  "Tech",
  "Entertainment",
  "Opinion",
];

const lorem = [
  "Across the valley, signals of change have been gathering for weeks. Lawmakers, citizens and analysts alike say this moment may redefine how the country navigates the months ahead.",
  "Sources close to the matter, speaking on condition of anonymity, described an atmosphere of cautious optimism mixed with the familiar weight of unresolved promises.",
  "Independent observers pointed to three converging trends: shifting public sentiment, a fragile economic outlook, and a younger generation increasingly fluent in the language of accountability.",
  "“The story is not in the headlines, it is in the quiet rooms where decisions are being made,” one senior official told TheLaalten.com. The next 72 hours, they added, will be decisive.",
  "What happens next will depend less on declarations and more on follow-through — a lesson the public has learned, often painfully, before.",
];

export const articles: Article[] = [
  {
    slug: "kathmandu-dawn-policy-shift-signals-new-era",
    title: "Kathmandu at Dawn: Policy Shift Signals a New Era for the Valley",
    excerpt:
      "A coalition of lawmakers and civic leaders unveiled sweeping reforms aimed at modernising governance — and the response has been louder than expected.",
    body: lorem,
    image: heroImg,
    category: "Politics",
    author: "Aakriti Sharma",
    authorRole: "Senior Political Correspondent",
    publishedAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    readMinutes: 6,
    isVideo: true,
    views: 24890,
    tags: ["Nepal", "Reform", "Coalition"],
    featured: true,
  },
  {
    slug: "everest-spring-season-record-climbers",
    title: "Everest Spring Season Opens with Record Number of Climbers",
    excerpt:
      "Base camp is buzzing as more than 450 permits have been issued — the highest figure in a decade.",
    body: lorem,
    image: featureImg,
    category: "World",
    author: "Bibek Thapa",
    authorRole: "Field Reporter",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    readMinutes: 5,
    views: 18230,
    tags: ["Everest", "Tourism", "Climbing"],
    featured: true,
  },
  {
    slug: "parliament-passes-landmark-digital-bill",
    title: "Parliament Passes Landmark Digital Rights Bill in Late-Night Vote",
    excerpt:
      "The bill establishes the strongest data-protection framework in the region — but enforcement remains the open question.",
    body: lorem,
    image: politicsImg,
    category: "Politics",
    author: "Suman Karki",
    authorRole: "Policy Editor",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString(),
    readMinutes: 7,
    views: 12450,
    tags: ["Digital Rights", "Privacy", "Law"],
  },
  {
    slug: "nepal-cricket-historic-win-asia-cup",
    title: "Nepal Storms into Asia Cup Semis After Historic Win",
    excerpt:
      "An unforgettable night under the floodlights as the underdogs upset a top-ranked side in front of a roaring home crowd.",
    body: lorem,
    image: sportsImg,
    category: "Sports",
    author: "Rajan Pradhan",
    authorRole: "Sports Desk",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    readMinutes: 4,
    isVideo: true,
    views: 33120,
    tags: ["Cricket", "Asia Cup", "Nepal"],
    featured: true,
  },
  {
    slug: "nepse-rebounds-foreign-investment-surge",
    title: "NEPSE Rebounds as Foreign Investment Filings Quietly Surge",
    excerpt:
      "After three weeks of decline, the index closed up 2.3% — analysts credit a fresh wave of regional capital interest.",
    body: lorem,
    image: businessImg,
    category: "Business",
    author: "Pratima Joshi",
    authorRole: "Markets Reporter",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    readMinutes: 5,
    views: 9870,
    tags: ["Markets", "NEPSE", "Investment"],
  },
  {
    slug: "ai-startup-kathmandu-series-a",
    title: "Kathmandu AI Startup Closes $12M Series A — Locally Built, Globally Aimed",
    excerpt:
      "The two-year-old firm becomes the latest sign that the country’s tech ecosystem is graduating to a new league.",
    body: lorem,
    image: techImg,
    category: "Tech",
    author: "Niraj Adhikari",
    authorRole: "Tech Correspondent",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 10).toISOString(),
    readMinutes: 6,
    views: 15600,
    tags: ["Startup", "AI", "Funding"],
  },
  {
    slug: "global-summit-climate-finance-deal",
    title: "Global Summit Inches Toward Long-Awaited Climate Finance Deal",
    excerpt:
      "Delegates worked through the night as small mountainous nations pushed for a binding fund.",
    body: lorem,
    image: worldImg,
    category: "World",
    author: "Maya Lama",
    authorRole: "Diplomatic Correspondent",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(),
    readMinutes: 8,
    views: 7430,
    tags: ["Climate", "Diplomacy", "UN"],
  },
  {
    slug: "indie-music-scene-renaissance",
    title: "Inside the Quiet Renaissance of Nepal’s Indie Music Scene",
    excerpt:
      "Sold-out venues, a streaming boom and a new generation of producers are rewriting the script.",
    body: lorem,
    image: entImg,
    category: "Entertainment",
    author: "Ishan Rai",
    authorRole: "Culture Writer",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
    readMinutes: 5,
    isVideo: true,
    views: 11290,
    tags: ["Music", "Culture", "Indie"],
  },
  {
    slug: "opinion-newsroom-trust-2026",
    title: "Opinion: Why Trust in the Newsroom Will Define 2026",
    excerpt:
      "In an age of generated images and synthetic voices, the human-edited byline is no longer a formality — it is the product.",
    body: lorem,
    image: techImg,
    category: "Opinion",
    author: "Editorial Board",
    authorRole: "TheLaalten.com",
    publishedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    readMinutes: 4,
    views: 5210,
    tags: ["Media", "Trust", "Opinion"],
  },
];

export const breakingHeadlines: string[] = [
  "Parliament passes landmark digital rights bill in late-night vote",
  "Nepal beats top-ranked side to enter Asia Cup semi-finals",
  "NEPSE closes up 2.3% as foreign investment filings surge",
  "Climate finance deal inches forward at global summit",
  "Kathmandu AI startup raises $12M in Series A round",
  "Everest spring season opens with record 450+ permits issued",
];

export function getArticleBySlug(slug: string) {
  return articles.find((a) => a.slug === slug);
}

export function getRelated(slug: string, category: Category, limit = 3) {
  return articles
    .filter((a) => a.slug !== slug && a.category === category)
    .slice(0, limit);
}

export function getByCategory(category: Category) {
  return articles.filter((a) => a.category === category);
}

export function getTrending(limit = 5) {
  return [...articles].sort((a, b) => b.views - a.views).slice(0, limit);
}

export function getFeatured() {
  return articles.filter((a) => a.featured);
}

export function timeAgo(iso: string) {
  const diff = Date.now() - new Date(iso).getTime();
  const m = Math.floor(diff / 60000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  return `${d}d ago`;
}