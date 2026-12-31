import { PHILOSOPHY } from "../../../BLOG_CONSTANTS/_PROFILE";

const Philosophy = () => (
  <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
    {PHILOSOPHY.map(({ better, worse }) => (
      <li key={better} className="flex min-h-[50px] leading-tight text-ink">
        <span className="flex w-[60%] shrink-0 items-center justify-between rounded-l-[10px] bg-grass px-4 py-1.5 text-[19px] font-semibold">
          {better}
          <span>&gt;</span>
        </span>
        <span className="flex min-w-0 flex-1 items-center rounded-r-[10px] bg-mist-dark px-3.5 py-1.5 text-[17px] font-medium">
          {worse}
        </span>
      </li>
    ))}
  </ul>
);

export default Philosophy;
