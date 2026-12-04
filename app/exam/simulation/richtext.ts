import type { RichText } from "./types";

export interface Run {
  text: string;
  bold?: true;
  italic?: true;
  underline?: true;
}

/**
 * Splits marked-up text into runs. `**` toggles bold, `__` underline and a
 * single `*` italic; a backslash makes the next character literal, so an
 * asterisk in a formula can be written `\*`.
 */
export function parseRichText(source: RichText): Run[] {
  const runs: Run[] = [];
  let bold = false;
  let italic = false;
  let underline = false;
  let text = "";

  const flush = () => {
    if (!text) return;
    const run: Run = { text };
    if (bold) run.bold = true;
    if (italic) run.italic = true;
    if (underline) run.underline = true;
    runs.push(run);
    text = "";
  };

  for (let i = 0; i < source.length; i++) {
    const char = source[i];
    const next = source[i + 1];
    if (char === "\\" && next !== undefined) {
      text += next;
      i++;
    } else if (char === "*" && next === "*") {
      flush();
      bold = !bold;
      i++;
    } else if (char === "_" && next === "_") {
      flush();
      underline = !underline;
      i++;
    } else if (char === "*") {
      flush();
      italic = !italic;
    } else {
      text += char;
    }
  }
  flush();
  return runs;
}

/** The text alone, for labels and summaries. */
export function plainText(source: RichText): string {
  return parseRichText(source)
    .map((run) => run.text)
    .join("");
}
