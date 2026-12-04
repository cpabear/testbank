import { Fragment, type ReactNode } from "react";

import { parseRichText } from "./richtext";
import type { RichText } from "./types";

/** Marked-up text as elements. */
export function Rich({ text }: { text: RichText }) {
  return (
    <>
      {parseRichText(text).map((run, i) => {
        let node: ReactNode = run.text;
        if (run.underline) node = <u>{node}</u>;
        if (run.italic) node = <em>{node}</em>;
        if (run.bold) node = <strong>{node}</strong>;
        return <Fragment key={i}>{node}</Fragment>;
      })}
    </>
  );
}
