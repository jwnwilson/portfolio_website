import { accentFor } from "../../constants/accents";
import { IArticleHeaderData } from "../../shared/interfaces";
import { combineClasses, transformImagePaths } from "../../utils/utils";

interface IArticleThumbnail {
  article: IArticleHeaderData;
  className?: string;
  /** Large images keep their top edge, so screenshots start at the beginning. */
  isLead?: boolean;
}

/** Article image, or a block of the category colour when an article has none. */
const ArticleThumbnail = ({ article, className, isLead = false }: IArticleThumbnail) => (
  <div className={combineClasses(accentFor(article.category).chip, "overflow-hidden", className)}>
    {article.thumbnail && (
      <img
        src={transformImagePaths(article.thumbnail)}
        alt=""
        loading="lazy"
        className={combineClasses("block h-full w-full object-cover", isLead && "object-top")}
      />
    )}
  </div>
);

export default ArticleThumbnail;
