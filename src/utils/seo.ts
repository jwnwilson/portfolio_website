/** Sections where every page is an article, so a page not in the published list is a draft. */
const ARTICLE_SECTIONS = ["/blog/", "/experiments/"];
const HIDDEN_SECTIONS = ["/tutorial/", "/404/"];

/** The one address for a page: ends in a slash, with no filters or anchors. */
export const toPagePath = (path: string): string => {
  const [pathname] = path.split(/[?#]/);
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
};

const isInSection = (pagePath: string, sections: string[]): boolean =>
  sections.some((section) => pagePath.startsWith(section));

/** Drafts, template tutorials and the not found page stay out of search engines. */
export const isHiddenFromSearch = (pathname: string, publishedPaths: string[]): boolean => {
  const pagePath = toPagePath(pathname);
  if (isInSection(pagePath, HIDDEN_SECTIONS)) return true;

  const isArticle = isInSection(pagePath, ARTICLE_SECTIONS) && !ARTICLE_SECTIONS.includes(pagePath);
  return isArticle && !publishedPaths.includes(`/pages${pathname}.tsx`);
};
