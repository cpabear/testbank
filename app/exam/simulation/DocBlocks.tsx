import { Rich } from "./RichText";
import type { DocBlock, RichText } from "./types";

/** The head of an email or a memo: a column of labels and what they say. */
export function Fields({ rows }: { rows: [label: string, value: RichText][] }) {
  return (
    <table className="exam-doc__fields">
      <tbody>
        {rows.map(([label, value]) => (
          <tr key={label}>
            <th scope="row">{label}</th>
            <td>
              <Rich text={value} />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function Block({ block }: { block: DocBlock }) {
  switch (block.kind) {
    case "p":
      return (
        <p className={block.align ? `exam-doc--${block.align}` : undefined}>
          <Rich text={block.text} />
        </p>
      );
    case "ul":
    case "ol": {
      const List = block.kind;
      return (
        <List>
          {block.items.map((item, i) => (
            <li key={i}>
              <Rich text={item} />
            </li>
          ))}
        </List>
      );
    }
    case "fields":
      return <Fields rows={block.rows} />;
    case "table": {
      const align = (column: number) => block.align?.[column] ?? "left";
      return (
        <table className="exam-doc__table">
          {block.widths && (
            <colgroup>
              {block.widths.map((width, i) => (
                <col key={i} style={width ? { width } : undefined} />
              ))}
            </colgroup>
          )}
          {block.head && (
            <thead>
              {block.head.map((cells, r) => (
                <tr key={r}>
                  {cells.map((cell, c) => (
                    <th key={c} scope="col">
                      <Rich text={cell} />
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
          )}
          <tbody>
            {block.rows.map((cells, r) => (
              <tr key={r}>
                {cells.map((cell, c) => (
                  <td key={c} className={`exam-doc--${align(c)}`}>
                    <Rich text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
  }
}

/** Prose, lists and tables, as in the body of a task or of an exhibit. */
export function DocBlocks({ blocks }: { blocks: DocBlock[] }) {
  return (
    <>
      {blocks.map((block, i) => (
        <Block key={i} block={block} />
      ))}
    </>
  );
}
