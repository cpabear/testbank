import { describe, expect, it } from "vitest";

import { breakKind, initialSession, isAttempted, scoreExam, sessionReducer } from "./session";
import type { TbsQuestion } from "./simulation/types";
import type { Exam, McqQuestion } from "./types";

const question: McqQuestion = {
  kind: "mcq",
  id: "q1",
  stem: [{ kind: "p", text: "Which?" }],
  choices: [
    { id: "A", text: "This" },
    { id: "B", text: "That" },
  ],
  answer: "B",
  explanation: "",
};

const simulation: TbsQuestion = {
  kind: "tbs",
  id: "s1",
  exhibits: [],
  body: [
    { kind: "p", text: "Complete the table." },
    {
      kind: "grid",
      id: "g",
      widths: [200, 100, 100],
      rows: [
        [
          { kind: "text", text: "Total" },
          { kind: "number", answer: 1250, why: "" },
          { kind: "options", options: ["Yes", "No"], answer: 1, why: "" },
        ],
      ],
    },
  ],
};

const exam: Exam = {
  id: "e",
  title: "Test",
  durationSeconds: 60,
  testlets: [
    { id: "t1", questions: [question] },
    { id: "t2", questions: [simulation] },
  ],
};

const reduce = sessionReducer(exam);
const start = () => initialSession(exam);
/** The session with the first testlet submitted, so that the simulation is current. */
const atSimulation = () => reduce(reduce(start(), { type: "submitTestlet" }), { type: "endBreak" });

describe("breaks between testlets", () => {
  const threeTestlets: Exam = {
    ...exam,
    standardBreakAfter: 2,
    testlets: [
      { id: "t1", questions: [question] },
      { id: "t2", questions: [question] },
      { id: "t3", questions: [question] },
    ],
  };
  const reduce3 = sessionReducer(threeTestlets);

  it("offers a break after every testlet but the last", () => {
    let state = reduce3(initialSession(threeTestlets), { type: "submitTestlet" });
    expect(state).toMatchObject({ testletIndex: 1, itemIndex: 0, breakStage: "offered" });
    expect(breakKind(threeTestlets, state)).toBe("optional");

    state = reduce3(state, { type: "takeBreak" });
    expect(state.breakStage).toBe("taking");
    state = reduce3(state, { type: "endBreak" });
    expect(state.breakStage).toBeNull();
    expect(breakKind(threeTestlets, state)).toBeNull();

    state = reduce3(state, { type: "submitTestlet" });
    expect(breakKind(threeTestlets, state)).toBe("standard");
    state = reduce3(reduce3(state, { type: "endBreak" }), { type: "submitTestlet" });
    expect(state).toMatchObject({ finished: true, breakStage: null });
  });

  it("cannot submit the next testlet from its break screen", () => {
    const onBreak = reduce3(initialSession(threeTestlets), { type: "submitTestlet" });
    expect(reduce3(onBreak, { type: "submitTestlet" })).toBe(onBreak);
  });

  it("ends a break when time runs out", () => {
    const onBreak = reduce3(initialSession(threeTestlets), { type: "submitTestlet" });
    expect(reduce3(onBreak, { type: "timeExpired" })).toMatchObject({
      finished: true,
      breakStage: null,
    });
  });
});

describe("simulation responses in a session", () => {
  it("starts with nothing attempted", () => {
    const state = start();
    expect(isAttempted(state.progress[0], question)).toBe(false);
    expect(isAttempted(state.progress[1], simulation)).toBe(false);
  });

  it("records responses under their simulation, in the current testlet", () => {
    const state = reduce(atSimulation(), {
      type: "respond",
      questionId: "s1",
      changes: { "g.B1": "1250", "g.C1": "0" },
    });
    expect(state.progress[1].responses).toEqual({ s1: { "g.B1": "1250", "g.C1": "0" } });
    expect(state.progress[0].responses).toEqual({});
    expect(isAttempted(state.progress[1], simulation)).toBe(true);
  });

  it("changes and clears single responses", () => {
    let state = reduce(atSimulation(), {
      type: "respond",
      questionId: "s1",
      changes: { "g.B1": "1250", "g.C1": "0" },
    });
    state = reduce(state, {
      type: "respond",
      questionId: "s1",
      changes: { "g.B1": null, "g.C1": "1" },
    });
    expect(state.progress[1].responses).toEqual({ s1: { "g.C1": "1" } });
  });

  it("is unattempted again once its last response is cleared", () => {
    let state = reduce(atSimulation(), {
      type: "respond",
      questionId: "s1",
      changes: { "g.B1": "7" },
    });
    state = reduce(state, { type: "respond", questionId: "s1", changes: { "g.B1": null } });
    expect(state.progress[1].responses).toEqual({});
    expect(isAttempted(state.progress[1], simulation)).toBe(false);
  });

  it("does not change the state it is given", () => {
    const before = atSimulation();
    reduce(before, { type: "respond", questionId: "s1", changes: { "g.B1": "7" } });
    expect(before.progress[1].responses).toEqual({});
  });

  it("scores questions and simulation responses apart", () => {
    let state = reduce(start(), { type: "answer", questionId: "q1", choiceId: "B" });
    state = reduce(reduce(state, { type: "submitTestlet" }), { type: "endBreak" });
    state = reduce(state, {
      type: "respond",
      questionId: "s1",
      changes: { "g.B1": "1250", "g.C1": "0" },
    });
    expect(scoreExam(exam, state)).toEqual({
      questions: { correct: 1, total: 1 },
      responses: { correct: 1, total: 2 },
    });
  });

  it("scores an untouched simulation as nothing right", () => {
    expect(scoreExam(exam, start())).toEqual({
      questions: { correct: 0, total: 1 },
      responses: { correct: 0, total: 2 },
    });
  });
});
