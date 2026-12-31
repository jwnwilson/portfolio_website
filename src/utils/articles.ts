import type { iArticle } from "../shared/interfaces";

export interface IArticleGroup {
  category: string;
  articles: iArticle[];
}

export interface IArticleFilter {
  category?: string;
  author?: string;
  search?: string;
}

export interface IPageOptions {
  page: number;
  perPage: number;
  /** Shows one extra article, displayed large, at the top of the first page. */
  hasLead: boolean;
}

export interface IArticlePage {
  lead?: iArticle;
  items: iArticle[];
  page: number;
  pageCount: number;
}

const publishedAt = (article: iArticle): number => new Date(article.preview.date).getTime();

/** Newest first. An article without a real date (e.g. "TBC") is a draft, so it is left out. */
export const getPublishedArticles = (articles: iArticle[]): iArticle[] =>
  articles
    .filter((each) => !Number.isNaN(publishedAt(each)))
    .sort((a, b) => publishedAt(b) - publishedAt(a));

/** Categories in the preferred order, then any others in the order they first appear. */
export const orderCategories = (articles: iArticle[], preferredOrder: string[]): string[] => {
  const used = new Set(articles.map((each) => each.preview.category || "").filter(Boolean));
  const preferred = preferredOrder.filter((each) => used.has(each));
  const others = Array.from(used).filter((each) => !preferred.includes(each));
  return [...preferred, ...others];
};

export const groupByCategory = (articles: iArticle[], preferredOrder: string[]): IArticleGroup[] =>
  orderCategories(articles, preferredOrder).map((category) => ({
    category,
    articles: articles.filter((each) => each.preview.category === category),
  }));

const matchesSearch = ({ preview }: iArticle, search: string): boolean =>
  [preview.articleTitle, preview.shortIntro, preview.tags].join(" ").toLowerCase().includes(search);

export const filterArticles = (
  articles: iArticle[],
  { category, author, search = "" }: IArticleFilter
): iArticle[] => {
  const normalisedSearch = search.trim().toLowerCase();
  return articles.filter(
    (each) =>
      (!category || each.preview.category === category) &&
      (!author || each.preview.author.name === author) &&
      matchesSearch(each, normalisedSearch)
  );
};

export const paginateArticles = (
  articles: iArticle[],
  { page, perPage, hasLead }: IPageOptions
): IArticlePage => {
  const rest = hasLead ? articles.slice(1) : articles;
  const pageCount = Math.max(1, Math.ceil(rest.length / perPage));
  const currentPage = Math.min(Math.max(0, page), pageCount - 1);
  const start = currentPage * perPage;
  return {
    lead: hasLead && currentPage === 0 ? articles[0] : undefined,
    items: rest.slice(start, start + perPage),
    page: currentPage,
    pageCount,
  };
};

export const getRelatedArticles = (
  articles: iArticle[],
  current: iArticle,
  limit: number
): iArticle[] =>
  articles
    .filter((each) => each.path !== current.path && each.preview.category === current.preview.category)
    .slice(0, limit);

/** The same category always gets the same accent. Accents repeat once they run out. */
export const getCategoryAccent = <T>(
  category: string | undefined,
  categories: string[],
  accents: T[]
): T => accents[Math.max(0, categories.indexOf(category || "")) % accents.length];
