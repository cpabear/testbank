import { scoreSimulation } from "./simulation/responses";
import type { ResponseChanges, Responses } from "./simulation/types";
import type { Exam, Question } from "./types";

export interface TestletProgress {
  /** Multiple-choice question id to chosen choice id. */
  answers: Record<string, string>;
  /** Simulation id to the responses given in it. An entry is never empty. */
  responses: Record<string, Responses>;
  /** Question ids the candidate set a reminder on. */
  reminders: Record<string, true>;
}

/**
 * Between testlets, the break screen comes before the next testlet: first the
 * offer of a break, then the break itself if the candidate takes it.
 */
export type BreakStage = "offered" | "taking";

export interface SessionState {
  /** The testlet in progress; during a break, the one that follows it. */
  testletIndex: number;
  itemIndex: number;
  /** One entry per testlet, in order. */
  progress: TestletProgress[];
  /** Question ids whose correct answer is being shown. */
  revealed: Record<string, true>;
  /** Set from the submission of a testlet until the next one starts. */
  breakStage: BreakStage | null;
  /** Set once the last testlet is submitted or the clock runs out. */
  finished: boolean;
}

export type SessionAction =
  | { type: "answer"; questionId: string; choiceId: string }
  | { type: "respond"; questionId: string; changes: ResponseChanges }
  | { type: "toggleReminder"; questionId: string }
  | { type: "toggleReveal"; questionId: string }
  | { type: "goTo"; itemIndex: number }
  | { type: "submitTestlet" }
  | { type: "takeBreak" }
  | { type: "endBreak" }
  | { type: "timeExpired" }
  | { type: "restart" };

export function initialSession(exam: Exam): SessionState {
  return {
    testletIndex: 0,
    itemIndex: 0,
    progress: exam.testlets.map(() => ({ answers: {}, responses: {}, reminders: {} })),
    revealed: {},
    breakStage: null,
    finished: false,
  };
}

/**
 * Which break is on screen: the standard one, which stops the exam clock for up
 * to 15 minutes, or an optional one, during which the clock keeps running.
 */
export function breakKind(exam: Exam, state: SessionState): "standard" | "optional" | null {
  if (state.breakStage === null) return null;
  return state.testletIndex === exam.standardBreakAfter ? "standard" : "optional";
}

function toggle(set: Record<string, true>, id: string): Record<string, true> {
  const next = { ...set };
  if (next[id]) delete next[id];
  else next[id] = true;
  return next;
}

/** Applies changes to a simulation's responses; null removes a response. */
function applyChanges(responses: Responses | undefined, changes: ResponseChanges): Responses {
  const next = { ...responses };
  for (const [id, value] of Object.entries(changes)) {
    if (value === null) delete next[id];
    else next[id] = value;
  }
  return next;
}

/** Whether any answer has been given to a question. */
export function isAttempted(progress: TestletProgress, question: Question): boolean {
  return question.kind === "tbs"
    ? question.id in progress.responses
    : question.id in progress.answers;
}

export function sessionReducer(exam: Exam) {
  return (state: SessionState, action: SessionAction): SessionState => {
    const updateTestlet = (change: (p: TestletProgress) => TestletProgress) => ({
      ...state,
      progress: state.progress.map((p, i) => (i === state.testletIndex ? change(p) : p)),
    });

    switch (action.type) {
      case "answer":
        return updateTestlet((p) => ({
          ...p,
          answers: { ...p.answers, [action.questionId]: action.choiceId },
        }));
      case "respond":
        return updateTestlet((p) => {
          const next = applyChanges(p.responses[action.questionId], action.changes);
          const responses = { ...p.responses, [action.questionId]: next };
          // A simulation with every response cleared is unattempted again.
          if (Object.keys(next).length === 0) delete responses[action.questionId];
          return { ...p, responses };
        });
      case "toggleReminder":
        return updateTestlet((p) => ({
          ...p,
          reminders: toggle(p.reminders, action.questionId),
        }));
      case "toggleReveal":
        return { ...state, revealed: toggle(state.revealed, action.questionId) };
      case "goTo": {
        const last = exam.testlets[state.testletIndex].questions.length - 1;
        return { ...state, itemIndex: Math.min(Math.max(action.itemIndex, 0), last) };
      }
      case "submitTestlet":
        // A submitted testlet cannot be returned to, as in the exam.
        if (state.breakStage !== null || state.finished) return state;
        if (state.testletIndex >= exam.testlets.length - 1) return { ...state, finished: true };
        return {
          ...state,
          testletIndex: state.testletIndex + 1,
          itemIndex: 0,
          breakStage: "offered",
        };
      case "takeBreak":
        return state.breakStage === "offered" ? { ...state, breakStage: "taking" } : state;
      case "endBreak":
        return { ...state, breakStage: null };
      case "timeExpired":
        return { ...state, breakStage: null, finished: true };
      case "restart":
        return initialSession(exam);
    }
  };
}

export interface ExamScore {
  /** Multiple-choice questions answered correctly, and how many there are. */
  questions: { correct: number; total: number };
  /** Simulation responses that are correct, and how many are asked for. */
  responses: { correct: number; total: number };
}

export function scoreExam(exam: Exam, state: SessionState): ExamScore {
  const score: ExamScore = {
    questions: { correct: 0, total: 0 },
    responses: { correct: 0, total: 0 },
  };
  exam.testlets.forEach((testlet, i) => {
    const progress = state.progress[i];
    for (const question of testlet.questions) {
      if (question.kind === "tbs") {
        const result = scoreSimulation(question, progress.responses[question.id] ?? {});
        score.responses.correct += result.correct;
        score.responses.total += result.total;
      } else {
        score.questions.total += 1;
        if (progress.answers[question.id] === question.answer) score.questions.correct += 1;
      }
    }
  });
  return score;
}
