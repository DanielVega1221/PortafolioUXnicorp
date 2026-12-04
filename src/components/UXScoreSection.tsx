"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import {
  GOAL_OPTIONS_EN,
  GOAL_HELPER_EN,
  GOAL_LOOK_EN,
  GOAL_PROMPT_EN,
  QUESTIONS_EN,
} from "@/components/uxscore/questions-en";
import {
  GOAL_OPTIONS_ES,
  GOAL_HELPER_ES,
  GOAL_LOOK_ES,
  GOAL_PROMPT_ES,
  QUESTIONS_ES,
} from "@/components/uxscore/questions-es";
import { buildDiagnosis, type Diagnosis } from "@/components/uxscore/diagnosis";
import type { Answers, DimensionId, GoalId, Level } from "@/components/uxscore/types";
import { GA_EVENTS, trackConversion, trackEvent } from "@/lib/analytics";
import { scrollToContact, setContactPrefill } from "@/lib/contactPrefill";

const COPY = {
  es: {
    sectionLabel: "UX Score: diagnóstico de tu web",
    howTitle: "Cómo funciona",
    howIntro:
      "5 pasos, unos 90 segundos. En cada uno te hacemos una pregunta concreta y te decimos qué mirar en tu web.",
    howNote: "El diagnóstico sale de tus respuestas.",
    stepOf: (step: number, total: number) => `Paso ${step} de ${total}`,
    stepPhase: (step: number, total: number, phase: string) =>
      `Paso ${step} de ${total} · ${phase}`,
    restart: "Reiniciar",
    back: "Volver",
    next: "Continuar",
    seeResult: "Ver diagnóstico",
    pickHint: "Elegí una opción y tocá Continuar cuando quieras.",
    goalPhase: "Contexto",
    goalPhaseHint: "Para qué existe tu web",
    lookLabel: "Qué mirar:",
    resultEyebrow: "Tu diagnóstico",
    mapTitle: "Dónde estás parado",
    mapHint: "Cada punto sale de tu respuesta, no de una medición automática.",
    actionsTitle: "Qué haría primero",
    doneLabel: "Cómo se ve resuelto:",
    measureLabel: "Qué medir",
    calcNote:
      "El puntaje pesa claridad 30, confianza 25, acción 25 y celular 20. El contexto no suma ni resta.",
    scoreNote: "El número es un resumen: lo importante son las acciones que siguen.",
    cta: "Quiero una revisión completa",
    reviewAnswers: "Revisar respuestas",
    startOver: "Empezar de nuevo",
    scoreUnit: "de 100",
    emailAria: "Tu email",
  },
  en: {
    sectionLabel: "UX Score: website diagnosis",
    howTitle: "How it works",
    howIntro:
      "5 steps, about 90 seconds. Each one asks a concrete question and tells you what to look at on your site.",
    howNote: "The diagnosis comes from your answers.",
    stepOf: (step: number, total: number) => `Step ${step} of ${total}`,
    stepPhase: (step: number, total: number, phase: string) =>
      `Step ${step} of ${total} · ${phase}`,
    restart: "Restart",
    back: "Back",
    next: "Continue",
    seeResult: "See diagnosis",
    pickHint: "Pick an option and hit Continue when you're ready.",
    goalPhase: "Context",
    goalPhaseHint: "What your website is for",
    lookLabel: "What to look at:",
    resultEyebrow: "Your diagnosis",
    mapTitle: "Where you stand",
    mapHint: "Each point comes from your answer, not from an automated measurement.",
    actionsTitle: "What I'd do first",
    doneLabel: "What success looks like:",
    measureLabel: "What to measure",
    calcNote:
      "The score weighs clarity 30, trust 25, action 25 and mobile 20. Context doesn't add or subtract.",
    scoreNote: "The number is a summary: what matters is the actions that follow.",
    cta: "I want a full review",
    reviewAnswers: "Review answers",
    startOver: "Start over",
    scoreUnit: "out of 100",
    emailAria: "Your email",
  },
} as const;

type Phase = { key: string; phase: string; hint: string };

