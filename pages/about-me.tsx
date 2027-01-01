import { EXPERIENCE, INTRO, SKILLS, WHAT_ELSE } from "../BLOG_CONSTANTS/_PROFILE";
import { PageLayout } from "../src/components";
import Philosophy from "../src/components/Philosophy";
import { DEFAULT_ACCENT } from "../src/constants/accents";
import { iSEO } from "../src/shared/interfaces";
import { combineClasses } from "../src/utils/utils";

const PAGE_SEO: iSEO = {
  title: "About Noel Wilson, Engineer / Manager",
  description: "I'm Noel Wilson, an engineering manager, full stack engineer and cloud architect working in London, with over 15 years of experience. I also like bunnies.",
  keywords: "noel wilson, noel, wilson, python, typescript, blog",
  author: "Noel Wilson",
};

const HEADING = "m-0 text-[26px] font-bold leading-tight";

const Intro = () => (
  <section className={combineClasses(DEFAULT_ACCENT.band, "dark:text-white")}>
    <div className="wrap flex flex-wrap items-center gap-x-16 gap-y-8 pb-12 pt-6 lg:pb-[72px] lg:pt-11">
      <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-5">
        <h1 className="page-title">Hello, I'm Noel!</h1>
        <p className="m-0 text-2xl font-medium leading-snug">{INTRO}</p>
        <p className="m-0 text-[19px]">
          {EXPERIENCE} I am an expert with technologies like Python, TypeScript, Terraform, Cloud Services and CI/CD
          platforms.
        </p>
      </div>
      <img
        src="/images/headshot_1000.jpg"
        alt="Noel Wilson"
        className="aspect-square w-full min-w-0 flex-[0_1_260px] rounded-3xl object-cover object-[center_20%]"
      />
    </div>
  </section>
);

const Skills = () => (
  <section className="bg-ink text-white">
    <div className="wrap flex flex-wrap items-baseline gap-x-12 gap-y-5 py-10 lg:py-16">
      <h2 className={HEADING}>Skills</h2>
      <ul className="m-0 flex min-w-0 flex-[1_1_480px] list-none flex-wrap gap-2.5 p-0">
        {SKILLS.map((skill) => (
          <li key={skill} className="rounded-[10px] bg-grass px-4 py-2 font-medium text-ink">
            {skill}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const Weaknesses = () => (
  <section className="flex min-w-0 flex-[1_1_240px] flex-col gap-[18px]">
    <h2 className={HEADING}>Weaknesses</h2>
    <ul className="m-0 list-disc pl-6 text-[19px]">
      <li className="w-max origin-left rotate-[25deg]">CSS</li>
      <li className="pt-3.5">Bad jokes</li>
    </ul>
  </section>
);

const WhatElse = () => (
  <section className="bg-sky dark:bg-sky-deep">
    <div className="wrap flex flex-wrap items-end gap-x-16 gap-y-8 py-14 lg:py-[88px]">
      <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-4 text-[19px]">
        <h2 className="section-title">What else?</h2>
        {WHAT_ELSE.map((each) => (
          <p key={each} className="m-0">
            {each}
          </p>
        ))}
      </div>
      <div className="flex min-w-0 flex-[0_1_400px] items-end justify-center gap-5">
        <img src="/images/game/bunny.webp" alt="A cream bunny" loading="lazy" className="w-1/2 max-w-[190px]" />
        <img
          src="/images/game/grey-bunny.webp"
          alt="A grey bunny"
          loading="lazy"
          className="mb-3.5 w-[36%] max-w-[132px] -scale-x-100"
        />
      </div>
    </div>
  </section>
);

const AboutMe = () => (
  <PageLayout PAGE_SEO={PAGE_SEO} home>
    <Intro />
    <Skills />
    <div className="wrap flex flex-wrap gap-x-[72px] gap-y-10 py-14 lg:py-[88px]">
      <section className="flex min-w-0 flex-[2_1_420px] flex-col gap-[18px]">
        <h2 className={HEADING}>Philosophy</h2>
        <Philosophy />
      </section>
      <Weaknesses />
    </div>
    <WhatElse />
  </PageLayout>
);

export default AboutMe;
