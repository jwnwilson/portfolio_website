import { iArticle } from "../../shared/interfaces";
import LinkTo from "../LinkTo";
import ArticleMeta from "./ArticleMeta";
import ArticleThumbnail from "./ArticleThumbnail";

const ArticleLead = ({ article }: { article: iArticle }) => {
  const { path, preview } = article;
  return (
    <article className="flex flex-col overflow-hidden rounded-[20px] bg-ink text-white lg:flex-row">
      <ArticleThumbnail isLead article={article} className="aspect-video min-w-0 lg:w-[57%]" />
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 p-6 lg:p-11">
        <h2 className="m-0 text-[28px] font-bold leading-[1.12] tracking-tight text-grass lg:text-[38px]">
          <LinkTo href={path} className="hover:underline">
            {preview.articleTitle}
          </LinkTo>
        </h2>
        <p className="m-0 text-xl leading-normal">{preview.shortIntro}</p>
        <ArticleMeta article={preview} className="text-mist-muted" />
      </div>
    </article>
  );
};

export default ArticleLead;
