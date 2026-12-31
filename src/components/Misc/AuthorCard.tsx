import { IAuthor } from "../../shared/interfaces";
import LinkTo from "../LinkTo";
import Avatar from "./Avatar";

const AuthorCard = ({ author }: { author: IAuthor }) => (
  <aside className="rounded-2xl bg-mist p-6 dark:bg-ink">
    <div className="flex items-center gap-3.5">
      <Avatar author={author} className="h-[60px] w-[60px] text-xl" />
      <div>
        <p className="m-0 text-xl font-semibold">{author.name}</p>
        <p className="m-0 text-base">{author.designation}</p>
      </div>
    </div>
    <p className="m-0 mt-3 text-lg leading-normal">{author.bio}</p>
    <LinkTo href={`/blog?author=${encodeURIComponent(author.name)}`} className="mt-3 inline-block text-lg font-medium underline">
      All articles from {author.name}
    </LinkTo>
  </aside>
);

export default AuthorCard;
