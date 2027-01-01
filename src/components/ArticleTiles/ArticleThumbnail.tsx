import { accentFor } from "../../constants/accents";
import { iArticle } from "../../shared/interfaces";
import { combineClasses, transformImagePaths } from "../../utils/utils";
import ImageLink from "../LinkTo/ImageLink";

interface IArticleThumbnail {
  article: iArticle;
  className?: string;
  /** Large images keep their top edge, so screenshots start at the beginning. */
  isLead?: boolean;
}

/** Article image, or a block of the category colour when an article has none. Opens the article. */
const ArticleThumbnail = ({ article: { path, preview }, className, isLead = false }: IArticleThumbnail) => (
  <ImageLink
    href={path}
    className={combineClasses("block overflow-hidden", accentFor(preview.category).chip, className)}
  >
    {preview.thumbnail && (
      <img
        src={transformImagePaths(preview.thumbnail)}
        alt=""
        loading="lazy"
        className={combineClasses("block h-full w-full object-cover", isLead && "object-top")}
      />
    )}
  </ImageLink>
);

export default ArticleThumbnail;
