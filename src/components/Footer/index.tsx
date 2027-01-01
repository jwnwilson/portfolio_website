import { CONTACT_EMAIL, PRIMARY_NAV, WEBSITE_NAME } from "../../../BLOG_CONSTANTS/_BLOG_SETUP";
import { REACH_OUT } from "../../../BLOG_CONSTANTS/_PROFILE";
import { DEFAULT_ACCENT } from "../../constants/accents";
import { CURRENT_YEAR } from "../../constants/appConstants";
import { combineClasses } from "../../utils/utils";
import LinkTo from "../LinkTo";

const EMAIL_LINK = `mailto:${CONTACT_EMAIL}`;

const Footer = () => (
  <footer className={combineClasses(DEFAULT_ACCENT.band, "text-ink dark:text-white")}>
    <div className="wrap flex flex-wrap items-end justify-between gap-x-16 gap-y-6 pt-12 md:pt-[72px]">
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-3 pb-2 md:pb-6">
        <p className="m-0 max-w-[24em] text-2xl font-bold leading-tight tracking-tight md:text-[34px]">
          {REACH_OUT}
        </p>
        <a href={EMAIL_LINK} className="self-start py-2 text-xl font-semibold underline md:text-[22px]">
          {CONTACT_EMAIL}
        </a>
        <div className="flex flex-wrap gap-x-7 text-lg font-medium">
          {PRIMARY_NAV.socials
            .filter(({ link }) => link !== EMAIL_LINK)
            .map(({ label, link, icon }) => (
              <a
                href={link}
                key={link}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 py-2.5 underline"
              >
                <span className="text-2xl">{icon}</span>
                {label}
              </a>
            ))}
        </div>
        <div className="flex flex-wrap gap-x-6 pt-4 text-base md:pt-8">
          <p className="m-0 py-2">
            Copyright © {CURRENT_YEAR} {WEBSITE_NAME}
          </p>
          <LinkTo href="/contact-me" className="py-2 underline">
            Contact Me
          </LinkTo>
          <LinkTo href="/privacy-policy" className="py-2 underline">
            Privacy Policy
          </LinkTo>
          <LinkTo href="/terms-and-condition" className="py-2 underline">
            Terms and Conditions
          </LinkTo>
        </div>
      </div>
      <img
        src="/images/noel-manga.webp"
        alt="Noel drawn in a manga style"
        width={900}
        height={750}
        loading="lazy"
        className="mx-auto block h-auto w-[300px] md:mx-0 md:w-[410px]"
      />
    </div>
  </footer>
);

export default Footer;
