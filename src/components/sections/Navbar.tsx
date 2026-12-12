"use client";

import { useEffect, useState } from "react";
import { Menu, MessageCircle, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/data/site.config";
import { cn } from "@/lib/utils";
import { generalWaLink } from "@/lib/whatsapp";

const nav = siteConfig.copy.nav;

const links = [
  { href: "#program", label: nav.program },
  { href: "#biaya", label: nav.biaya },
  { href: "#lokasi", label: nav.lokasi },
  { href: "#faq", label: nav.faq },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40">
      <div
        className={cn(
          "border-b backdrop-blur-md transition-colors duration-300",
          scrolled
            ? "border-line bg-background/95"
            : "border-transparent bg-background/75",
        )}
      >
        <div className="shell flex h-16 items-center justify-between gap-4 md:h-20">
          <a
            href="#atas"
            className="flex min-h-11 items-center gap-2.5 rounded-sm py-1 text-foreground"
          >
            <BrandMark className="size-8 shrink-0 text-paddy" />
            <span className="flex flex-col leading-none">
              <span className="font-heading text-[1.0625rem] tracking-[-0.02em]">
                {siteConfig.brand.name}
              </span>
              <span className="label mt-1 text-[0.625rem] text-muted-foreground">
                Pare, Kediri
              </span>
            </span>
          </a>

          <nav aria-label="Bagian halaman" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group relative block rounded-full px-3.5 py-2 text-[0.8125rem] text-foreground/75 transition-colors duration-200 hover:text-foreground"
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className="absolute inset-x-3.5 bottom-1 h-px origin-left scale-x-0 bg-foreground/40 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={generalWaLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-10 items-center gap-2 rounded-full bg-paddy px-5 text-[0.8125rem] font-medium text-primary-foreground transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-paddy-deep active:translate-y-0 lg:inline-flex"
            >
              <MessageCircle className="size-4" aria-hidden />
              {nav.cta}
            </a>

            <a
              href={generalWaLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={nav.cta}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-paper/70 text-paddy transition-colors duration-200 hover:bg-paper lg:hidden"
            >
              <MessageCircle className="size-[1.15rem]" aria-hidden />
            </a>

            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger
                aria-label={nav.menu}
                className="inline-flex size-11 items-center justify-center rounded-full border border-line bg-paper/70 text-foreground transition-colors duration-200 hover:bg-paper lg:hidden"
              >
                <Menu className="size-[1.15rem]" aria-hidden />
              </SheetTrigger>

              <SheetContent
                side="right"
                showCloseButton={false}
                className="w-full max-w-[21rem] gap-0 border-l border-line bg-background p-0"
              >
                <div className="flex h-16 items-center justify-between border-b border-line px-5">
                  <span className="flex items-center gap-2">
                    <BrandMark className="size-7 text-paddy" />
                    <span className="font-heading text-base">
                      {siteConfig.brand.name}
                    </span>
                  </span>
                  <SheetClose className="inline-flex size-11 items-center justify-center rounded-full border border-line text-foreground transition-colors hover:bg-secondary">
                    <X className="size-[1.15rem]" aria-hidden />
                    <span className="sr-only">{nav.closeLabel}</span>
                  </SheetClose>
                </div>

                <div className="flex flex-1 flex-col px-5 pb-6 pt-6">
                  <SheetTitle className="label text-muted-foreground">
                    {nav.sheetTitle}
                  </SheetTitle>

                  <nav aria-label="Bagian halaman" className="mt-3">
                    <ul>
                      {links.map((link, index) => (
                        <li key={link.href}>
                          <a
                            href={link.href}
                            onClick={() => setOpen(false)}
                            className="flex items-baseline gap-3 border-b border-line py-4 font-heading text-2xl tracking-[-0.02em] transition-colors hover:text-paddy"
                          >
                            <span
                              data-numeric
                              className="font-sans text-[0.625rem] tracking-[0.18em] text-muted-foreground"
                            >
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            {link.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>

                  <div className="mt-auto pt-8">
                    <a
                      href={generalWaLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-paddy px-6 text-sm font-medium text-primary-foreground"
                    >
                      <MessageCircle className="size-4" aria-hidden />
                      {nav.cta}
                    </a>
                    <SheetDescription className="mt-3 text-center text-[0.6875rem] text-muted-foreground">
                      {nav.sheetNote}
                    </SheetDescription>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
