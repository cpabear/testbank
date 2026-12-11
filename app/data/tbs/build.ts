import type {
  Align,
  DocBlock,
  Exhibit,
  GridBlock,
  GridCell,
  JournalBlock,
  JournalLine,
  NumberFormat,
  ReviewBlock,
  ReviewDocument,
  ReviewInline,
  ReviewSegment,
  RichText,
} from "~/exam/simulation/types";

/**
 * Shorthands for writing task-based simulations compactly. Every simulation
 * file in app/data/tbs/<section>/ builds its tasks from these, so that the
 * structure stays the same across the bank. See docs/writing-simulations.md.
 */

/** Amounts show as plain numbers, as on the exam: the column heading carries the "($)". */
export const AMOUNT: NumberFormat = { style: "number" };
/** Amounts with cents, or rates, to the given number of decimals. */
export const decimals = (places: number): NumberFormat => ({ style: "number", decimals: places });

export const SCROLL = "Scroll down to complete all parts of this task.";

/** The usual line under a table of option lists. */
export const ANY_TIMES = "An option may be selected once, more than once, or not at all.";

/* ---- Prose, in the task or an exhibit ------------------------------------ */

export const p = (text: RichText, align?: Align): DocBlock =>
  align ? { kind: "p", text, align } : { kind: "p", text };

export const ul = (...items: RichText[]): DocBlock => ({ kind: "ul", items });

export const ol = (...items: RichText[]): DocBlock => ({ kind: "ol", items });

/** Label and value pairs: the head of an email or a memo. */
export const fields = (...rows: [label: string, value: RichText][]): DocBlock => ({
  kind: "fields",
  rows,
});

/**
 * A table in an exhibit. `head` is one row of column headings; widths and
 * align are per column.
 */
export function table(
  head: RichText[] | null,
  rows: RichText[][],
  options: { widths?: (number | null)[]; align?: Align[] } = {},
): DocBlock {
  return {
    kind: "table",
    ...(options.widths ? { widths: options.widths } : {}),
    ...(options.align ? { align: options.align } : {}),
    ...(head ? { head: [head] } : {}),
    rows,
  };
}

export const exhibit = (id: string, title: string, ...blocks: DocBlock[]): Exhibit => ({
  id,
  title,
  blocks,
});

/* ---- Response tables ----------------------------------------------------- */

/** A shaded column heading. */
export const head = (text: RichText): GridCell => ({ kind: "head", text });

/** A cell of text that asks for nothing. */
export const cell = (text: RichText, align?: Align): GridCell =>
  align ? { kind: "text", text, align } : { kind: "text", text };

/** A numeric entry, keyed to `answer`. Plain whole numbers unless `format` says otherwise. */
export const num = (answer: number, why: RichText, format: NumberFormat = AMOUNT): GridCell => ({
  kind: "number",
  format,
  answer,
  why,
});

/** An option list, keyed by the text of the right option. */
export function pick(options: string[], answer: string, why: RichText): GridCell {
  const index = options.indexOf(answer);
  if (index === -1) throw new Error(`"${answer}" is not one of the options: ${options.join(" | ")}`);
  return { kind: "options", options, answer: index, why };
}

/** A maker of option cells that share one list, such as a list of assertions. */
export const picker =
  (options: string[]) =>
  (answer: string, why: RichText): GridCell =>
    pick(options, answer, why);

/** A response table. Every row needs as many cells as `widths` has columns. */
export const grid = (id: string, widths: number[], rows: GridCell[][]): GridBlock => ({
  kind: "grid",
  id,
  widths,
  rows,
});

/* ---- Document review ----------------------------------------------------- */

/**
 * A passage the candidate may keep, replace or delete. `answer` is the text
 * of the right alternative, "original" to keep the passage, or "delete".
 */
export function segment(
  id: string,
  original: string,
  alternatives: string[],
  answer: string | "original" | "delete",
  why: RichText,
): ReviewSegment {
  let key: ReviewSegment["answer"];
  if (answer === "original" || answer === "delete") key = answer;
  else {
    key = alternatives.indexOf(answer);
    if (key === -1) throw new Error(`Segment ${id}: "${answer}" is not one of its alternatives`);
  }
  return { id, original, alternatives, answer: key, why };
}

export const rp = (...parts: ReviewInline[]): ReviewBlock => ({ kind: "p", parts });

export const rul = (...items: ReviewInline[][]): ReviewBlock => ({ kind: "ul", items });

export const rfields = (...rows: [label: string, value: RichText][]): ReviewBlock => ({
  kind: "fields",
  rows,
});

export const review = (id: string, ...blocks: ReviewBlock[]): ReviewDocument => ({
  kind: "review",
  id,
  blocks,
});

/* ---- Journal entries ----------------------------------------------------- */

export const dr = (account: string, amount: number): JournalLine => ({ account, debit: amount });
export const cr = (account: string, amount: number): JournalLine => ({ account, credit: amount });

/**
 * A journal entry to prepare, from the accounts on `accounts`, in `lines`
 * blank lines. `answer` is the entry or "none" when no entry is required.
 */
export const journal = (
  id: string,
  accounts: string[],
  answer: JournalLine[] | "none",
  why: RichText[],
  lines = 6,
): JournalBlock => ({ kind: "journal", id, accounts, lines, answer, why });
