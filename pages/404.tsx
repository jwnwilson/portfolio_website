import { PageLayout } from "../src/components";
import LinkTo from "../src/components/LinkTo";
import { DEFAULT_ACCENT } from "../src/constants/accents";
import { iSEO } from "../src/shared/interfaces";
import { combineClasses } from "../src/utils/utils";

const PAGE_SEO: iSEO = {
  title: "Page not found",
  description: "This page doesn't exist or has moved.",
};

const NotFound = () => (
  <PageLayout PAGE_SEO={PAGE_SEO} home>
    <section className={combineClasses(DEFAULT_ACCENT.band, "flex min-h-[60vh] items-center dark:text-white")}>
      <div className="wrap flex flex-wrap items-center gap-x-16 gap-y-8 pb-12 pt-6 lg:pb-[72px] lg:pt-11">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-5">
          <h1 className="page-title">Page not found</h1>
          <p className="m-0 text-2xl font-medium leading-snug">
            This page doesn&apos;t exist or has moved. The bunny couldn&apos;t find it either.
          </p>
          <div className="flex flex-wrap gap-3 pt-2.5">
            <LinkTo href="/blog" className="btn btn-primary">
              Blog
            </LinkTo>
            <LinkTo href="/" className="btn btn-secondary">
              Home
            </LinkTo>
          </div>
        </div>
        <img src="/images/game/bunny.webp" alt="" width={197} height={240} className="h-auto w-[180px]" />
      </div>
    </section>
  </PageLayout>
);

export default NotFound;
