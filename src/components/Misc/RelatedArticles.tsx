import { SORTED_ARTICLES_BY_DATE } from "../../../BLOG_CONSTANTS/_ARTICLES_LIST";
import { iArticle } from "../../shared/interfaces";
import { getRelatedArticles } from "../../utils/articles";
import ArticleThumbnail from "../ArticleTiles/ArticleThumbnail";
import LinkTo from "../LinkTo";

const RELATED_COUNT = 3;

const RelatedArticles = ({ article }: { article: iArticle }) => {
  const related = getRelatedArticles(SORTED_ARTICLES_BY_DATE, article, RELATED_COUNT);
  if (!related.length) return null;

  return (
    <section className="bg-mist dark:bg-ink">
      <div className="wrap flex flex-col gap-7 py-12 lg:py-[72px]">
        <h2 className="m-0 text-[30px] font-bold leading-tight tracking-tight md:text-4xl">
          More {article.preview.category?.toLowerCase()}
        </h2>
        <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,300px),1fr))] gap-8">
          {related.map(({ path, preview }) => (
            <article key={path} className="flex min-w-0 flex-col gap-3.5">
              <ArticleThumbnail article={preview} className="aspect-[16/10] rounded-[14px]" />
              <h3 className="m-0 text-2xl font-bold leading-tight">
                <LinkTo href={path} className="hover:underline">
                  {preview.articleTitle}
                </LinkTo>
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RelatedArticles;
