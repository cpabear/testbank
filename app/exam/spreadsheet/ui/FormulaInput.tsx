import { useEffect, useLayoutEffect, useRef } from "react";
import type { CSSProperties, KeyboardEvent, ReactNode } from "react";

export interface ColorSpan {
  start: number;
  end: number;
  color: string;
}

interface FormulaInputProps {
  label: string;
  text: string;
  selection: [number, number];
  /** Changes whenever the caret has been moved by something other than typing. */
  stamp: number;
  /** Whether this is the box being typed in, of the two that show the entry. */
  focused: boolean;
  colors: ColorSpan[];
  className?: string;
  style?: CSSProperties;
  readOnly?: boolean;
  /** A hint or a list of suggestions, shown just under the box. */
  below?: ReactNode;
  onChange: (text: string, selection: [number, number]) => void;
  onSelect: (selection: [number, number]) => void;
  onKeyDown: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
  onFocus?: () => void;
  onPointerDown?: () => void;
}

/**
 * The box a cell entry is typed in. The text itself is drawn by a layer behind
 * a see-through text area, so that the references in a formula can each take
 * the color their cells are outlined in on the sheet.
 */
export function FormulaInput(props: FormulaInputProps) {
  const area = useRef<HTMLTextAreaElement>(null);
  const mirror = useRef<HTMLDivElement>(null);
  const wrapper = useRef<HTMLDivElement>(null);
  const popup = useRef<HTMLDivElement>(null);
  const { focused, stamp, selection } = props;

  useLayoutEffect(() => {
    const element = area.current!;
    if (!focused) return;
    if (document.activeElement !== element) element.focus({ preventScroll: true });
    element.setSelectionRange(selection[0], selection[1]);
    // Only a new stamp moves the caret; typing and clicking move it themselves.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [focused, stamp]);

  const syncScroll = () => {
    if (!mirror.current || !area.current) return;
    mirror.current.scrollLeft = area.current.scrollLeft;
    mirror.current.scrollTop = area.current.scrollTop;
  };
  useLayoutEffect(syncScroll);

  // The hint is placed against the window, since the grid clips its children.
  useLayoutEffect(() => {
    if (!popup.current || !wrapper.current) return;
    const box = wrapper.current.getBoundingClientRect();
    const tall = popup.current.offsetHeight;
    const below = box.bottom + 2 + tall <= window.innerHeight;
    popup.current.style.left = `${Math.max(0, Math.min(box.left, window.innerWidth - popup.current.offsetWidth))}px`;
    popup.current.style.top = `${below ? box.bottom + 2 : box.top - tall - 2}px`;
  });

  const report = () => {
    const element = area.current;
    if (element && document.activeElement === element) {
      props.onSelect([element.selectionStart, element.selectionEnd]);
    }
  };
  const latest = useRef(report);
  latest.current = report;
  useEffect(() => {
    const onChange = () => latest.current();
    document.addEventListener("selectionchange", onChange);
    return () => document.removeEventListener("selectionchange", onChange);
  }, []);

  const pieces: ReactNode[] = [];
  let at = 0;
  for (const span of [...props.colors].sort((a, b) => a.start - b.start)) {
    if (span.start < at || span.end > props.text.length) continue;
    if (span.start > at) pieces.push(props.text.slice(at, span.start));
    pieces.push(
      <span key={span.start} style={{ color: span.color }}>
        {props.text.slice(span.start, span.end)}
      </span>,
    );
    at = span.end;
  }
  pieces.push(props.text.slice(at));

  return (
    <div ref={wrapper} className={`ss-input ${props.className ?? ""}`} style={props.style}>
      <div ref={mirror} className="ss-input__mirror" aria-hidden="true">
        {pieces}
        {props.text.endsWith("\n") ? "​" : ""}
      </div>
      <textarea
        ref={area}
        className="ss-input__area"
        aria-label={props.label}
        value={props.text}
        rows={1}
        wrap="off"
        spellCheck={false}
        autoComplete="off"
        autoCapitalize="off"
        readOnly={props.readOnly}
        onChange={(event) => {
          const element = event.currentTarget;
          props.onChange(element.value, [element.selectionStart, element.selectionEnd]);
        }}
        onSelect={report}
        onKeyUp={report}
        onKeyDown={props.onKeyDown}
        onFocus={props.onFocus}
        onPointerDown={props.onPointerDown}
        onScroll={syncScroll}
      />
      {props.below && (
        <div ref={popup} className="ss-input__below">
          {props.below}
        </div>
      )}
    </div>
  );
}
