import { iArticle } from "../../shared/interfaces";
import LinkTo from "../LinkTo";
import ArticleMeta from "./ArticleMeta";
import ArticleThumbnail from "./ArticleThumbnail";

const ArticleTile = ({ article }: { article: iArticle }) => {
  const { path, preview } = article;
  return (
    <article className="flex min-w-0 flex-col gap-3.5">
      <ArticleThumbnail
        article={article}
        className="aspect-[16/10] rounded-[14px] ring-1 ring-mist-dark dark:ring-ink"
      />
      <div>
        <h2 className="m-0 mb-1.5 text-[22px] font-semibold leading-tight">
          <LinkTo href={path} className="hover:underline">
            {preview.articleTitle}
          </LinkTo>
        </h2>
        <p className="m-0 mb-2.5 text-lg leading-normal">{preview.shortIntro}</p>
        <ArticleMeta article={preview} className="text-ink-muted dark:text-mist-muted" />
      </div>
    </article>
  );
};

export default ArticleTile;
