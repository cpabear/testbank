import { reviewResponseId, reviewSegments } from "./simulation/responses";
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

export interface SessionState {
  testletIndex: number;
  itemIndex: number;
  /** One entry per testlet, in order. */
  progress: TestletProgress[];
  /** Question ids whose correct answer is being shown. */
  revealed: Record<string, true>;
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
  | { type: "timeExpired" };

export function initialSession(exam: Exam): SessionState {
  return {
    testletIndex: 0,
    itemIndex: 0,
    progress: exam.testlets.map(() => ({ answers: {}, responses: {}, reminders: {} })),
    revealed: {},
    finished: false,
  };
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

/**
 * Whether a question counts as attempted: once any answer has been given to it.
 * A document to review counts, as in the exam, only when every passage in it
 * has a response.
 */
export function isAttempted(progress: TestletProgress, question: Question): boolean {
  if (question.kind !== "tbs") return question.id in progress.answers;
  const responses = progress.responses[question.id];
  if (!responses) return false;
  return question.body.every(
    (block) =>
      block.kind !== "review" ||
      reviewSegments(block).every((segment) => reviewResponseId(block, segment) in responses),
  );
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
        if (state.testletIndex >= exam.testlets.length - 1) return { ...state, finished: true };
        return { ...state, testletIndex: state.testletIndex + 1, itemIndex: 0 };
      case "timeExpired":
        return { ...state, finished: true };
    }
  };
}
