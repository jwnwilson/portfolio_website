import { accentFor } from "../../constants/accents";
import { IArticleHeaderData } from "../../shared/interfaces";
import { combineClasses } from "../../utils/utils";

const ArticleMeta = ({ article, className }: { article: IArticleHeaderData; className?: string }) => (
  <p className={combineClasses("m-0 flex flex-wrap items-center gap-x-3 gap-y-1 text-base", className)}>
    {article.category && (
      <span className={combineClasses(accentFor(article.category).chip, "rounded-lg px-3 py-0.5 font-medium")}>
        {article.category}
      </span>
    )}
    {article.date}
  </p>
);

export default ArticleMeta;
