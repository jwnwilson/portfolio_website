import { accentFor } from "../../constants/accents";
import { IArticleHeaderData } from "../../shared/interfaces";
import { combineClasses } from "../../utils/utils";
import LinkTo from "../LinkTo";

const ArticleHeader = ({ article }: { article: IArticleHeaderData }) => (
  <header className={combineClasses(accentFor(article.category).band, "dark:text-white")}>
    <div className="wrap flex flex-col gap-[18px] pb-9 pt-7 lg:pb-14 lg:pt-14">
      <h1 className="page-title">{article.articleTitle}</h1>
      <p className="m-0 max-w-[32em] text-xl leading-snug md:text-2xl">{article.shortIntro}</p>
      <p className="m-0 flex flex-wrap gap-x-5 gap-y-1 text-lg">
        {article.category && (
          <LinkTo
            href={`/blog?category=${encodeURIComponent(article.category)}`}
            className="font-semibold underline"
          >
            {article.category}
          </LinkTo>
        )}
        <span>{article.date}</span>
      </p>
    </div>
  </header>
);

export default ArticleHeader;
