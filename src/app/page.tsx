import { siteConfig } from "@/data/site.config";
import { formatRupiah } from "@/lib/format";
import { generalWaLink } from "@/lib/whatsapp";

/**
 * Halaman sementara Fase 0.
 * Fungsinya membuktikan tiga hal: config terbaca, tema & font jalan,
 * dan tautan WhatsApp terbentuk benar. Diganti Hero di Fase 1.
 */
export default function Home() {
  const prices = siteConfig.programs.map((p) => p.pricePerWeek);
  const cheapest = Math.min(...prices);
  const priciest = Math.max(...prices);

  return (
    <main className="relative min-h-dvh overflow-hidden">
      <div className="shell flex min-h-dvh flex-col justify-between gap-16 py-10 md:py-14">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-5">
          <span className="label text-muted-foreground">Fase 0 · Fondasi</span>
          <span className="label text-muted-foreground">
            {siteConfig.brand.name}
          </span>
        </header>

        <section className="max-w-3xl">
          <p className="label mb-6 flex items-center gap-3 text-paddy">
            <span aria-hidden className="h-px w-8 shrink-0 bg-paddy" />
            {siteConfig.brand.tagline}
          </p>

          <h1 className="font-heading text-[clamp(2.4rem,9vw,6.5rem)] leading-[0.92] font-normal tracking-[-0.035em]">
            {siteConfig.brand.name}
          </h1>

          <p className="mt-6 max-w-[34rem] text-base leading-relaxed text-muted-foreground md:text-lg">
            {siteConfig.copy.hero.sub}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={generalWaLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-paddy px-6 py-3 text-sm font-medium text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
            >
              {siteConfig.copy.hero.secondaryCta}
            </a>
            <span className="text-xs leading-relaxed text-muted-foreground">
              Tautan WA dibentuk oleh buildWaLink() dari nomor di config.
            </span>
          </div>
        </section>

        <section aria-labelledby="cek-config" className="max-w-3xl">
          <h2 id="cek-config" className="label mb-4 text-muted-foreground">
            Terbaca dari site.config.ts
          </h2>

          <dl className="border-t border-line">
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line py-3">
              <dt className="text-sm text-muted-foreground">Program</dt>
              <dd data-numeric className="font-heading text-lg">
                {siteConfig.programs.length}
              </dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line py-3">
              <dt className="text-sm text-muted-foreground">Rentang harga</dt>
              <dd data-numeric className="font-heading text-lg">
                {formatRupiah(cheapest)}–{formatRupiah(priciest)}
                <span className="ml-1 font-sans text-xs text-muted-foreground">
                  /minggu
                </span>
              </dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line py-3">
              <dt className="text-sm text-muted-foreground">Isi halaman</dt>
              <dd className="text-sm">
                {siteConfig.faqs.length} FAQ · {siteConfig.dayInLife.length}{" "}
                momen · {siteConfig.testimonials.length} testimoni
              </dd>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-line py-3">
              <dt className="text-sm text-muted-foreground">Nomor WA</dt>
              <dd className="font-mono text-sm break-all">
                {siteConfig.brand.whatsapp}
              </dd>
            </div>
          </dl>

          <p className="mt-6 max-w-[36rem] text-xs leading-relaxed text-muted-foreground">
            {siteConfig.copy.footer.note} Hero, navbar, dan ilustrasi masuk di
            Fase 1.
          </p>
        </section>
      </div>
    </main>
  );
}
