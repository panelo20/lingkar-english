import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { siteConfig } from "@/data/site.config";

/**
 * Gambar Open Graph dibuat dari config, jadi ganti nama/deskripsi/warna
 * di site.config.ts dan gambar ini ikut berubah tanpa menyentuh kode.
 *
 * Font dibaca dari file lokal (bukan fetch saat build) supaya build tetap
 * deterministik walau tanpa jaringan.
 */
export const alt = siteConfig.seo.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadFont(file: string) {
  return readFile(join(process.cwd(), "src", "app", "_og", file));
}

export default async function OpengraphImage() {
  const [fraunces, jakarta] = await Promise.all([
    loadFont("fraunces-400.woff"),
    loadFont("jakarta-400.woff"),
  ]);

  const { theme, brand, seo, programs, copy } = siteConfig;
  const headline = copy.hero.title.replace(/\n/g, " ");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: theme.background,
          padding: "64px 72px",
          fontFamily: "Jakarta",
          color: theme.ink,
        }}
      >
        {/* Lengkung sawah di kanan, digambar dengan lingkaran berlapis. */}
        <div
          style={{
            position: "absolute",
            right: -170,
            top: -190,
            width: 620,
            height: 620,
            borderRadius: 620,
            background: theme.primary,
            opacity: 0.1,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 40,
            bottom: -150,
            width: 420,
            height: 420,
            borderRadius: 420,
            background: theme.accent,
            opacity: 0.18,
            display: "flex",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 46,
              height: 3,
              background: theme.primary,
              opacity: 0.6,
            }}
          />
          <div
            style={{
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: theme.primary,
            }}
          >
            {seo.ogKicker}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontFamily: "Fraunces",
              fontSize: 74,
              lineHeight: 1.04,
              letterSpacing: -2,
              maxWidth: 880,
            }}
          >
            {headline}
          </div>

          <div
            style={{
              marginTop: 24,
              fontSize: 23,
              lineHeight: 1.4,
              color: theme.primary,
              maxWidth: 880,
            }}
          >
            {programs.map((program) => program.name).join(" · ")}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: `2px solid ${theme.primary}`,
            paddingTop: 24,
            opacity: 0.95,
          }}
        >
          <div
            style={{
              fontFamily: "Fraunces",
              fontSize: 34,
              letterSpacing: -0.5,
            }}
          >
            {brand.name}
          </div>
          <div style={{ fontSize: 22, color: theme.primary, textAlign: "right" }}>
            {brand.tagline}
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Fraunces", data: fraunces, style: "normal", weight: 400 },
        { name: "Jakarta", data: jakarta, style: "normal", weight: 400 },
      ],
    },
  );
}
