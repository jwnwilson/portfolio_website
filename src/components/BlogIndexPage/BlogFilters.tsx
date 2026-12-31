import { useRouter } from "next/router";
import { useEffect, useRef } from "react";
import { SORTED_ARTICLES_BY_DATE } from "../../../BLOG_CONSTANTS/_ARTICLES_LIST";
import { CATEGORY_ORDER } from "../../../BLOG_CONSTANTS/_BLOG_SETUP";
import { SEARCH_HASH } from "../../constants/appConstants";
import { groupByCategory } from "../../utils/articles";
import { combineClasses } from "../../utils/utils";
import LinkTo from "../LinkTo";

const FILTERS = [
  { label: "All", href: "/blog", category: undefined, count: SORTED_ARTICLES_BY_DATE.length },
  ...groupByCategory(SORTED_ARTICLES_BY_DATE, CATEGORY_ORDER).map(({ category, articles }) => ({
    label: category,
    href: `/blog?category=${encodeURIComponent(category)}`,
    category,
    count: articles.length,
  })),
];

interface IBlogFilters {
  category?: string;
  search: string;
  onSearch: (search: string) => void;
}

const BlogFilters = ({ category, search, onSearch }: IBlogFilters) => {
  const { asPath, events } = useRouter();
  const searchInput = useRef<HTMLInputElement>(null);

  // Runs on arrival and again whenever the header's search icon is clicked on this page.
  useEffect(() => {
    const focusSearch = (url: string) => {
      if (url.endsWith(`#${SEARCH_HASH}`)) searchInput.current?.focus();
    };
    focusSearch(asPath);
    events.on("hashChangeComplete", focusSearch);
    return () => events.off("hashChangeComplete", focusSearch);
  }, [asPath, events]);

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3.5 text-lg">
      <nav aria-label="Categories" className="flex flex-wrap gap-2">
        {FILTERS.map((filter) => (
          <LinkTo
            href={filter.href}
            key={filter.label}
            isCurrent={filter.category === category}
            className={combineClasses(
              "btn !px-[18px]",
              filter.category === category ? "btn-primary" : "btn-secondary"
            )}
          >
            {filter.label} ({filter.count})
          </LinkTo>
        ))}
      </nav>
      <label className="flex min-w-[200px] flex-[0_1_300px] items-center gap-2.5 font-semibold">
        Search
        <input
          ref={searchInput}
          id={SEARCH_HASH}
          type="search"
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          className="h-12 min-w-0 flex-1 rounded-xl border-2 border-ink bg-white px-3.5 font-normal text-ink"
        />
      </label>
    </div>
  );
};

export default BlogFilters;
