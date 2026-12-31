import { DEFAULT_ACCENT } from "../../constants/accents";
import { LATEST_PROJECT_PATH } from "../../constants/appConstants";
import { combineClasses } from "../../utils/utils";
import LinkTo from "../LinkTo";
import PetScene from "./PetScene";

const Hero = () => (
  <section className={combineClasses(DEFAULT_ACCENT.band, "dark:text-white")}>
    <div className="wrap flex flex-wrap items-center gap-x-8 gap-y-4 pb-8 pt-2 lg:pb-11 lg:pt-7">
      <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-[18px]">
        <h1 className="m-0 text-[clamp(46px,6.2vw,86px)] font-extrabold leading-none tracking-[-0.035em]">
          Hi, I&apos;m Noel!
        </h1>
        <p className="m-0 text-2xl font-medium leading-snug">
          I&apos;m an Engineer &amp; Manager that cares too much about technology
          and people. I keep my ramblings here.
          <br />( I also like bunnies )
        </p>
        <div className="flex flex-wrap gap-3 pt-2.5">
          <LinkTo href={LATEST_PROJECT_PATH} className="btn btn-primary">
            Latest Project
          </LinkTo>
          <LinkTo href="/about-me" className="btn btn-secondary">
            About Me
          </LinkTo>
        </div>
      </div>
      <PetScene />
    </div>
  </section>
);

export default Hero;
