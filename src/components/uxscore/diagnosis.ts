import { DIAGNOSIS_COPY, type ActionCopy } from "./diagnosis-copy";
import type { Answers, DimensionId, GoalId, Level, Question } from "./types";

/**
 * Fixed, explainable weights. Clarity and action move the needle the most, so
 * they carry more weight; mobile matters but is also the easiest to fix.
 */
export const DIMENSION_WEIGHTS: Record<DimensionId, number> = {
  clarity: 30,
  trust: 25,
  action: 25,
  mobile: 20,
};

export type DimensionResult = {
  id: DimensionId;
  label: string;
  score: number;
  level: Level;
  verdict: string;
};

export type DiagnosisAction = ActionCopy & {
  dimension?: DimensionId;
};

export type Diagnosis = {
  score: number;
  status: string;
  statusTone: string;
  headline: string;
  reading: string;
  dimensions: DimensionResult[];
  actions: DiagnosisAction[];
  measure: string;
  weakest: DimensionId;
};

function levelOf(score: number): Level {
  if (score >= 85) return "good";
  if (score >= 45) return "mid";
  return "bad";
}

/**
 * Deterministic diagnosis: no AI, no network calls. The same answers always
 * produce the same reading, which keeps the result explainable and testable.
 */
export function buildDiagnosis(input: {
  answers: Answers;
  goal: GoalId | null;
  questions: Question[];
  locale: "es" | "en";
}): Diagnosis | null {
  const { answers, goal, questions, locale } = input;
  if (!goal) return null;

  const copy = DIAGNOSIS_COPY[locale];
  const dimensions: DimensionResult[] = [];

  for (const question of questions) {
    const option = question.options.find((item) => item.id === answers[question.id]);
    if (!option) return null;

    const level = levelOf(option.score);
    dimensions.push({
      id: question.id,
      label: question.label,
      score: option.score,
      level,
      verdict: copy.verdicts[level],
    });
  }

  const score = Math.round(
    dimensions.reduce((sum, item) => sum + item.score * DIMENSION_WEIGHTS[item.id], 0) / 100,
  );

  const status =
    goal === "unclear"
      ? copy.status.unclear
      : score >= 85
        ? copy.status.solid
        : score >= 65
          ? copy.status.good
          : score >= 40
            ? copy.status.friction
            : copy.status.critical;

  const statusTone =
    goal === "unclear"
      ? "text-[#974c67]"
      : score >= 85
        ? "text-emerald-700"
        : score >= 65
          ? "text-emerald-600"
          : score >= 40
            ? "text-amber-700"
            : "text-rose-700";

  // Weakest first; ties go to the dimension that carries more weight.
  const sorted = [...dimensions].sort(
    (left, right) =>
      left.score - right.score || DIMENSION_WEIGHTS[right.id] - DIMENSION_WEIGHTS[left.id],
  );

  const weakest = sorted[0];
  const failing = sorted.find((item) => item.level !== "good");

  const headline =
    goal === "unclear"
      ? copy.goalHeadline
      : failing
        ? copy.dimensions[failing.id].headline[failing.level === "bad" ? "bad" : "mid"]
        : copy.allGood.headline;

  const reading =
    goal === "unclear"
      ? copy.goalReading
      : failing
        ? copy.dimensions[failing.id].reading[failing.level === "bad" ? "bad" : "mid"]
        : copy.allGood.reading;

  const actions: DiagnosisAction[] = [];

  // Without a defined goal, defining it comes before any visual fix.
  if (goal === "unclear") {
    actions.push({ ...copy.goalAction });
  }

  for (const item of sorted) {
    if (actions.length >= 3) break;
    if (item.level === "good") continue;
    const action = copy.dimensions[item.id].actions[item.level === "bad" ? "bad" : "mid"];
    actions.push({ ...action, dimension: item.id });
  }

  for (const action of copy.growth) {
    if (actions.length >= 3) break;
    actions.push({ ...action });
  }

  return {
    score,
    status,
    statusTone,
    headline,
    reading,
    dimensions,
    actions: actions.slice(0, 3),
    measure: copy.measure[goal],
    weakest: weakest.id,
  };
}
