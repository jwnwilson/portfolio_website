import { ReactNode } from "react";
import ArticleLayout from "./ArticleLayout";

const StandardLayout = ({ children }: { children: ReactNode }) => <ArticleLayout>{children}</ArticleLayout>;

export default StandardLayout;
