import { ArrowUpRight, Check, MapPin } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/sections/SectionHead";
import { siteConfig } from "@/data/site.config";

/**
 * Lokasi dan persiapan: alamat dengan tautan peta, rute dari tiga kota,
 * dan daftar bawaan. Semua isi berasal dari config.
 */
export function Location() {
  const copy = siteConfig.copy.location;
  const { brand, howToGetThere, checklist } = siteConfig;

  return (
    <section
      id="lokasi"
      aria-labelledby="lokasi-title"
      className="py-16 md:py-24"
    >
      <div className="shell">
        <SectionHead
          id="lokasi-title"
          tag={copy.tag}
          title={copy.title}
          sub={copy.sub}
          meta={`${String(howToGetThere.length).padStart(2, "0")} rute`}
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-14">
          <div>
            <Reveal y={14}>
              <div className="grain relative overflow-hidden rounded-[1.5rem] border border-line bg-paper p-5 md:p-6">
                <p className="label text-[0.625rem] text-muted-foreground">
                  {copy.addressLabel}
                </p>

                <p className="mt-3 flex gap-2.5 text-[0.9375rem] leading-relaxed">
                  <MapPin
                    aria-hidden
                    className="mt-0.5 size-4 shrink-0 text-paddy"
                    strokeWidth={1.8}
                  />
                  <span>{brand.address}</span>
                </p>

                <a
                  href={brand.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-4 text-[0.8125rem] font-medium text-foreground transition-colors duration-200 hover:bg-background"
                >
                  {copy.mapsCta}
                  <ArrowUpRight aria-hidden className="size-3.5 text-paddy" />
                </a>

                <p className="mt-4 border-t border-line pt-3 text-[0.6875rem] leading-relaxed text-muted-foreground">
                  {copy.mapNote}
                </p>
              </div>
            </Reveal>

            <div className="mt-9">
              <h3 className="label text-[0.625rem] text-muted-foreground">
                {copy.checklistTitle}
              </h3>

              <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {checklist.map((item, index) => (
                  <li key={item}>
                    <Reveal delay={Math.min(index * 0.03, 0.18)} y={8}>
                      <span className="flex items-start gap-2.5 text-[0.875rem] leading-snug text-foreground/85">
                        <Check
                          aria-hidden
                          className="mt-0.5 size-3.5 shrink-0 text-paddy"
                          strokeWidth={2.2}
                        />
                        {item}
                      </span>
                    </Reveal>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="label text-[0.625rem] text-muted-foreground">
              {copy.routesTitle}
            </h3>

            <ol className="mt-4">
              {howToGetThere.map((route, index) => (
                <li
                  key={route.from}
                  className="border-t border-line py-6 first:border-t-0 first:pt-1"
                >
                  <div className="flex items-baseline gap-3">
                    <span
                      data-numeric
                      className="label text-[0.5625rem] text-muted-foreground"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h4 className="font-heading text-[1.375rem] font-normal leading-tight tracking-[-0.02em] md:text-[1.5rem]">
                      {copy.fromPrefix} {route.from}
                    </h4>
                  </div>

                  <ol className="mt-3 space-y-2 pl-8">
                    {route.steps.map((step, stepIndex) => (
                      <li
                        key={step}
                        className="flex gap-2.5 text-[0.875rem] leading-relaxed text-muted-foreground"
                      >
                        <span
                          data-numeric
                          aria-hidden
                          className="mt-[0.1em] w-3 shrink-0 text-[0.6875rem] text-paddy"
                        >
                          {stepIndex + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
