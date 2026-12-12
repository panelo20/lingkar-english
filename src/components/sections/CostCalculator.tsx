"use client";

import { useId, useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { Reveal } from "@/components/motion/Reveal";
import { SectionHead } from "@/components/sections/SectionHead";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { siteConfig } from "@/data/site.config";
import {
  calculateCost,
  defaultCostInput,
  KOS_OPTIONS,
  KOS_PRICES,
  MEAL_OPTIONS,
  MEAL_PRICES,
  WEEKS_OPTIONS,
  type CostInput,
} from "@/lib/calculator";
import { formatRupiah } from "@/lib/format";
import { cn } from "@/lib/utils";
import { calculatorWaLink } from "@/lib/whatsapp";

const copy = siteConfig.copy.calculator;

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface Choice {
  value: string;
  label: string;
  hint?: string;
}

/**
 * Satu grup pilihan berbentuk chip. Memakai radio asli yang disembunyikan
 * secara visual, jadi panah keyboard dan pembaca layar bekerja tanpa JS tambahan.
 */
function ChoiceGroup({
  legend,
  name,
  options,
  value,
  onChange,
  columns,
}: {
  legend: string;
  name: string;
  options: Choice[];
  value: string;
  onChange: (value: string) => void;
  columns: string;
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="label text-[0.625rem] text-muted-foreground">
        {legend}
      </legend>

      <div className={cn("mt-2 grid gap-2", columns)}>
        {options.map((option) => {
          const selected = option.value === value;

          return (
            <label
              key={option.value}
              className={cn(
                "flex min-h-12 cursor-pointer flex-col justify-center rounded-xl border px-2.5 py-2 text-center transition-colors duration-200",
                "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-paddy",
                selected
                  ? "border-paddy/45 bg-accent/15"
                  : "border-line bg-background/50 hover:border-paddy/30 hover:bg-background",
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={selected}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />

              <span className="text-[0.75rem] leading-snug sm:text-[0.8125rem]">
                {option.label}
              </span>

              {option.hint ? (
                <span
                  data-numeric
                  className="mt-0.5 hidden text-[0.625rem] leading-none text-muted-foreground sm:block"
                >
                  {option.hint}
                </span>
              ) : null}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

export function CostCalculator() {
  const [input, setInput] = useState<CostInput>(defaultCostInput);
  const programFieldId = useId();

  const cost = calculateCost(input);
  const program = siteConfig.programs.find((item) => item.id === input.programId);

  function update(patch: Partial<CostInput>) {
    setInput((prev) => ({ ...prev, ...patch }));
  }

  const programItems = Object.fromEntries(
    siteConfig.programs.map((item) => [item.id, item.name]),
  );

  const weekChoices: Choice[] = WEEKS_OPTIONS.map((weeks) => ({
    value: String(weeks),
    label: `${weeks} ${copy.durationUnit}`,
  }));

  const kosChoices: Choice[] = KOS_OPTIONS.map((key) => ({
    value: key,
    label: key,
    hint: `${formatRupiah(KOS_PRICES[key])}${copy.kosUnit}`,
  }));

  const mealChoices: Choice[] = MEAL_OPTIONS.map((key) => ({
    value: key,
    label: key,
    hint: `${formatRupiah(MEAL_PRICES[key])}${copy.mealUnit}`,
  }));

  return (
    <section
      id="biaya"
      aria-labelledby="biaya-title"
      className="scroll-mt-24 py-16 md:py-24"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead
              id="biaya-title"
              tag={copy.tag}
              title={copy.title}
              sub={copy.sub}
            />
          </div>

          <Reveal y={16}>
            <div className="grain relative overflow-hidden rounded-[1.5rem] border border-line bg-paper p-5 md:p-8">
              <div className="flex flex-col gap-5">
                <div>
                  <label
                    htmlFor={programFieldId}
                    className="label text-[0.625rem] text-muted-foreground"
                  >
                    {copy.programLabel}
                  </label>

                  <Select
                    items={programItems}
                    value={input.programId}
                    onValueChange={(value) => {
                      if (value !== null) update({ programId: value });
                    }}
                  >
                    <SelectTrigger
                      id={programFieldId}
                      className="mt-2 h-12! w-full rounded-xl border-line bg-background/50 px-4 text-[0.875rem]"
                    >
                      <SelectValue />
                    </SelectTrigger>

                    <SelectContent>
                      {siteConfig.programs.map((item) => (
                        <SelectItem
                          key={item.id}
                          value={item.id}
                          className="min-h-10 py-2"
                        >
                          {item.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <ChoiceGroup
                  legend={copy.durationLabel}
                  name="durasi"
                  options={weekChoices}
                  value={String(input.weeks)}
                  onChange={(value) => update({ weeks: Number(value) })}
                  columns="grid-cols-2 sm:grid-cols-4"
                />

                <ChoiceGroup
                  legend={copy.kosLabel}
                  name="kos"
                  options={kosChoices}
                  value={input.kos}
                  onChange={(kos) => update({ kos })}
                  columns="grid-cols-3"
                />

                <ChoiceGroup
                  legend={copy.mealLabel}
                  name="makan"
                  options={mealChoices}
                  value={input.meal}
                  onChange={(meal) => update({ meal })}
                  columns="grid-cols-3"
                />
              </div>

              {cost && program ? (
                <div className="mt-6 rounded-[1.25rem] bg-paddy-deep p-5 text-cream md:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <p className="label text-[0.625rem] text-cream/70">
                      {copy.totalLabel}
                    </p>
                    <p className="text-[0.625rem] text-cream/60">
                      {program.name}
                    </p>
                  </div>

                  <p className="mt-2 font-heading text-[clamp(2rem,7vw,2.75rem)] leading-none tracking-[-0.03em]">
                    {/* Key berubah = angka baru; transform dimatikan otomatis
                        oleh MotionConfig saat pengguna minta kurangi gerak. */}
                    <motion.span
                      key={cost.total}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, ease: EASE }}
                      data-numeric
                      className="inline-block"
                    >
                      {formatRupiah(cost.total)}
                    </motion.span>
                  </p>

                  <p role="status" aria-live="polite" className="sr-only">
                    {copy.totalLabel}: {formatRupiah(cost.total)}
                  </p>

                  <dl className="mt-5 space-y-2 border-t border-cream/15 pt-4 text-[0.8125rem]">
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-cream/70">{copy.breakdownProgram}</dt>
                      <dd data-numeric>{formatRupiah(cost.program)}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-cream/70">
                        {copy.breakdownKos}{" "}
                        <span className="text-cream/65">({input.kos})</span>
                      </dt>
                      <dd data-numeric>{formatRupiah(cost.kos)}</dd>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <dt className="text-cream/70">
                        {copy.breakdownMeal}{" "}
                        <span className="text-cream/65">({input.meal})</span>
                      </dt>
                      <dd data-numeric>{formatRupiah(cost.meal)}</dd>
                    </div>
                  </dl>

                  <p className="mt-4 text-[0.6875rem] leading-relaxed text-cream/60">
                    {copy.note}
                  </p>

                  <a
                    href={calculatorWaLink({
                      programName: program.name,
                      weeks: input.weeks,
                      total: cost.total,
                      kos: input.kos,
                      meal: input.meal,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-rice px-5 text-sm font-medium text-ink transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-rice/90 active:translate-y-0"
                  >
                    <MessageCircle aria-hidden className="size-4" />
                    {copy.cta}
                  </a>
                </div>
              ) : null}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
