import { iArticle } from "../../shared/interfaces";
import { IArticleGroup } from "../../utils/articles";
import { combineClasses } from "../../utils/utils";
import ArticleThumbnail from "../ArticleTiles/ArticleThumbnail";
import LinkTo from "../LinkTo";

const LATEST_COUNT = 4;

const DARK_LOOK = {
  section: "bg-ink text-white",
  link: "text-grass",
  muted: "text-mist-muted",
  button: "bg-grass text-ink",
};
const LIGHT_LOOK = {
  section: "",
  link: "",
  muted: "text-ink-muted dark:text-mist-muted",
  button: "btn-primary",
};
type ILook = typeof DARK_LOOK;

const LeadArticle = ({ article, look }: { article: iArticle; look: ILook }) => {
  const { path, preview } = article;
  return (
    <article className="flex min-w-0 flex-[1_1_460px] flex-col gap-[18px]">
      <ArticleThumbnail isLead article={article} className="aspect-video rounded-2xl" />
      <div>
        <h3 className={combineClasses(look.link, "m-0 mb-2 text-[28px] font-bold leading-tight tracking-tight md:text-[32px]")}>
          <LinkTo href={path} className="hover:underline">
            {preview.articleTitle}
          </LinkTo>
        </h3>
        <p className="m-0 mb-1 text-xl leading-normal">{preview.shortIntro}</p>
        <p className={combineClasses(look.muted, "m-0 text-base")}>{preview.date}</p>
      </div>
    </article>
  );
};

const LatestArticle = ({ article: { path, preview }, look }: { article: iArticle; look: ILook }) => (
  <article>
    <h3 className={combineClasses(look.link, "m-0 mb-1 text-[22px] font-semibold leading-tight")}>
      <LinkTo href={path} className="hover:underline">
        {preview.articleTitle}
      </LinkTo>
    </h3>
    <p className="m-0 mb-0.5 text-lg leading-normal">{preview.shortIntro}</p>
    <p className={combineClasses(look.muted, "m-0 text-base")}>{preview.date}</p>
  </article>
);

const CategorySection = ({ category, articles, isDark }: IArticleGroup & { isDark: boolean }) => {
  const look = isDark ? DARK_LOOK : LIGHT_LOOK;
  const [lead, ...others] = articles;

  return (
    <section className={look.section}>
      <div className="wrap flex flex-col gap-8 py-14 lg:py-[88px]">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <h2 className="section-title">{category}</h2>
          <LinkTo href={`/blog?category=${encodeURIComponent(category)}`} className={combineClasses("btn", look.button)}>
            All {articles.length} {category.toLowerCase()}
          </LinkTo>
        </div>
        <div className="flex flex-wrap gap-x-14 gap-y-9">
          <LeadArticle article={lead} look={look} />
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-7">
            {others.slice(0, LATEST_COUNT).map((each) => (
              <LatestArticle article={each} look={look} key={each.path} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
