import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site.config";
import { generalWaLink } from "@/lib/whatsapp";

/**
 * Ajakan penutup: satu blok gelap besar, satu tombol. Tidak ada form,
 * karena pendaftaran tetap lewat WhatsApp (PRD bagian 5).
 */
export function FinalCta() {
  const copy = siteConfig.copy.finalCta;

  return (
    <section aria-labelledby="cta-title" className="py-16 md:py-24">
      <div className="shell">
        <div className="grain relative overflow-hidden rounded-[1.75rem] bg-paddy-deep px-6 py-12 text-cream md:rounded-[2.25rem] md:px-12 md:py-16">
          <p className="label flex items-center gap-3 text-rice">
            <span aria-hidden className="h-px w-8 shrink-0 bg-rice/60" />
            {copy.eyebrow}
          </p>

          <h2
            id="cta-title"
            className="mt-5 max-w-[20ch] font-heading text-[clamp(2rem,6vw,3.5rem)] font-normal leading-[1.02] tracking-[-0.03em]"
          >
            {copy.title}
          </h2>

          <p className="mt-4 max-w-[34rem] text-[0.9375rem] leading-relaxed text-cream/70">
            {copy.sub}
          </p>

          <div className="mt-8">
            <a
              href={generalWaLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-13 items-center gap-2 rounded-full bg-rice px-6 text-sm font-medium text-ink transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-rice/90 active:translate-y-0"
            >
              <MessageCircle aria-hidden className="size-4" />
              {copy.cta}
            </a>
          </div>

          <p className="mt-4 text-[0.6875rem] leading-relaxed text-cream/65">
            {copy.note}
          </p>
        </div>
      </div>
    </section>
  );
}
