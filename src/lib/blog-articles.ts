import type { BlogArticle } from "./blogs";
import { ARTICLES_A } from "./blog-articles-a";
import { ARTICLES_B } from "./blog-articles-b";

// Order here is the order on the blog page; the first one is the featured article.
const ORDER = [
  "best-business-software-pakistan",
  "best-property-dealer-software-pakistan",
  "doodh-dairy-hisab-pakistan",
  "best-clinic-management-software-pakistan",
  "restaurant-hisab-kaise-rakhen",
  "construction-material-khata-pcmr",
  "khata-book-app-vs-copy",
  "salon-management-software-pakistan",
  "offline-vs-online-software-pakistan",
  "how-to-grow-property-business",
];
const all = [...ARTICLES_A, ...ARTICLES_B];
export const ARTICLES: BlogArticle[] = ORDER.map((s) => all.find((a) => a.slug === s)!).filter(Boolean);
