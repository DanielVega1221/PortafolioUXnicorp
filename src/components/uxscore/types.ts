/** The four things the UX Score actually evaluates. */
export type DimensionId = "clarity" | "trust" | "action" | "mobile";

/** What the visitor wants their website to achieve. Context, not a quality score. */
export type GoalId = "contact" | "sell" | "brand" | "unclear";

export type Level = "good" | "mid" | "bad";

export type QuestionOption = {
  id: string;
  /** Short, bold headline of the option. */
  label: string;
  /** One or two sentences that explain what this option means in practice. */
  detail: string;
  /** 0–100 contribution of this answer. Keep the three values far apart. */
  score: number;
};

export type Question = {
  id: DimensionId;
  /** Plain-language name used in the result map. */
  label: string;
  /** Short phase name shown in the step map (e.g. "Claridad"). */
  phase: string;
  /** One line that explains what this phase looks at. */
  phaseHint: string;
  prompt: string;
  helper: string;
  /** Concrete instruction of what to look at on the visitor's own site. */
  look: string;
  options: QuestionOption[];
};

export type GoalOption = {
  id: GoalId;
  /** Short, bold headline of the option. */
  label: string;
  /** One or two sentences that explain what this goal means in practice. */
  detail: string;
};

export type Answers = Partial<Record<DimensionId, string>>;