function verdictClass(level: Level) {
  if (level === "good") return "bg-emerald-100 text-emerald-700";
  if (level === "mid") return "bg-amber-100 text-amber-800";
  return "bg-rose-100 text-rose-700";
}

function barClass(level: Level) {
  if (level === "good") return "bg-emerald-500";
  if (level === "mid") return "bg-amber-500";
  return "bg-rose-500";
}

function ringBackground(score: number) {
  const safe = Math.max(0, Math.min(100, score));
  return `conic-gradient(#F37AA6 0 ${safe * 3.6}deg, rgba(17, 24, 39, 0.08) ${safe * 3.6}deg 360deg)`;
}

function CheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path
        d="M2.5 6.2l2.2 2.2 4.8-4.8"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PhaseMap({
  phases,
  step,
  className,
}: {
  phases: Phase[];
  step: number;
  className?: string;
}) {
  return (
    <ol className={className}>
      {phases.map((phase, index) => {
        const done = step > index;
        const current = step === index;

        return (
          <li
            key={phase.key}
            aria-current={current ? "step" : undefined}
            className={`flex items-start gap-3 rounded-2xl px-3 py-2.5 transition-colors ${
              current ? "bg-[#F37AA6]/10" : ""
            }`}
          >
            <span
              aria-hidden="true"
              className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full text-[0.68rem] font-bold ${
                done
                  ? "bg-emerald-500 text-white"
                  : current
                    ? "bg-[#F37AA6] text-gray-900"
                    : "border border-black/15 text-gray-400"
              }`}
            >
              {done ? <CheckIcon /> : index + 1}
            </span>
            <span className="min-w-0">
              <span
                className={`block text-sm font-semibold ${
                  current ? "text-gray-900" : done ? "text-gray-700" : "text-gray-500"
                }`}
              >
                {phase.phase}
              </span>
              <span className="mt-0.5 block text-xs leading-relaxed text-gray-500">
                {phase.hint}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export default function UXScoreSection({ locale = "es" }: { locale?: "es" | "en" }) {
  const isEN = locale === "en";
  const questions = isEN ? QUESTIONS_EN : QUESTIONS_ES;
  const goalOptions = isEN ? GOAL_OPTIONS_EN : GOAL_OPTIONS_ES;
  const goalPrompt = isEN ? GOAL_PROMPT_EN : GOAL_PROMPT_ES;
  const goalHelper = isEN ? GOAL_HELPER_EN : GOAL_HELPER_ES;
  const goalLook = isEN ? GOAL_LOOK_EN : GOAL_LOOK_ES;
  const t = COPY[locale];

  const totalSteps = questions.length + 1;

  const [goal, setGoal] = useState<GoalId | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(0);

  const startedRef = useRef(false);
  const completedRef = useRef(false);

  const result = useMemo(
    () => buildDiagnosis({ answers, goal, questions, locale }),
    [answers, goal, questions, locale],
  );

  const phases: Phase[] = useMemo(
    () => [
      { key: "goal", phase: t.goalPhase, hint: t.goalPhaseHint },
      ...questions.map((question) => ({
        key: question.id,
        phase: question.phase,
        hint: question.phaseHint,
      })),
    ],
    [questions, t.goalPhase, t.goalPhaseHint],
  );

  const isResultStep = step >= totalSteps;
  const currentQuestion = step > 0 && step <= questions.length ? questions[step - 1] : null;
  const currentValue = currentQuestion ? answers[currentQuestion.id] : goal ?? undefined;
  const canAdvance = isResultStep || Boolean(currentValue);
  const progressValue = isResultStep ? 100 : Math.round((step / totalSteps) * 100);
  const currentPhase = phases[step]?.phase ?? phases[0].phase;

  const goalLabel = goal ? goalOptions.find((option) => option.id === goal)?.label ?? "" : "";

  useEffect(() => {
    if (isResultStep && result && !completedRef.current) {
      completedRef.current = true;
      trackEvent(GA_EVENTS.uxScoreComplete, {
        locale,
        score: result.score,
        weakest: result.weakest,
      });
    }
  }, [isResultStep, result, locale]);

  const startOnce = () => {
    if (startedRef.current) return;
    startedRef.current = true;
    trackEvent(GA_EVENTS.uxScoreStart, { locale });
  };

  const selectGoal = (id: GoalId) => {
    startOnce();
    setGoal(id);
  };

  const selectAnswer = (questionId: DimensionId, optionId: string) => {
    startOnce();
    setAnswers((current) => ({ ...current, [questionId]: optionId }));
  };

  const handleNext = () => {
    if (!canAdvance) return;
    setStep((current) => Math.min(current + 1, totalSteps));
  };

  const handleBack = () => {
    setStep((current) => Math.max(0, current - 1));
  };

  const handleReset = () => {
    setGoal(null);
    setAnswers({});
    setStep(0);
    completedRef.current = false;
    startedRef.current = false;
  };

  const buildResultText = () => {
    if (!result) return "";

    const lines = [
      `${isEN ? "UX Score (indicative)" : "UX Score (orientativo)"}: ${result.score}/100 — ${result.status}`,
      ...(goalLabel ? [`${isEN ? "Goal" : "Objetivo"}: ${goalLabel}`] : []),
      "",
      `${isEN ? "Diagnosis" : "Diagnóstico"}: ${result.headline}`,
      result.reading,
      "",
      ...result.dimensions.map((dimension) => `• ${dimension.label}: ${dimension.verdict}`),
      "",
      `${isEN ? "What I'd do first" : "Qué haría primero"}:`,
      ...result.actions.map(
        (action, index) => `${index + 1}. ${action.title} — ${action.why} (${action.done})`,
      ),
      "",
      `${isEN ? "What to measure" : "Qué medir"}: ${result.measure}`,
    ];

    return lines.join("\n");
  };

  const handleFullAnalysis = (event: MouseEvent<HTMLAnchorElement>) => {
    if (!result) return;

    trackConversion(GA_EVENTS.uxScoreLead, { locale, score: result.score });

    setContactPrefill({
      tipo: "Auditoría UX / Revisión completa",
      mensaje: buildResultText(),
    });

    if (scrollToContact()) {
      event.preventDefault();
    }
  };

  const options = currentQuestion ? currentQuestion.options : goalOptions;
  const selectedOptionId = currentQuestion ? answers[currentQuestion.id] : goal ?? undefined;
  const optionName = currentQuestion ? currentQuestion.id : "goal";
  const lookText = currentQuestion ? currentQuestion.look : goalLook;

  return (
    <section id="ux-score" aria-label={t.sectionLabel} className="relative">
      <div className="mx-auto max-w-[1220px] px-6 py-12 md:px-8 md:py-16">
        <div className="grid gap-6 rounded-[32px] border border-black/8 bg-white p-5 shadow-[0_24px_70px_-40px_rgba(17,24,39,0.35)] md:p-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12">
        <aside className="hidden lg:block">
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[#974c67]">
            UX Score
          </p>
          <h2 className="mt-2 text-[1.6rem] font-extrabold leading-tight tracking-[-0.03em] text-gray-900">
            {t.howTitle}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">{t.howIntro}</p>

          <PhaseMap phases={phases} step={step} className="mt-6 space-y-1" />

          <p className="mt-6 border-t border-black/8 pt-4 text-xs leading-relaxed text-gray-500">
            {t.howNote}
          </p>
        </aside>

        <details className="group rounded-2xl border border-black/8 bg-[#faf7fc] px-4 py-3 lg:hidden">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
            <span className="flex flex-wrap items-baseline gap-x-2">
              <span>{t.howTitle}</span>
              {!isResultStep ? (
                <span className="text-xs font-normal text-gray-500">
                  · {t.stepOf(step + 1, totalSteps)}
                </span>
              ) : null}
            </span>
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden="true"
              className="shrink-0 text-gray-500 transition-transform group-open:rotate-180"
            >
              <path
                d="M3 5.5l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </summary>
          <p className="mt-2 text-xs leading-relaxed text-gray-500">{t.howIntro}</p>
          <PhaseMap phases={phases} step={step} className="mt-3 space-y-0.5" />
        </details>

        <div className="min-w-0">
            {!isResultStep ? (
              <>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-[#974c67]">
                    {t.stepPhase(step + 1, totalSteps, currentPhase)}
                  </p>
                  {step > 0 || goal ? (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="text-[0.72rem] font-semibold text-gray-500 underline-offset-4 transition-colors hover:text-gray-900 hover:underline"
                    >
                      {t.restart}
                    </button>
                  ) : null}
                </div>

                <div
                  className="mt-3 h-1.5 overflow-hidden rounded-full bg-black/6"
                  role="progressbar"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progressValue}
                  aria-valuetext={`${progressValue}%`}
                >
                  <div
                    className="h-full rounded-full bg-[linear-gradient(90deg,#F37AA6_0%,#E0A6D8_55%,#CADEF9_100%)] transition-all duration-300"
                    style={{ width: `${progressValue}%` }}
                  />
                </div>

                <fieldset className="mt-7 border-0">
                  <legend className="w-full min-w-0 max-w-full">
                    <h3 className="break-words text-[1.5rem] font-bold leading-tight tracking-[-0.03em] text-gray-900 md:text-[1.85rem]">
                      {currentQuestion ? currentQuestion.prompt : goalPrompt}
                    </h3>
                    <span className="mt-2 block max-w-2xl text-sm leading-relaxed text-gray-500">
                      {currentQuestion ? currentQuestion.helper : goalHelper}
                    </span>
                    <span className="mt-3 block max-w-2xl rounded-2xl border border-[#974c67]/15 bg-[#fdf6fa] px-4 py-3 text-sm leading-relaxed text-gray-700">
                      <span className="font-semibold text-gray-900">{t.lookLabel}</span> {lookText}
                    </span>
                  </legend>

                  <div className="mt-5 grid gap-2.5">
                    {options.map((option) => {
                      const isSelected = selectedOptionId === option.id;

                      return (
                        <label key={option.id} className="block cursor-pointer">
                          <input
                            type="radio"
                            name={optionName}
                            value={option.id}
                            checked={isSelected}
                            onChange={() => {
                              if (currentQuestion) {
                                selectAnswer(currentQuestion.id, option.id);
                              } else {
                                selectGoal(option.id as GoalId);
                              }
                            }}
                            className="peer sr-only"
                          />
                          <span className="flex items-start justify-between gap-4 rounded-[20px] border border-black/8 bg-white px-4 py-4 transition-colors hover:border-[#E0A6D8]/70 hover:bg-[#faf6fb] peer-checked:border-[#F37AA6]/50 peer-checked:bg-[#F37AA6]/10 peer-focus-visible:ring-2 peer-focus-visible:ring-[#F37AA6] peer-focus-visible:ring-offset-2">
                            <span className="min-w-0">
                              <span className="block text-[0.97rem] font-semibold leading-snug text-gray-900">
                                {option.label}
                              </span>
                              <span className="mt-1 block text-sm leading-relaxed text-gray-500">
                                {option.detail}
                              </span>
                            </span>
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-colors ${
                                isSelected ? "border-[#F37AA6] bg-[#F37AA6]" : "border-black/15"
                              }`}
                            >
                              {isSelected ? (
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                                  <path
                                    d="M2.5 6.2l2.2 2.2 4.8-4.8"
                                    stroke="#ffffff"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              ) : null}
                            </span>
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <p className="mt-3 text-xs leading-relaxed text-gray-500">{t.pickHint}</p>

                <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={step === 0}
                    className="rounded-full border border-black/10 px-5 py-3 text-sm font-semibold text-gray-700 transition-colors hover:border-black/20 hover:text-gray-900 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {t.back}
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={!canAdvance}
                    className="rounded-full bg-[#F37AA6] px-6 py-3 text-sm font-semibold text-gray-900 shadow-md transition-colors hover:bg-[#e0658f] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {step === totalSteps - 1 ? t.seeResult : t.next}
                  </button>
                </div>
              </>
            ) : result ? (
              <ResultView
                result={result}
                locale={locale}
                onFullAnalysis={handleFullAnalysis}
                onReviewAnswers={() => {
                  setStep(0);
                }}
                onReset={handleReset}
              />
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}

function ResultView({
  result,
  locale,
  onFullAnalysis,
  onReviewAnswers,
  onReset,
}: {
  result: Diagnosis;
  locale: "es" | "en";
  onFullAnalysis: (event: MouseEvent<HTMLAnchorElement>) => void;
  onReviewAnswers: () => void;
  onReset: () => void;
}) {
  const t = COPY[locale];

  return (
    <div>
      <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-[#974c67]">
        {t.resultEyebrow}
      </p>

      <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-start">
        <div
          className="grid h-[88px] w-[88px] shrink-0 place-items-center rounded-full"
          style={{ background: ringBackground(result.score) }}
        >
          <div className="grid h-[68px] w-[68px] place-items-center rounded-full bg-white text-center shadow-inner">
            <div>
              <div className="text-[1.45rem] font-extrabold leading-none text-gray-900">
                {result.score}
              </div>
              <div className="mt-1 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-gray-500">
                {t.scoreUnit}
              </div>
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <p className={`text-[0.72rem] font-semibold uppercase tracking-[0.18em] ${result.statusTone}`}>
            {result.status}
          </p>
          <h2 className="mt-2 text-[1.5rem] font-extrabold leading-tight tracking-[-0.03em] text-gray-900 md:text-[1.8rem]">
            {result.headline}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-600">{result.reading}</p>
          <p className="mt-3 text-xs leading-relaxed text-gray-500">{t.scoreNote}</p>
        </div>
      </div>

      <div className="mt-8 grid gap-8 min-[1180px]:grid-cols-2 min-[1180px]:gap-10">
        <div>
          <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-gray-500">
            {t.mapTitle}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-gray-500">{t.mapHint}</p>
          <div className="mt-3 grid gap-2.5">
            {result.dimensions.map((dimension) => (
              <div
                key={dimension.id}
                className="rounded-2xl border border-black/6 bg-white px-4 py-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-gray-900">{dimension.label}</p>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.08em] ${verdictClass(dimension.level)}`}
                  >
                    {dimension.verdict}
                  </span>
                </div>
                <div className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-black/6">
                  <div
                    className={`h-full rounded-full ${barClass(dimension.level)}`}
                    style={{ width: `${dimension.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs leading-relaxed text-gray-500">{t.calcNote}</p>

          <div className="mt-5 rounded-2xl border border-[#F37AA6]/20 bg-[#F37AA6]/6 px-4 py-3">
            <p className="text-sm leading-relaxed text-gray-700">
              <span className="font-semibold text-gray-900">{t.measureLabel}: </span>
              {result.measure}
            </p>
          </div>
        </div>

        <div>
          <h3 className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-gray-500">
            {t.actionsTitle}
          </h3>
          <ol className="mt-3 grid gap-2.5">
            {result.actions.map((action, index) => (
              <li
                key={action.title}
                className="rounded-2xl border border-black/6 bg-[linear-gradient(180deg,#ffffff,#faf7fc)] px-4 py-4"
              >
                <div className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#F37AA6]/15 text-sm font-bold text-[#974c67]">
                    {index + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="font-semibold leading-snug text-gray-900">{action.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-gray-600">{action.why}</p>
                    <p className="mt-2 text-sm leading-relaxed text-gray-500">
                      <span className="font-semibold text-gray-700">{t.doneLabel}</span>{" "}
                      {action.done}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-5 flex flex-wrap gap-3">
            <a
              href="#contacto"
              onClick={onFullAnalysis}
              className="rounded-full bg-[#F37AA6] px-5 py-3 text-sm font-semibold text-gray-900 shadow-md transition-colors hover:bg-[#e0658f]"
            >
              {t.cta}
            </a>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-4 border-t border-black/8 pt-5 text-sm">
        <button
          type="button"
          onClick={onReviewAnswers}
          className="font-semibold text-[#974c67] underline-offset-4 hover:underline"
        >
          {t.reviewAnswers}
        </button>
        <button
          type="button"
          onClick={onReset}
          className="text-gray-500 underline-offset-4 transition-colors hover:text-gray-900 hover:underline"
        >
          {t.startOver}
        </button>
      </div>
    </div>
  );
}
