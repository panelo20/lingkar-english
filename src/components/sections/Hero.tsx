import { ArrowDown, MessageCircle } from "lucide-react";
import { PaddyBike } from "@/components/illustrations/PaddyBike";
import { Reveal } from "@/components/motion/Reveal";
import { siteConfig } from "@/data/site.config";
import { generalWaLink } from "@/lib/whatsapp";

const hero = siteConfig.copy.hero;
const titleLines = hero.title.split("\n");

/** Miringkan satu kata di judul tanpa memindahkan teksnya ke komponen. */
function withAccent(line: string) {
  const index = line.indexOf(hero.accentWord);
  if (index === -1) return line;

  return (
    <>
      {line.slice(0, index)}
      <em className="italic text-paddy">{hero.accentWord}</em>
      {line.slice(index + hero.accentWord.length)}
    </>
  );
}

export function Hero() {
  return (
    <section id="atas" aria-labelledby="hero-title" className="relative">
      <div className="shell">
        <div className="grid items-center gap-10 pb-12 pt-6 md:pt-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14 lg:pb-16 lg:pt-14 xl:gap-20">
          <div className="max-w-[38rem]">
            <p
              className="label rise flex items-center gap-3 text-paddy"
              style={{ "--delay": "0.04s" } as React.CSSProperties}
            >
              <span aria-hidden className="h-px w-9 shrink-0 bg-paddy/50" />
              {hero.eyebrow}
            </p>

            <h1
              id="hero-title"
              className="mt-5 font-heading text-[clamp(2.35rem,7.6vw,4.4rem)] font-normal leading-[0.98] tracking-[-0.035em]"
            >
              {titleLines.map((line, index) => (
                <span
                  key={line}
                  className="line-mask"
                  style={
                    { "--delay": `${0.04 + index * 0.06}s` } as React.CSSProperties
                  }
                >
                  <span>{withAccent(line)}</span>
                </span>
              ))}
            </h1>

            <p
              className="rise mt-6 max-w-[32.5rem] text-[0.975rem] leading-relaxed text-muted-foreground md:text-[1.0625rem]"
              style={{ "--delay": "0.3s" } as React.CSSProperties}
            >
              {hero.sub}
            </p>

            <div
              className="rise mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              style={{ "--delay": "0.36s" } as React.CSSProperties}
            >
              <a
                href="#kuis"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-paddy px-6 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-paddy-deep active:translate-y-0"
              >
                {hero.primaryCta}
                <ArrowDown
                  className="size-4 transition-transform duration-300 group-hover:translate-y-0.5"
                  aria-hidden
                />
              </a>
              <a
                href={generalWaLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line bg-paper/60 px-6 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-paper"
              >
                <MessageCircle className="size-4 text-paddy" aria-hidden />
                {hero.secondaryCta}
              </a>
            </div>
          </div>

          <div className="lg:mt-1">
            <div
              className="rise-slide"
              style={{ "--delay": "0.24s" } as React.CSSProperties}
            >
              <div className="grain relative mx-auto aspect-[4/5] max-h-[30rem] w-full max-w-[24rem] overflow-hidden rounded-[1.75rem] border border-line bg-paper md:max-h-[34rem] md:max-w-[27rem] lg:aspect-[5/6] lg:max-h-none lg:max-w-none">
                <PaddyBike
                  title={hero.illustrationAlt}
                  className="absolute inset-0 size-full"
                />
              </div>
            </div>

            <div
              className="rise mx-auto mt-3 flex w-full max-w-[24rem] items-center justify-between gap-4 md:max-w-[27rem] lg:max-w-none"
              style={{ "--delay": "0.4s" } as React.CSSProperties}
            >
              <span className="label text-[0.625rem] text-muted-foreground">
                {hero.coords}
              </span>
              <span className="label text-[0.625rem] text-muted-foreground">
                {hero.place}
              </span>
            </div>
          </div>
        </div>

        <Reveal
          as="ul"
          y={16}
          className="grid grid-cols-3 divide-x divide-line border-y border-line"
        >
          {hero.facts.map((fact, index) => (
            <li
              key={fact.label}
              className={
                index === 0
                  ? "py-4 pr-3"
                  : index === hero.facts.length - 1
                    ? "py-4 pl-3"
                    : "px-3 py-4"
              }
            >
              <span
                data-numeric
                className="block font-heading text-[1.15rem] leading-none tracking-[-0.02em] text-foreground"
              >
                {fact.value}
              </span>
              <span className="label mt-2 block text-[0.625rem] leading-[1.45] text-muted-foreground">
                {fact.label}
              </span>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
