import { ReactNode } from "react";
import ArticleHeader from "../../components/ArticleHeader";
import RelatedArticles from "../../components/Misc/RelatedArticles";
import SocialShare from "../../components/SocialShare/SocialShare";
import { getArticleDetails } from "../../utils/utils";
import classes from "./ArticleLayout.module.scss";

interface IArticleLayout {
  children: ReactNode;
  /** Shown beside the article on wide screens and below it on narrow ones. */
  sidebar?: ReactNode;
  /** Shown under the article text. */
  afterArticle?: ReactNode;
}

/** Shared frame for every article: coloured title, readable column, share links and related posts. */
const ArticleLayout = ({ children, sidebar, afterArticle }: IArticleLayout) => {
  const article = getArticleDetails();

  const body = (
    <div className={classes.article_column}>
      <div className={classes.article_body}>{children}</div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 px-6 pb-14">
        <p className="m-0 text-lg font-semibold">Share this article</p>
        <SocialShare />
      </div>
      {afterArticle && <div className="px-6 pb-14">{afterArticle}</div>}
    </div>
  );

  return (
    <main>
      <article>
        {article && <ArticleHeader article={article.preview} />}
        {sidebar ? (
          <div className="mx-auto max-w-[1192px] lg:flex lg:gap-8">
            {body}
            <div className="flex shrink-0 flex-col gap-6 px-6 pb-14 lg:w-80 lg:px-0 lg:pr-6 lg:pt-14">{sidebar}</div>
          </div>
        ) : (
          body
        )}
      </article>
      {article && <RelatedArticles article={article} />}
    </main>
  );
};

export default ArticleLayout;
