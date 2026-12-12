"use client";

import { ArrowUpRight } from "lucide-react";
import { useQuizRecommendation } from "@/components/quiz/QuizProvider";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/sections/SectionHead";
import { siteConfig } from "@/data/site.config";
import { formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";
import { programWaLink } from "@/lib/whatsapp";

/**
 * Program dan harga, disusun sebagai daftar harga ala papan warung:
 * satu baris per program, garis rambut sebagai pemisah, harga di kanan.
 *
 * Baris yang ditandai "Cocok buat kamu" berasal dari hasil kuis
 * (lihat QuizProvider). Selama kuis belum diisi, tidak ada yang ditandai.
 */
export function Programs() {
  const copy = siteConfig.copy.programs;
  const recommendedId = useQuizRecommendation()?.recommendedId ?? null;

  return (
    <section
      id="program"
      aria-labelledby="program-title"
      className="scroll-mt-24 py-16 md:py-24"
    >
      <div className="shell">
        <SectionHead
          id="program-title"
          tag={copy.tag}
          title={copy.title}
          sub={copy.sub}
          meta={`${String(siteConfig.programs.length).padStart(2, "0")} ${copy.countLabel}`}
        />

        <ul className="mt-10 border-t border-line">
          {siteConfig.programs.map((program, index) => {
            const recommended = program.id === recommendedId;

            return (
              <li key={program.id} className="border-b border-line">
                <Reveal delay={Math.min(index * 0.06, 0.18)} y={14}>
                  <article
                    className={cn(
                      "group relative grid gap-5 py-7 transition-colors duration-300 md:grid-cols-[2.75rem_minmax(0,1fr)_12rem] md:items-start md:gap-6 md:py-8",
                      recommended
                        ? "-mx-4 bg-accent/12 px-4 md:-mx-5 md:px-5"
                        : "hover:bg-paper/50",
                    )}
                  >
                    {recommended ? (
                      <span
                        aria-hidden
                        className="absolute inset-y-0 left-0 w-[3px] bg-accent"
                      />
                    ) : null}

                    <p
                      data-numeric
                      className="label pt-1.5 text-[0.625rem] text-muted-foreground"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </p>

                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                        <h3 className="font-heading text-[1.4rem] font-normal leading-tight tracking-[-0.02em] md:text-[1.625rem]">
                          {program.name}
                        </h3>
                        {recommended ? (
                          <span className="label inline-block -rotate-2 rounded-md bg-accent px-2 py-1 text-[0.5625rem] text-ink">
                            {copy.badge}
                          </span>
                        ) : null}
                      </div>

                      <p className="mt-2 max-w-[34rem] text-[0.9375rem] leading-relaxed text-muted-foreground">
                        {program.forWho}
                      </p>

                      <ul
                        aria-label={copy.highlightsLabel}
                        className="mt-4 flex flex-wrap gap-x-4 gap-y-2"
                      >
                        {program.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-1.5 text-[0.8125rem] leading-snug text-foreground/80"
                          >
                            <span
                              aria-hidden
                              className="size-1 shrink-0 rounded-full bg-paddy/50"
                            />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="md:text-right">
                      <p
                        data-numeric
                        className="font-heading text-[1.5rem] leading-none tracking-[-0.02em]"
                      >
                        {formatRupiah(program.pricePerWeek)}
                        <span className="ml-1 font-sans text-[0.6875rem] tracking-normal text-muted-foreground">
                          {copy.perWeek}
                        </span>
                      </p>

                      <a
                        href={programWaLink(program.name)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex min-h-9 items-center gap-1.5 text-[0.8125rem] font-medium text-paddy underline decoration-paddy/30 decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-paddy"
                      >
                        {copy.askCta}
                        <ArrowUpRight
                          aria-hidden
                          className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <p className="mt-4 max-w-[36rem] text-[0.6875rem] leading-relaxed text-muted-foreground">
          {copy.priceNote}
        </p>
      </div>
    </section>
  );
}
