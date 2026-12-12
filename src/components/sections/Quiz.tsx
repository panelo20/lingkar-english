"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, MessageCircle, RotateCcw } from "lucide-react";
import { useQuizRecommendation } from "@/components/quiz/QuizProvider";
import { SectionHead } from "@/components/sections/SectionHead";
import { siteConfig } from "@/data/site.config";
import { formatRupiah } from "@/lib/format";
import {
  buildQuizReason,
  getAnswerLabels,
  getRecommendation,
  QUIZ_QUESTION_IDS,
  type QuizAnswers,
} from "@/lib/quiz";
import { cn } from "@/lib/utils";
import { quizWaLink } from "@/lib/whatsapp";

const quiz = siteConfig.quiz;
const questions = quiz.questions;
const total = questions.length;

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

/** Stabil di level modul supaya tidak jadi dependency baru tiap render. */
const noop = () => {};

export function Quiz() {
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [step, setStep] = useState<number | "result">(0);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasMoved = useRef(false);

  const quizContext = useQuizRecommendation();
  const setRecommendedId = quizContext?.setRecommendedId ?? noop;

  const recommendation = step === "result" ? getRecommendation(answers) : null;
  const bestProgram = recommendation
    ? siteConfig.programs.find((p) => p.id === recommendation.best.id)
    : undefined;
  const alternativeProgram = recommendation?.alternative
    ? siteConfig.programs.find((p) => p.id === recommendation.alternative?.id)
    : undefined;

  const bestId = recommendation?.best.id ?? null;
  const answerLabels = getAnswerLabels(answers);

  // Penanda "Cocok buat kamu" di section Program ikut hasil kuis.
  useEffect(() => {
    setRecommendedId(bestId);
  }, [bestId, setRecommendedId]);

  // Pindahkan fokus ke judul langkah baru supaya pembaca layar ikut pindah.
  useEffect(() => {
    if (!hasMoved.current) return;
    headingRef.current?.focus();
  }, [step]);

  function choose(questionId: string, optionId: string) {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  }

  function goNext() {
    hasMoved.current = true;
    if (step === "result") return;
    if (step < total - 1) {
      setStep(step + 1);
    } else {
      setStep("result");
    }
  }

  function goBack() {
    if (step === 0) return;
    hasMoved.current = true;
    if (step === "result") {
      setStep(total - 1);
    } else {
      setStep(step - 1);
    }
  }

  function restart() {
    hasMoved.current = true;
    setAnswers({});
    setStep(0);
  }

  const activeIndex = step === "result" ? total : step;
  const currentQuestion = step === "result" ? null : questions[step];
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;

  const progressText = quiz.progressLabel
    .replace("{current}", String(Math.min(activeIndex + 1, total)))
    .replace("{total}", String(total));

  const liveMessage =
    recommendation && bestProgram
      ? quiz.resultAnnounce.replace("{program}", bestProgram.name)
      : "";

  const slide = { opacity: 0, x: 16 };
  const slideIn = { opacity: 1, x: 0 };

  return (
    <section
      id="kuis"
      aria-labelledby="kuis-title"
      className="scroll-mt-24 py-16 md:py-24"
    >
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHead
              id="kuis-title"
              tag={quiz.tag}
              title={quiz.title}
              sub={quiz.sub}
              meta={`${String(total).padStart(2, "0")} pertanyaan`}
            />
          </div>

          <div className="grain relative overflow-hidden rounded-[1.5rem] border border-line bg-paper p-5 md:p-8">
            <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
              <p className="label text-[0.625rem] text-muted-foreground">
                {step === "result" ? quiz.resultStepLabel : progressText}
              </p>

              <ol aria-hidden className="flex items-center gap-1.5">
                {questions.map((question, index) => (
                  <li
                    key={question.id}
                    className={cn(
                      "h-1 w-5 rounded-full transition-colors duration-300 md:w-7",
                      index < activeIndex ? "bg-paddy" : "bg-line",
                    )}
                  />
                ))}
              </ol>
            </div>

            {/* Pengumuman hasil untuk pembaca layar. Selalu ada di DOM. */}
            <p role="status" aria-live="polite" className="sr-only">
              {liveMessage}
            </p>

            <AnimatePresence mode="wait" initial={false}>
              {step === "result" && recommendation && bestProgram ? (
                <motion.div
                  key="result"
                  initial={slide}
                  animate={slideIn}
                  exit={slide}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <p className="label mt-6 text-paddy">{quiz.result.kicker}</p>

                  <h3
                    ref={headingRef}
                    tabIndex={-1}
                    className="mt-3 font-heading text-[clamp(1.65rem,5vw,2.35rem)] font-normal leading-[1.06] tracking-[-0.03em] outline-none"
                  >
                    {bestProgram.name}
                  </h3>

                  <p className="mt-3 max-w-[36rem] text-[0.9375rem] leading-relaxed text-muted-foreground">
                    {buildQuizReason(bestProgram.id, answers)}
                  </p>

                  <p
                    data-numeric
                    className="mt-4 font-heading text-[1.5rem] leading-none tracking-[-0.02em]"
                  >
                    {formatRupiah(bestProgram.pricePerWeek)}
                    <span className="ml-1 font-sans text-[0.6875rem] tracking-normal text-muted-foreground">
                      {siteConfig.copy.programs.perWeek}
                    </span>
                  </p>

                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:items-center">
                    <a
                      href={quizWaLink({
                        purpose: answerLabels.purpose ?? "-",
                        level: answerLabels.level ?? "-",
                        duration: answerLabels.duration ?? "-",
                        programName: bestProgram.name,
                      })}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-paddy px-5 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-200 hover:-translate-y-0.5 hover:bg-paddy-deep active:translate-y-0"
                    >
                      <MessageCircle aria-hidden className="size-4" />
                      {quiz.result.cta}
                    </a>

                    <button
                      type="button"
                      onClick={restart}
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line px-5 text-sm font-medium text-foreground transition-colors duration-200 hover:bg-background"
                    >
                      <RotateCcw aria-hidden className="size-3.5" />
                      {quiz.result.restart}
                    </button>
                  </div>

                  <div className="mt-7 border-t border-line pt-4">
                    <p className="label text-[0.5625rem] text-muted-foreground">
                      {quiz.summaryLabel}
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                      {QUIZ_QUESTION_IDS.map((questionId) => {
                        const label = answerLabels[questionId];
                        if (!label) return null;
                        return (
                          <li
                            key={questionId}
                            className="text-[0.75rem] text-foreground/80"
                          >
                            {label}
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {alternativeProgram ? (
                    <p className="mt-4 text-[0.75rem] leading-relaxed text-muted-foreground">
                      {quiz.result.alternativeLabel}:{" "}
                      <span className="font-medium text-foreground">
                        {alternativeProgram.name}
                      </span>
                    </p>
                  ) : null}
                </motion.div>
              ) : currentQuestion ? (
                <motion.div
                  key={currentQuestion.id}
                  initial={slide}
                  animate={slideIn}
                  exit={slide}
                  transition={{ duration: 0.35, ease: EASE }}
                >
                  <h3
                    ref={headingRef}
                    id={`${currentQuestion.id}-prompt`}
                    tabIndex={-1}
                    className="mt-6 font-heading text-[clamp(1.35rem,4.2vw,1.75rem)] font-normal leading-[1.15] tracking-[-0.02em] outline-none"
                  >
                    {currentQuestion.prompt}
                  </h3>

                  <div
                    role="radiogroup"
                    aria-labelledby={`${currentQuestion.id}-prompt`}
                    className="mt-5 flex flex-col gap-2.5"
                  >
                    {currentQuestion.options.map((option) => {
                      const selected = currentAnswer === option.id;

                      return (
                        <label
                          key={option.id}
                          className={cn(
                            "flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3.5 transition-colors duration-200",
                            "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-paddy",
                            selected
                              ? "border-paddy/45 bg-accent/15"
                              : "border-line bg-background/50 hover:border-paddy/30 hover:bg-background",
                          )}
                        >
                          <input
                            type="radio"
                            name={currentQuestion.id}
                            value={option.id}
                            checked={selected}
                            onChange={() =>
                              choose(currentQuestion.id, option.id)
                            }
                            className="sr-only"
                          />

                          <span
                            aria-hidden
                            className={cn(
                              "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors duration-200",
                              selected
                                ? "border-paddy bg-paddy"
                                : "border-foreground/25",
                            )}
                          >
                            {selected ? (
                              <span className="size-2 rounded-full bg-primary-foreground" />
                            ) : null}
                          </span>

                          <span className="text-[0.9375rem] leading-snug">
                            {option.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                    <button
                      type="button"
                      onClick={goBack}
                      disabled={step === 0}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-[0.8125rem] font-medium text-foreground/70 transition-colors duration-200 hover:text-foreground disabled:pointer-events-none disabled:opacity-35"
                    >
                      <ArrowLeft aria-hidden className="size-4" />
                      {quiz.backLabel}
                    </button>

                    <div className="flex items-center gap-3">
                      {!currentAnswer ? (
                        <span className="text-[0.6875rem] text-muted-foreground">
                          {quiz.selectHint}
                        </span>
                      ) : null}

                      <button
                        type="button"
                        onClick={goNext}
                        disabled={!currentAnswer}
                        className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-paddy px-5 text-[0.8125rem] font-medium text-primary-foreground transition-[background-color,opacity] duration-200 hover:bg-paddy-deep disabled:cursor-not-allowed disabled:bg-foreground/15 disabled:text-foreground/45"
                      >
                        {step === total - 1
                          ? quiz.seeResultLabel
                          : quiz.nextLabel}
                        <ArrowRight
                          aria-hidden
                          className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                        />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
