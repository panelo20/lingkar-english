import {
  Bike,
  BookOpen,
  MessagesSquare,
  Moon,
  NotebookPen,
  Soup,
  Sunrise,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/sections/SectionHead";
import { siteConfig, type DayInLifeIcon } from "@/data/site.config";

/**
 * Nama ikon di config dipetakan ke komponen di sini, supaya file data
 * tidak perlu mengimpor apa pun dan tetap bisa diganti tanpa sentuh kode.
 */
const icons: Record<DayInLifeIcon, LucideIcon> = {
  sunrise: Sunrise,
  note: NotebookPen,
  book: BookOpen,
  chat: MessagesSquare,
  bowl: Soup,
  bike: Bike,
  moon: Moon,
};

export function DayInLife() {
  const copy = siteConfig.copy.dayInLife;
  const moments = siteConfig.dayInLife;

  return (
    <section
      id="sehari"
      aria-labelledby="sehari-title"
      className="relative z-10 rounded-t-[1.75rem] bg-paddy-deep py-16 text-cream md:rounded-t-[2.5rem] md:py-24"
    >
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead
              id="sehari-title"
              tag={copy.tag}
              title={copy.title}
              sub={copy.sub}
              tone="dark"
              meta={`${String(moments.length).padStart(2, "0")} momen`}
            />
          </div>

          <ol className="mt-2 lg:mt-0">
            {moments.map((moment, index) => {
              const Icon = icons[moment.icon];
              const last = index === moments.length - 1;

              return (
                <li
                  key={`${moment.time}-${moment.title}`}
                  className="grid grid-cols-[3rem_2.25rem_minmax(0,1fr)] gap-x-3 pb-7 last:pb-0 md:grid-cols-[3.25rem_2.5rem_minmax(0,1fr)] md:gap-x-4 md:pb-8"
                >
                  <p
                    data-numeric
                    className="pt-2 font-mono text-[0.75rem] leading-none tracking-[0.02em] text-rice"
                  >
                    {moment.time}
                  </p>

                  <div className="relative flex justify-center">
                    {last ? null : (
                      <span
                        aria-hidden
                        className="absolute left-1/2 top-10 -bottom-8 w-px -translate-x-1/2 bg-cream/15"
                      />
                    )}
                    <span className="relative z-10 flex size-9 items-center justify-center rounded-full border border-cream/25 bg-paddy-deep text-cream">
                      <Icon aria-hidden className="size-4" strokeWidth={1.6} />
                    </span>
                  </div>

                  <Reveal delay={Math.min(index * 0.05, 0.2)} y={12}>
                    <h3 className="pt-1.5 font-heading text-[1.125rem] font-normal leading-snug tracking-[-0.01em] md:text-[1.1875rem]">
                      {moment.title}
                    </h3>
                    <p className="mt-1.5 text-[0.875rem] leading-relaxed text-cream/65">
                      {moment.text}
                    </p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>

        <p className="mt-10 max-w-[40rem] border-t border-cream/15 pt-4 text-[0.6875rem] leading-relaxed text-cream/70">
          {copy.note}
        </p>
      </div>
    </section>
  );
}
