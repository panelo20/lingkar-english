import { cn } from "@/lib/utils";

/**
 * Kepala section: label kecil, judul serif, sub satu-dua kalimat.
 * Dipakai semua section supaya garis rambut, ukuran judul, dan jarak
 * antarbagian tidak berbeda-beda.
 */
export function SectionHead({
  id,
  tag,
  title,
  sub,
  meta,
  tone = "light",
  className,
}: {
  id: string;
  tag: string;
  title: string;
  sub?: string;
  meta?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";

  return (
    <div
      className={cn(
        "border-t pt-5",
        dark ? "border-cream/20" : "border-line",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <p className={cn("label", dark ? "text-rice" : "text-paddy")}>{tag}</p>
        {meta ? (
          <p
            className={cn(
              "label text-[0.625rem]",
              dark ? "text-cream/75" : "text-muted-foreground",
            )}
          >
            {meta}
          </p>
        ) : null}
      </div>

      <h2
        id={id}
        className={cn(
          "mt-4 font-heading text-[clamp(1.9rem,5.2vw,3.25rem)] font-normal leading-[1.03] tracking-[-0.03em]",
          dark ? "text-cream" : "text-foreground",
        )}
      >
        {title}
      </h2>

      {sub ? (
        <p
          className={cn(
            "mt-4 max-w-[38rem] text-[0.9375rem] leading-relaxed",
            dark ? "text-cream/65" : "text-muted-foreground",
          )}
        >
          {sub}
        </p>
      ) : null}
    </div>
  );
}
