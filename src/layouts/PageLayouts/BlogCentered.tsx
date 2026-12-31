import { ReactNode } from "react";
import AuthorCard from "../../components/Misc/AuthorCard";
import { getArticleDetails } from "../../utils/utils";
import ArticleLayout from "./ArticleLayout";

const Centered = ({ children }: { children: ReactNode }) => {
  const article = getArticleDetails();

  return (
    <ArticleLayout afterArticle={article && <AuthorCard author={article.preview.author} />}>{children}</ArticleLayout>
  );
};

export default Centered;
