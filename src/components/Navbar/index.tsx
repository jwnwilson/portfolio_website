import { AiOutlineSearch } from "react-icons/ai";
import { PRIMARY_NAV, WEBSITE_NAME } from "../../../BLOG_CONSTANTS/_BLOG_SETUP";
import { DEFAULT_ACCENT } from "../../constants/accents";
import { SEARCH_HASH } from "../../constants/appConstants";
import { combineClasses } from "../../utils/utils";
import LinkTo from "../LinkTo";
import ThemeToggle from "./ThemeToggle";

const ICON_LINK = "flex h-11 w-11 items-center justify-center text-2xl";

const Navbar = ({ band = DEFAULT_ACCENT.band }: { band?: string }) => (
  <header className={combineClasses(band, "text-ink dark:text-white")}>
    <div className="wrap flex flex-wrap items-center gap-x-4 py-3.5 md:gap-x-8">
      <LinkTo href="/" className="mr-auto py-2 text-xl font-bold md:text-[22px]">
        {WEBSITE_NAME}
      </LinkTo>
      <nav aria-label="Main" className="flex flex-wrap gap-x-4 text-lg font-medium md:gap-x-6">
        {PRIMARY_NAV.navLinks.map(({ label, path, newTab }) => (
          <LinkTo href={path} key={path} newTab={newTab} className="py-2.5 hover:underline">
            {label}
          </LinkTo>
        ))}
      </nav>
      <div className="-mx-2.5 flex flex-wrap">
        {PRIMARY_NAV.socials.map(({ label, link, icon }) => (
          <a
            href={link}
            key={link}
            aria-label={label}
            target="_blank"
            rel="noopener noreferrer"
            className={ICON_LINK}
          >
            {icon}
          </a>
        ))}
        <LinkTo href={`/blog#${SEARCH_HASH}`} label="Search posts" className={ICON_LINK}>
          <AiOutlineSearch />
        </LinkTo>
        <ThemeToggle className={ICON_LINK} />
      </div>
    </div>
  </header>
);

export default Navbar;
