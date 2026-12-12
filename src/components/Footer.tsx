import { ArrowUpRight, MessageCircle } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { siteConfig } from "@/data/site.config";
import { generalWaLink } from "@/lib/whatsapp";

/**
 * Footer: identitas, alamat, dan tiga kanal kontak. Tautan sosial hanya
 * muncul kalau diisi di config, jadi tidak ada tautan kosong.
 */
export function Footer() {
  const copy = siteConfig.copy.footer;
  const { brand } = siteConfig;

  const contacts = [
    {
      label: copy.whatsappLabel,
      href: generalWaLink(),
      icon: <MessageCircle aria-hidden className="size-3.5" />,
    },
    brand.instagram
      ? {
          label: copy.instagramLabel,
          href: brand.instagram,
          icon: <ArrowUpRight aria-hidden className="size-3.5" />,
        }
      : null,
    brand.tiktok
      ? {
          label: copy.tiktokLabel,
          href: brand.tiktok,
          icon: <ArrowUpRight aria-hidden className="size-3.5" />,
        }
      : null,
  ].filter((item) => item !== null);

  return (
    <footer className="border-t border-line">
      {/* Ruang bawah ekstra di mobile: tombol WA melayang tidak boleh menutupi
          baris hak cipta saat pengguna sudah di ujung halaman. */}
      <div className="shell pb-28 pt-12 md:pb-28 md:pt-14 lg:pb-14">
        <div className="flex flex-col gap-9 md:flex-row md:items-start md:justify-between md:gap-12">
          <div className="max-w-[24rem]">
            <a
              href="#atas"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-sm text-foreground"
            >
              <BrandMark className="size-9 shrink-0 text-paddy" />
              <span className="flex flex-col leading-none">
                <span className="font-heading text-[1.0625rem] tracking-[-0.02em]">
                  {brand.name}
                </span>
                <span className="label mt-1 text-[0.625rem] text-muted-foreground">
                  Pare, Kediri
                </span>
              </span>
            </a>

            <p className="mt-4 text-[0.875rem] leading-relaxed text-muted-foreground">
              {brand.tagline}
            </p>

            <p className="mt-3 text-[0.8125rem] leading-relaxed text-foreground/75">
              {brand.address}
            </p>
          </div>

          <nav aria-label={copy.contactLabel}>
            <p className="label text-[0.625rem] text-muted-foreground">
              {copy.contactLabel}
            </p>

            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 md:flex-col md:gap-y-2.5">
              {contacts.map((contact) => (
                <li key={contact.label}>
                  <a
                    href={contact.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-1.5 text-[0.875rem] font-medium text-foreground underline decoration-line decoration-1 underline-offset-4 transition-colors duration-200 hover:text-paddy hover:decoration-paddy/50"
                  >
                    <span className="text-paddy">{contact.icon}</span>
                    {contact.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-5 text-[0.6875rem] leading-relaxed text-muted-foreground sm:flex-row sm:items-baseline sm:justify-between">
          <p className="max-w-[38rem]">{copy.note}</p>
          <p>
            &copy; {new Date().getFullYear()} {copy.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
