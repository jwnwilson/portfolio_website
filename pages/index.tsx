import { SORTED_ARTICLES_BY_DATE } from "../BLOG_CONSTANTS/_ARTICLES_LIST";
import { CATEGORY_ORDER, DEFAULT_SEO } from "../BLOG_CONSTANTS/_BLOG_SETUP";
import { PageLayout } from "../src/components";
import AboutSection from "../src/components/Home/AboutSection";
import CategorySection from "../src/components/Home/CategorySection";
import Hero from "../src/components/Home/Hero";
import { groupByCategory } from "../src/utils/articles";

// One section per category: a new category in the article list gets its own automatically.
const ARTICLE_GROUPS = groupByCategory(SORTED_ARTICLES_BY_DATE, CATEGORY_ORDER);

const Home = () => (
  <PageLayout home PAGE_SEO={DEFAULT_SEO}>
    <Hero />
    {ARTICLE_GROUPS.map((group, i) => (
      <CategorySection {...group} isDark={i % 2 === 0} key={group.category} />
    ))}
    <AboutSection />
  </PageLayout>
);

export default Home;
