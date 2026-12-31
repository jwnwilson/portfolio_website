import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { SORTED_ARTICLES_BY_DATE } from "../../../BLOG_CONSTANTS/_ARTICLES_LIST";
import { PageLayout } from "../../components";
import { DEFAULT_ACCENT } from "../../constants/accents";
import { iSEO } from "../../shared/interfaces";
import { filterArticles, paginateArticles } from "../../utils/articles";
import { combineClasses } from "../../utils/utils";
import ArticleLead from "../ArticleTiles/ArticleLead";
import ArticleTile from "../ArticleTiles/ArticleTile";
import BlogFilters from "./BlogFilters";
import Pager from "./Pager";

interface IBlogIndexPage {
  articlesPerPage?: number;
  PAGE_SEO?: iSEO;
}

const firstValue = (value?: string | string[]): string | undefined =>
  Array.isArray(value) ? value[0] : value;

const BlogIndexPage = ({ articlesPerPage = 12, PAGE_SEO }: IBlogIndexPage) => {
  const { query } = useRouter();
  const category = firstValue(query.category);
  const author = firstValue(query.author);
  const [search, setSearch] = useState("");
  const [requestedPage, setRequestedPage] = useState(0);
  const results = useRef<HTMLDivElement>(null);

  useEffect(() => setRequestedPage(0), [category, author, search]);

  const articles = filterArticles(SORTED_ARTICLES_BY_DATE, { category, author, search });
  const { lead, items, page, pageCount } = paginateArticles(articles, {
    page: requestedPage,
    perPage: articlesPerPage,
    hasLead: !search.trim(),
  });

  const changePage = (nextPage: number) => {
    setRequestedPage(nextPage);
    results.current?.scrollIntoView();
  };

  return (
    <PageLayout home PAGE_SEO={PAGE_SEO}>
      <div className={combineClasses(DEFAULT_ACCENT.band, "dark:text-white")}>
        <div className="wrap flex flex-col gap-6 pb-8 pt-5 lg:pt-10">
          <div className="flex items-end justify-between gap-6">
            <h1 className="page-title min-w-0 flex-1">{author ? `Posts by ${author}` : "Blog Posts and Experiments"}</h1>
            <img src="/images/game/bunny.webp" alt="" width={197} height={240} className="h-auto w-[clamp(64px,9vw,124px)]" />
          </div>
          <BlogFilters category={category} search={search} onSearch={setSearch} />
        </div>
      </div>
      <div ref={results} className="wrap flex flex-col gap-12 pb-16 pt-8 lg:pb-[88px] lg:pt-14">
        {lead && <ArticleLead article={lead} />}
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-x-8 gap-y-11">
          {items.map((each) => (
            <ArticleTile article={each} key={each.path} />
          ))}
        </div>
        <p role="status" className={articles.length ? "sr-only" : "m-0 text-[22px]"}>
          {articles.length
            ? `${articles.length} posts`
            : "No posts match that search. Try another word or choose All."}
        </p>
        <Pager page={page} pageCount={pageCount} onChange={changePage} />
      </div>
    </PageLayout>
  );
};

export default BlogIndexPage;
