import type { Exam } from "./types";

export interface TestletProgress {
  /** Question id to chosen choice id. */
  answers: Record<string, string>;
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
  | { type: "toggleReminder"; questionId: string }
  | { type: "toggleReveal"; questionId: string }
  | { type: "goTo"; itemIndex: number }
  | { type: "submitTestlet" }
  | { type: "timeExpired" }
  | { type: "restart" };

export function initialSession(exam: Exam): SessionState {
  return {
    testletIndex: 0,
    itemIndex: 0,
    progress: exam.testlets.map(() => ({ answers: {}, reminders: {} })),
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
      case "restart":
        return initialSession(exam);
    }
  };
}

export function scoreExam(exam: Exam, state: SessionState) {
  let correct = 0;
  let total = 0;
  exam.testlets.forEach((testlet, i) => {
    for (const question of testlet.questions) {
      total += 1;
      if (state.progress[i].answers[question.id] === question.answer) correct += 1;
    }
  });
  return { correct, total };
}
