import { CATEGORY_ORDER } from "../../BLOG_CONSTANTS/_BLOG_SETUP";
import { ARTICLES_LIST } from "../../BLOG_CONSTANTS/_ARTICLES_LIST";
import { getCategoryAccent, orderCategories } from "../utils/articles";

export interface IAccent {
  /** Full-width bands: header, title and hero. Darkens in dark mode. */
  band: string;
  /** Small labels and image placeholders. Always bright with dark text. */
  chip: string;
}

// Categories take these in order: Experiments, Stories, then any new ones.
const ACCENTS: IAccent[] = [
  { band: "bg-grass dark:bg-grass-deep", chip: "bg-grass text-ink" },
  { band: "bg-sky dark:bg-sky-deep", chip: "bg-sky text-ink" },
  { band: "bg-amber dark:bg-amber-deep", chip: "bg-amber text-ink" },
  { band: "bg-blossom dark:bg-blossom-deep", chip: "bg-blossom text-ink" },
  { band: "bg-lilac dark:bg-lilac-deep", chip: "bg-lilac text-ink" },
];

const CATEGORIES = orderCategories(ARTICLES_LIST, CATEGORY_ORDER);

export const DEFAULT_ACCENT = ACCENTS[0];

export const accentFor = (category?: string): IAccent =>
  getCategoryAccent(category, CATEGORIES, ACCENTS);
