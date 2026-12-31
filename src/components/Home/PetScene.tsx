import { useState } from "react";
import classes from "./PetScene.module.scss";

const BUNNY_LINES = [
  "I'm bored, let's play!",
  "Hello human!",
  "I'm hungry, I'm going to try find food!",
  "That was yummy!",
  "zzzzz...",
  "That was a nice nap!",
  "Nature is calling...",
  "I want some company!",
];

const hopClass = (talkCount: number): string => {
  if (talkCount === 0) return "";
  return talkCount % 2 ? classes.hop_a : classes.hop_b;
};

const PetScene = () => {
  const [talkCount, setTalkCount] = useState(0);

  return (
    <div className="relative aspect-[580/500] min-w-0 flex-[1_1_440px]">
      <img src="/images/game/grass.webp" alt="" className="absolute left-[1%] top-[6%] w-[13%]" />
      <img src="/images/game/grass.webp" alt="" className="absolute left-[84%] top-[14%] w-[13%]" />
      <img src="/images/game/bowl.webp" alt="" className="absolute bottom-[9%] left-0 w-[19%]" />
      <img
        src="/images/game/noel.webp"
        alt="Noel's character from Pet Simulator"
        className="absolute bottom-[3%] left-[62%] w-[32%]"
      />
      <p
        aria-live="polite"
        className="absolute bottom-[53%] left-[36%] m-0 w-max max-w-[58%] -translate-x-1/2 rounded-[14px] bg-white px-5 py-3 text-center text-lg font-semibold leading-tight text-ink lg:text-[26px]"
      >
        {BUNNY_LINES[talkCount % BUNNY_LINES.length]}
        <svg viewBox="0 0 24 14" aria-hidden="true" className="absolute left-1/2 top-full -mt-px w-6 -translate-x-1/2 fill-white">
          <path d="M0 0h24L12 14z" />
        </svg>
      </p>
      <button
        type="button"
        aria-label="Talk to the bunny"
        onClick={() => setTalkCount((count) => count + 1)}
        className="absolute bottom-[5%] left-[23%] w-[26%] cursor-pointer rounded-2xl border-0 bg-transparent p-0"
      >
        <img src="/images/game/bunny.webp" alt="" className={`block w-full ${hopClass(talkCount)}`} />
      </button>
    </div>
  );
};

export default PetScene;
