import { IBM_Plex_Sans_Arabic } from "next/font/google";

const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: "500", variable: "--font-plex-arabic", display: "swap" });

/** Each Latin letter of the name over the Arabic letter it writes. Short vowels have none. */
const LETTERS = [
  { latin: "M", arabic: "م" },
  { latin: "O" },
  { latin: "9", arabic: "ق" },
  { latin: "A", arabic: "ا" },
  { latin: "W", arabic: "و" },
  { latin: "I" },
  { latin: "L", arabic: "ل" },
];

export function NamePlate() {
  return (
    <figure className={`${arabic.variable} rounded-md bg-brand px-5 pt-7 pb-6 text-on-brand sm:px-9 sm:pt-10 sm:pb-8`}>
      <div aria-hidden="true" className="grid grid-cols-7">
        {LETTERS.map(({ latin, arabic: letter }) => {
          const key = latin === "9";
          return (
            <div key={latin} className="flex flex-col items-center">
              <span className={`text-[clamp(2rem,8.5vw,4.75rem)] leading-none font-semibold tracking-[-0.03em] ${key ? "text-brand-accent" : ""}`}>
                {latin}
              </span>
              <span className={`my-3 h-5 w-px sm:my-4 sm:h-7 ${letter ? (key ? "bg-brand-accent" : "bg-on-brand-muted") : "bg-transparent"}`} />
              <span lang="ar" className={`h-[1.6em] font-arabic text-[clamp(1.375rem,5vw,2.5rem)] leading-[1.4] ${key ? "text-brand-accent" : "text-on-brand-muted"}`}>
                {letter}
              </span>
            </div>
          );
        })}
      </div>
      <figcaption className="mt-6 border-t border-brand-line pt-5 text-[0.9375rem] leading-relaxed text-on-brand-muted">
        <span lang="ar" dir="rtl" className="font-arabic text-lg text-on-brand">مقاول</span>
        <span className="text-on-brand"> (mo9awil)</span> is Arabic for a contractor: someone who takes on a job and
        answers for the result. The 9 is how the letter{" "}
        <span lang="ar" className="font-arabic text-brand-accent">ق</span> is typed in Latin script.
      </figcaption>
    </figure>
  );
}
