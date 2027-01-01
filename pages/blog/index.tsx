import BlogIndexPage from "../../src/components/BlogIndexPage";
import { iSEO } from "../../src/shared/interfaces";

const PAGE_SEO: iSEO = {
  title: "Blog Posts and Experiments",
  description:
    "Noel Wilson's stories about leading engineering teams, and experiments with self-hosted LLMs, Kubernetes, Python and building Pet Simulator.",
};

const AllArticles = () => {
  return <BlogIndexPage articlesPerPage={12} PAGE_SEO={PAGE_SEO} />;
};

export default AllArticles;
