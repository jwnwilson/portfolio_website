import { CONTACT_EMAIL } from "../BLOG_CONSTANTS/_BLOG_SETUP";
import { PageLayout } from "../src/components";
import { DEFAULT_ACCENT } from "../src/constants/accents";
import { iSEO } from "../src/shared/interfaces";
import { combineClasses } from "../src/utils/utils";

const PAGE_SEO: iSEO = {
  title: "Contact Me",
  description: "Get in touch with Noel Wilson, Full Stack Engineer and Cloud Architect based in London.",
  keywords: "noel wilson, contact, full stack engineer, cloud architect, london",
  author: "Noel Wilson",
};

const ContactMe = () => (
  <PageLayout PAGE_SEO={PAGE_SEO} home>
    <section className={combineClasses(DEFAULT_ACCENT.band, "dark:text-white")}>
      <div className="wrap flex flex-col gap-5 pb-12 pt-6 lg:pb-[72px] lg:pt-11">
        <h1 className="page-title">Contact Me</h1>
        <p className="m-0 max-w-[32em] text-2xl leading-snug">
          Feel free to reach out if you want to chat about software engineering, leadership, cloud architecture, or
          just want to say hello.
        </p>
        <p className="m-0 text-xl">
          write to me at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline">
            {CONTACT_EMAIL}
          </a>
        </p>
      </div>
    </section>
    <section className="wrap flex flex-col gap-5 py-14 lg:py-[88px]">
      <h2 className="section-title">Work together . . .</h2>
      <p className="m-0 max-w-[40em] text-xl leading-relaxed">
        I am an experienced full stack engineer, cloud architect and engineering manager with 15+ years of industry
        experience. If you have any requirements or just want to connect, feel free to reach out via email or on
        LinkedIn.
      </p>
    </section>
  </PageLayout>
);

export default ContactMe;
