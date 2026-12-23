import { describe, expect, it } from "vitest";

import { initialSession, isAttempted, sessionReducer } from "./session";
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
const atSimulation = () => reduce(start(), { type: "submitTestlet" });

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

  it("counts a document to review as attempted only when every passage has a response", () => {
    const passage = (id: string) => ({ id, original: id, alternatives: ["Other"], answer: 0, why: "" });
    const review: TbsQuestion = {
      ...simulation,
      body: [
        ...simulation.body,
        {
          kind: "review",
          id: "r",
          blocks: [
            { kind: "p", parts: ["Dear ", passage("a"), "."] },
            { kind: "ul", items: [[passage("b")], ["Yours"]] },
          ],
        },
      ],
    };
    const attempted = (responses: Record<string, string>) =>
      isAttempted({ answers: {}, responses: { s1: responses }, reminders: {} }, review);
    expect(isAttempted(start().progress[1], review)).toBe(false);
    expect(attempted({ "r.a": "0" })).toBe(false);
    expect(attempted({ "g.B1": "7", "r.a": "0" })).toBe(false);
    expect(attempted({ "r.a": "0", "r.b": "original" })).toBe(true);
  });

  it("does not change the state it is given", () => {
    const before = atSimulation();
    reduce(before, { type: "respond", questionId: "s1", changes: { "g.B1": "7" } });
    expect(before.progress[1].responses).toEqual({});
  });
});

describe("the end of the test", () => {
  it("comes when the last testlet is submitted", () => {
    const state = reduce(atSimulation(), { type: "submitTestlet" });
    expect(state.finished).toBe(true);
    expect(state.testletIndex).toBe(1);
  });

  it("comes when the clock runs out", () => {
    expect(reduce(start(), { type: "timeExpired" }).finished).toBe(true);
  });

  it("does not come before the last testlet is submitted", () => {
    expect(atSimulation().finished).toBe(false);
  });
});
