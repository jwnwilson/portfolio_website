import { ReactNode } from "react";
import AuthorCard from "../../components/Misc/AuthorCard";
import { getArticleDetails } from "../../utils/utils";
import ArticleLayout from "./ArticleLayout";

interface IWithSidebar {
  children: ReactNode;
  /** HTML for adverts, written by the site owner in the article file. */
  ads?: string[];
}

const WithSidebar = ({ children, ads = [] }: IWithSidebar) => {
  const article = getArticleDetails();

  return (
    <ArticleLayout
      sidebar={
        <>
          {article && <AuthorCard author={article.preview.author} />}
          {ads.map((ad, i) => (
            <div dangerouslySetInnerHTML={{ __html: ad }} key={i} />
          ))}
        </>
      }
    >
      {children}
    </ArticleLayout>
  );
};

export default WithSidebar;
