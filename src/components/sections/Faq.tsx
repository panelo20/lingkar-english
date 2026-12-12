import { MessageCircle } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/sections/SectionHead";
import { siteConfig } from "@/data/site.config";
import { generalWaLink } from "@/lib/whatsapp";

/**
 * FAQ memakai accordion Base UI: satu panel terbuka sekaligus, tombolnya
 * <button> asli sehingga bisa dioperasikan keyboard dan dibaca pembaca layar.
 */
export function Faq() {
  const copy = siteConfig.copy.faq;

  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="py-16 md:py-24"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead
              id="faq-title"
              tag={copy.tag}
              title={copy.title}
              sub={copy.sub}
              meta={`${String(siteConfig.faqs.length).padStart(2, "0")} pertanyaan`}
            />

            <a
              href={generalWaLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border border-line bg-paper/60 px-5 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-paper"
            >
              <MessageCircle aria-hidden className="size-4 text-paddy" />
              {copy.askCta}
            </a>
          </div>

          <Reveal y={14}>
            <Accordion className="border-t border-line">
              {siteConfig.faqs.map((item, index) => (
                <AccordionItem
                  key={item.q}
                  value={String(index)}
                  className="border-b border-line"
                >
                  <AccordionTrigger className="min-h-14 items-center gap-4 py-4 text-left font-sans text-[0.9375rem] font-normal leading-snug hover:no-underline">
                    <span
                      data-numeric
                      className="label mt-0.5 text-[0.5625rem] text-muted-foreground"
                    >
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 pr-2">{item.q}</span>
                  </AccordionTrigger>

                  <AccordionContent className="pb-5 pl-8 text-[0.875rem] leading-relaxed text-muted-foreground">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
