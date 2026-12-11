# Saved answers for Ask AI

This folder holds Ask AI's answers, written in advance, to the suggested questions about each task-based simulation in the bank (`app/data/tbs/`). They follow the format of the textbook's saved answers (the book's `ask-ai-answers/README.md`), so that Ask AI can play them back in the practice section the way it does beside the book's multiple-choice questions: with no call to the Claude API, and the same answer for every candidate.

Each simulation has three suggested questions (`app/data/tbs/presets.ts`):

| Preset | Label | What the answer does |
| --- | --- | --- |
| `tbs-walkthrough` | Walk me through the solution step by step | Works every response in order: where each fact is, the rule, and every computation |
| `tbs-concepts` | Explain the underlying concepts | Explains the ideas and rules the task tests, and how each applies here |
| `tbs-key-facts` | Which facts in the exhibits matter most? | Names the facts that decide the answers, where each is, what it changes, and which facts are there only to distract |

None depends on the candidate's responses, so each has one answer per simulation. There is one file per simulation, in its section's folder: `far/TBS-FAR-00012.json`.

```json
{
  "question": "TBS-FAR-00012",
  "hash": "the simulation's hash when its answers were written (app/data/tbs/check.ts)",
  "answers": [
    {
      "id": "TBS-FAR-00012.tbs-walkthrough.v1",
      "preset": "tbs-walkthrough",
      "text": "The answer, in Markdown.",
      "followups": ["Three follow-up questions to suggest next."],
      "model": "who wrote it: a model ID, or claude-code",
      "written": "2026-12-11"
    }
  ],
  "versions": { "TBS-FAR-00012.tbs-walkthrough": 1 }
}
```

- **IDs.** Each answer's ID names its simulation, its suggested question, and a version. An ID is never reused: an answer written again gets the next version, which `versions` keeps.
- **When a simulation changes.** `hash` records the version of the simulation the answers were written for. `app/data/tbs/answers.test.ts` fails when it no longer matches, so a changed task's answers are read again, and corrected where needed, before `npm run check-tbs-answers -- <file>` records the new hash.
- **Text.** Markdown: paragraphs, `**bold**`, lists, and tables. Amounts as `$48,000`, with no math markup. The same characters are avoided as in the simulations (`docs/writing-simulations.md`).

The answers were written in Claude Code sessions (`"model": "claude-code"`).
