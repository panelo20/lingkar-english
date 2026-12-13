import Image from "next/image";
import { ArrowDown, ArrowRight, Check, Star } from "lucide-react";
import { siteConfig } from "@/data/site.config";
import { enrollWaLink } from "@/lib/whatsapp";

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

/**
 * Hero berbentuk satu kartu: judul di tengah, bukti sosial di bawah tombol,
 * lalu foto siswa yang menyentuh tepi bawah kartu.
 *
 * Semua isi teks berasal dari site.config.ts. Foto di public/images hanya
 * dipakai di sini; kalau diganti untuk klien lain, cukup timpa berkasnya
 * dengan rasio mendatar yang sama.
 */
export function Hero() {
  return (
    <section
      id="atas"
      aria-labelledby="hero-title"
      className="relative pb-12 pt-4 md:pt-6 lg:pb-16"
    >
      {/* Cahaya hangat di belakang kartu, bukan gambar, jadi tidak menambah unduhan. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem] bg-[radial-gradient(60%_60%_at_50%_0%,color-mix(in_srgb,var(--accent)_22%,transparent),transparent_72%)]"
      />

      <div className="shell">
        <div className="grain relative isolate mx-auto max-w-[60rem] overflow-hidden rounded-[1.75rem] border border-line bg-paper md:rounded-[2rem]">
          <div className="relative z-10 px-5 pb-2 pt-8 text-center md:px-10 md:pt-12">
            <p
              className="rise label inline-flex items-center gap-2 rounded-full border border-line bg-background/70 px-4 py-2 text-[0.625rem] text-paddy"
              style={{ "--delay": "0.04s" } as React.CSSProperties}
            >
              <Star
                aria-hidden
                className="size-3.5 fill-accent text-accent"
                strokeWidth={0}
              />
              {hero.eyebrow}
            </p>

            <h1
              id="hero-title"
              className="mx-auto mt-6 max-w-[46rem] font-heading text-[clamp(2rem,5.4vw,3.6rem)] font-normal leading-[1.04] tracking-[-0.035em]"
            >
              {titleLines.map((line, index) => (
                <span
                  key={line}
                  className="line-mask"
                  style={
                    {
                      "--delay": `${0.08 + index * 0.07}s`,
                    } as React.CSSProperties
                  }
                >
                  <span>{withAccent(line)}</span>
                </span>
              ))}
            </h1>

            <p
              className="rise mx-auto mt-5 max-w-[35rem] text-[0.975rem] leading-relaxed text-muted-foreground md:text-[1.0625rem]"
              style={{ "--delay": "0.26s" } as React.CSSProperties}
            >
              {hero.sub}
            </p>

            <div
              className="rise mx-auto mt-7 flex max-w-[30rem] flex-col gap-3 sm:max-w-none sm:flex-row sm:items-center sm:justify-center"
              style={{ "--delay": "0.32s" } as React.CSSProperties}
            >
              <a
                href={enrollWaLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[linear-gradient(135deg,var(--primary),var(--primary-deep))] px-7 text-sm font-medium text-primary-foreground shadow-[0_10px_24px_-12px_color-mix(in_srgb,var(--primary-deep)_70%,transparent)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_30px_-12px_color-mix(in_srgb,var(--primary-deep)_65%,transparent)] active:translate-y-0"
              >
                {hero.primaryCta}
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
              <a
                href="#kuis"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-paddy/35 bg-paper px-7 text-sm font-medium text-paddy transition-colors duration-200 hover:border-paddy/60 hover:bg-accent/12"
              >
                <ArrowDown className="size-4" aria-hidden />
                {hero.secondaryCta}
              </a>
            </div>

            <div
              className="rise mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-[0.8125rem] text-muted-foreground"
              style={{ "--delay": "0.38s" } as React.CSSProperties}
            >
              <span className="flex -space-x-2" aria-hidden>
                {hero.rating.avatars.map((initials) => (
                  <span
                    key={initials}
                    className="inline-flex size-7 items-center justify-center rounded-full border-2 border-paper bg-paddy text-[0.5625rem] font-semibold tracking-[0.06em] text-primary-foreground"
                  >
                    {initials}
                  </span>
                ))}
              </span>
              <span className="flex items-center gap-1" aria-hidden>
                {Array.from({ length: 5 }, (_, index) => (
                  <Star
                    key={index}
                    className="size-3.5 fill-accent text-accent"
                    strokeWidth={0}
                  />
                ))}
              </span>
              <span>
                <span data-numeric className="font-semibold text-foreground">
                  {hero.rating.score}
                </span>{" "}
                {hero.rating.count}
              </span>
            </div>

            <ul
              className="rise mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pb-1 text-[0.8125rem] text-foreground/80"
              style={{ "--delay": "0.44s" } as React.CSSProperties}
            >
              {hero.benefits.map((benefit) => (
                <li key={benefit} className="flex items-center gap-1.5">
                  <Check className="size-4 text-paddy" aria-hidden />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative mt-7 md:mt-9">
            {/*
              Foto menyentuh tepi kartu. `mix-blend-multiply` memetakan putih
              pada foto ke warna kertas, jadi sambungan atasnya tidak terlihat
              sebagai pita yang lebih terang; mask di atasnya menutup sisa
              tepi tajam tanpa memotong balon percakapan.
            */}
            <Image
              src="/images/hero-siswa.jpg"
              alt={hero.heroImageAlt}
              width={1324}
              height={732}
              priority
              sizes="(min-width: 62rem) 60rem, 100vw"
              className="h-auto w-full mix-blend-multiply [mask-image:linear-gradient(to_bottom,transparent_0,black_2.5rem)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
