import { EXPERIENCE, INTRO } from "../../../BLOG_CONSTANTS/_PROFILE";
import LinkTo from "../LinkTo";
import ImageLink from "../LinkTo/ImageLink";
import Philosophy from "../Philosophy";

const AboutSection = () => (
  <section className="bg-mist dark:bg-ink">
    <div className="wrap flex flex-wrap gap-x-[72px] gap-y-12 py-14 lg:py-[88px]">
      <div className="flex min-w-0 flex-[1_1_420px] flex-col items-start gap-5">
        <div className="flex flex-wrap items-center gap-5">
          <ImageLink href="/about-me">
            <img
              src="/images/headshot_1000.jpg"
              alt="Noel Wilson"
              loading="lazy"
              className="block h-32 w-32 rounded-3xl object-cover object-[center_15%]"
            />
          </ImageLink>
          <h2 className="section-title">A bit about me</h2>
        </div>
        <p className="m-0 text-[21px] font-medium leading-normal">{INTRO}</p>
        <p className="m-0 text-lg leading-relaxed">{EXPERIENCE}</p>
        <LinkTo href="/about-me" className="btn btn-primary">
          About Me
        </LinkTo>
      </div>
      <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-[18px]">
        <h3 className="m-0 text-[26px] font-bold leading-tight">Philosophy</h3>
        <Philosophy />
      </div>
    </div>
  </section>
);

export default AboutSection;
