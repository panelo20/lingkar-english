"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site.config";
import { generalWaLink } from "@/lib/whatsapp";

/**
 * Tombol WA melayang (PRD bagian 6): hanya untuk layar kecil, karena di
 * desktop tombol yang sama sudah ada di navbar. Muncul setelah pengguna
 * melewati hero, supaya tidak menutupi dua tombol utama di awal halaman.
 */
export function WhatsAppFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("atas");

    const update = () => {
      const threshold = hero ? hero.offsetHeight * 0.55 : 420;
      setVisible(window.scrollY > threshold);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 14 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-30 lg:hidden"
        >
          <a
            href={generalWaLink()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={siteConfig.copy.nav.cta}
            className="flex size-14 items-center justify-center rounded-full bg-paddy text-primary-foreground shadow-[0_10px_30px_-8px_rgba(0,0,0,0.45)] transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-paddy-deep active:translate-y-0"
          >
            <MessageCircle aria-hidden className="size-6" strokeWidth={1.8} />
          </a>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
