import { ReactNode } from "react";

const HomeLayout = ({ children }: { children: ReactNode }) => (
  <main className="min-h-[60vh] break-words text-lg leading-relaxed">{children}</main>
);

export default HomeLayout;
