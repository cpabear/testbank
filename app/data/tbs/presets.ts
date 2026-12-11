/**
 * The suggested questions Ask AI offers on a task-based simulation, as the
 * book offers three on each of its multiple-choice questions (the book's
 * src/components/AskAI/presets.ts). Each has an answer written ahead of time
 * for every simulation in the bank: ask-ai-answers/<section>/<id>.json, with
 * ids such as TBS-FAR-00012.tbs-walkthrough.v1. None depends on the
 * candidate's responses, so one answer serves everyone. Give a preset a new
 * id if it starts asking for something else.
 */
export interface TbsPreset {
  id: string;
  /** What the button says. */
  label: string;
  /** What the model is asked, for an answer written live. */
  prompt: string;
}

export const TBS_PRESETS: TbsPreset[] = [
  {
    id: "tbs-walkthrough",
    label: "Walk me through the solution step by step",
    prompt:
      "Walk me through this simulation step by step, the way I should work it on the exam: where to find each fact, the rule that applies, and every computation, for each response in order.",
  },
  {
    id: "tbs-concepts",
    label: "Explain the underlying concepts",
    prompt:
      "Explain the concepts this simulation tests: the ideas in plain English, the rules, and how each applies to this task.",
  },
  {
    id: "tbs-key-facts",
    label: "Which facts in the exhibits matter most?",
    prompt:
      "Which facts in the task and its exhibits decide the answers, and which are there only to distract? Say where each fact is and what it changes.",
  },
];
