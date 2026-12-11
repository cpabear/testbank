/**
 * What a task-based simulation is made of. Like the multiple-choice types,
 * everything is structured data: nothing here reaches the page as raw HTML.
 */

/**
 * Text with light emphasis: `**bold**`, `*italic*` and `__underline__`.
 * A backslash keeps the next character literal. See richtext.ts.
 */
export type RichText = string;

export type Align = "left" | "center" | "right";

/** A block of prose, in the task itself or in an exhibit. */
export type DocBlock =
  | { kind: "p"; text: RichText; align?: Align }
  | { kind: "ul"; items: RichText[] }
  | { kind: "ol"; items: RichText[] }
  /** Label and value pairs set as a block: the head of an email or a memo. */
  | { kind: "fields"; rows: [label: string, value: RichText][] }
  | {
      kind: "table";
      /** Column widths in px. Columns without one share what is left. */
      widths?: (number | null)[];
      align?: Align[];
      head?: RichText[][];
      rows: RichText[][];
    };

/** A document the candidate can open beside the task. */
export interface Exhibit {
  id: string;
  title: string;
  blocks: DocBlock[];
}

/** How a typed number is rounded and shown once accepted. */
export interface NumberFormat {
  style: "currency" | "number";
  /** Digits after the decimal point. Zero unless stated. */
  decimals?: number;
}

export type GridCell =
  | { kind: "text"; text: RichText; align?: Align }
  /** A shaded column heading. */
  | { kind: "head"; text: RichText }
  | { kind: "options"; options: string[]; answer: number; why: RichText }
  | { kind: "number"; format?: NumberFormat; answer: number; why: RichText };

/**
 * A response table. Cells are addressed as in a spreadsheet, A1 being the
 * first cell of the first row, and a response is stored under that address.
 */
export interface GridBlock {
  kind: "grid";
  id: string;
  /** Column widths in px. */
  widths: number[];
  rows: GridCell[][];
}

/** A stretch of a document that the candidate may keep, replace or delete. */
export interface ReviewSegment {
  id: string;
  original: string;
  alternatives: string[];
  /** The index of the right alternative, or what to do with the original. */
  answer: number | "original" | "delete";
  why: RichText;
}

export type ReviewInline = RichText | ReviewSegment;

export type ReviewBlock =
  | { kind: "p"; parts: ReviewInline[] }
  | { kind: "ul"; items: ReviewInline[][] }
  | { kind: "fields"; rows: [label: string, value: RichText][] };

/** A document to revise, segment by segment. */
export interface ReviewDocument {
  kind: "review";
  id: string;
  blocks: ReviewBlock[];
}

export interface JournalLine {
  account: string;
  debit?: number;
  credit?: number;
}

/** A journal entry to prepare. */
export interface JournalBlock {
  kind: "journal";
  id: string;
  accounts: string[];
  /** How many blank lines the table offers. */
  lines: number;
  /** The entry, in any order, or "none" when no entry is required. */
  answer: JournalLine[] | "none";
  why: RichText[];
}

export type TbsBlock = DocBlock | GridBlock | ReviewDocument | JournalBlock;

export interface TbsQuestion {
  kind: "tbs";
  id: string;
  /**
   * What the task is about, in a few words, such as "Statement of cash
   * flows: operating activities". Not shown on the exam screen, which gives
   * a simulation no title; it names the task in lists and for Ask AI.
   */
  title?: string;
  /** Where the task sits in its section's blueprint, as for a multiple-choice question: "II-B". */
  blueprint?: string;
  /** Simulations test the higher skill levels: Application, Analysis or Evaluation. */
  skill?: "Application" | "Analysis" | "Evaluation";
  /** The page of the companion textbook that teaches the topic: a path on book.cpabear.com. */
  reference?: string;
  exhibits: Exhibit[];
  /** Guidance set in bold above the task, such as that it runs past the screen. */
  directions?: string;
  /** The task from top to bottom: prose, then the areas to respond in. */
  body: TbsBlock[];
}

/**
 * A candidate's work on one simulation: response id to value, both strings.
 * An option is stored as its index, a number as its rounded value, a review
 * segment as "original", "delete" or an index, a checked box as "1".
 */
export type Responses = Record<string, string>;

/** A change to some responses. Null clears one. */
export type ResponseChanges = Record<string, string | null>;
