import { Play } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/sections/SectionHead";
import { siteConfig, type SiteConfig } from "@/data/site.config";

export function Testimonials() {
  const copy = siteConfig.copy.testimonials;
  // Anotasi eksplisit supaya field opsional seperti videoUrl tetap dikenali
  // walau tidak satu pun item demo mengisinya.
  const testimonials: SiteConfig["testimonials"] = siteConfig.testimonials;

  return (
    <section
      id="testimoni"
      aria-labelledby="testimoni-title"
      className="scroll-mt-24 py-16 md:py-24"
    >
      <div className="shell">
        <SectionHead
          id="testimoni-title"
          tag={copy.tag}
          title={copy.title}
          sub={copy.sub}
        />

        <ul className="mt-10 grid gap-9 md:grid-cols-2 md:gap-x-8 md:gap-y-10 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((item, index) => (
            <li
              key={item.name}
              className="border-t border-line pt-5"
            >
              <Reveal delay={Math.min(index * 0.08, 0.2)} y={14}>
                <p
                  data-numeric
                  className="label text-[0.625rem] text-muted-foreground"
                >
                  {String(index + 1).padStart(2, "0")}
                </p>

                <blockquote className="mt-4">
                  <p className="font-heading text-[1.125rem] font-normal leading-[1.45] tracking-[-0.01em] text-foreground md:text-[1.1875rem]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </blockquote>

                <div className="mt-5 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <span className="text-[0.875rem] font-medium">
                    {item.name}
                  </span>
                  <span className="text-[0.8125rem] text-muted-foreground">
                    {item.city}
                  </span>
                </div>

                <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.6875rem] leading-snug">
                  <div className="flex items-baseline gap-1.5">
                    <dt className="label text-[0.5625rem] text-muted-foreground">
                      {copy.durationLabel}
                    </dt>
                    <dd data-numeric className="text-foreground/85">
                      {item.duration}
                    </dd>
                  </div>
                  {item.result ? (
                    <div className="flex items-baseline gap-1.5">
                      <dt className="label text-[0.5625rem] text-muted-foreground">
                        {copy.resultLabel}
                      </dt>
                      <dd data-numeric className="text-foreground/85">
                        {item.result}
                      </dd>
                    </div>
                  ) : null}
                </dl>

                {/*
                  Slot video hanya muncul kalau klien sudah memberi rekaman.
                  Tanpa tautan, tidak ada thumbnail palsu yang ditampilkan.
                */}
                {item.videoUrl ? (
                  <a
                    href={item.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 text-[0.8125rem] font-medium text-foreground transition-colors duration-200 hover:bg-paper"
                  >
                    <Play aria-hidden className="size-3.5 text-paddy" />
                    {copy.videoLabel}
                  </a>
                ) : null}
              </Reveal>
            </li>
          ))}
        </ul>

        <p className="mt-12 max-w-[42rem] border-t border-line pt-4 text-[0.6875rem] leading-relaxed text-muted-foreground">
          {copy.disclaimer}
        </p>
      </div>
    </section>
  );
}
