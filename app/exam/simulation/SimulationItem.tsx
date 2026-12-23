import {
  type ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { AnswerKey } from "./AnswerKey";
import { DocBlocks } from "./DocBlocks";
import { DocumentReview } from "./DocumentReview";
import { ExhibitBar } from "./ExhibitBar";
import { ExhibitWindow } from "./ExhibitWindow";
import { Highlightable } from "./Highlightable";
import { JournalEntry } from "./JournalEntry";
import { OptionListDialog } from "./OptionListDialog";
import { ResponseGrid } from "./ResponseGrid";
import { type Control, SimulationContext, type SimulationContextValue } from "./context";
import type { Span } from "./highlight";
import { type Rect, cascadeRect, tileRects } from "./layout";
import type { DocBlock, ResponseChanges, Responses, TbsBlock, TbsQuestion } from "./types";

import "./simulation.css";

/** The answer key opens like an exhibit; this is its id among them. */
const ANSWER_KEY = "answer-key";

const NO_RESPONSES: Responses = {};
const NO_HIGHLIGHTS: readonly Span[] = [];

const viewport = () => ({ width: window.innerWidth, height: window.innerHeight });

interface OpenWindow {
  id: string;
  rect: Rect;
}

/** Runs of prose are set in one column; a response area between them is on its own. */
function sections(body: TbsBlock[]): (DocBlock[] | Exclude<TbsBlock, DocBlock>)[] {
  const out: (DocBlock[] | Exclude<TbsBlock, DocBlock>)[] = [];
  for (const block of body) {
    if (block.kind === "grid" || block.kind === "review" || block.kind === "journal") {
      out.push(block);
      continue;
    }
    const last = out[out.length - 1];
    if (Array.isArray(last)) last.push(block);
    else out.push([block]);
  }
  return out;
}

interface SimulationItemProps {
  question: TbsQuestion;
  /** The simulations of a testlet stay mounted; only the current one is shown. */
  active: boolean;
  responses: Responses | undefined;
  onRespond: (questionId: string, changes: ResponseChanges) => void;
  /** Where an exhibit's window lies among all the floating windows, the tools' included. */
  exhibitZ: (exhibitId: string) => number;
  /** Brings these exhibits to the front, the last frontmost. */
  onRaiseExhibits: (exhibitIds: string[]) => void;
  /** Set under the task, at the end of what scrolls. */
  footer: ReactNode;
}

/**
 * One task-based simulation: the exhibits it draws on, the task itself, and the
 * windows its exhibits open in. Each simulation keeps its own windows, so they
 * are as they were left when the candidate comes back to it.
 */
export function SimulationItem(props: SimulationItemProps) {
  const { question, active, onRaiseExhibits } = props;
  const responses = props.responses ?? NO_RESPONSES;
  const { onRespond } = props;
  const respond = useCallback(
    (changes: ResponseChanges) => onRespond(question.id, changes),
    [onRespond, question.id],
  );
  const [control, setControl] = useState<Control | null>(null);
  // The open exhibits from back to front.
  const [windows, setWindows] = useState<OpenWindow[]>([]);
  // What is highlighted in each exhibit, kept while its window is closed.
  const [highlights, setHighlights] = useState<Record<string, readonly Span[]>>({});
  const rootRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollTop = useRef(0);
  const refocus = useRef<string | null>(null);

  // A hidden element forgets how far it was scrolled.
  useLayoutEffect(() => {
    if (active && scrollRef.current) scrollRef.current.scrollTop = scrollTop.current;
  }, [active]);

  useEffect(() => {
    if (!active) setControl(null);
  }, [active]);

  const close = useCallback(() => {
    setControl((now) => {
      if (now) refocus.current = now.id;
      return null;
    });
  }, []);

  const dismiss = useCallback(() => setControl(null), []);

  // Focus goes back to the cell whose input has just closed.
  useEffect(() => {
    const id = refocus.current;
    if (control || id === null) return;
    refocus.current = null;
    for (const element of rootRef.current!.querySelectorAll<HTMLElement>("[data-response]")) {
      if (element.dataset.response === id) element.focus({ preventScroll: true });
    }
  }, [control]);

  const context = useMemo<SimulationContextValue>(
    () => ({ responses, control, open: setControl, close, dismiss, respond }),
    [responses, control, close, dismiss, respond],
  );

  const links = useMemo(
    () => [
      ...question.exhibits.map(({ id, title }) => ({ id, title })),
      { id: ANSWER_KEY, title: "Show Correct Answer" },
    ],
    [question],
  );

  const openExhibit = (id: string) => {
    onRaiseExhibits([id]);
    setWindows((now) => {
      const open = now.find((w) => w.id === id);
      if (open) return [...now.filter((w) => w !== open), open];
      // The first step of the cascade that no window is sitting on.
      const screen = viewport();
      let rect = cascadeRect(now.length, screen);
      for (let step = 0; step < now.length; step++) {
        const free = cascadeRect(step, screen);
        if (!now.some((w) => w.rect.left === free.left && w.rect.top === free.top)) {
          rect = free;
          break;
        }
      }
      return [...now, { id, rect }];
    });
  };

  const raise = (id: string) => {
    onRaiseExhibits([id]);
    setWindows((now) => {
      const index = now.findIndex((w) => w.id === id);
      if (index < 0 || index === now.length - 1) return now;
      return [...now.filter((w) => w.id !== id), now[index]];
    });
  };

  const arrange = (place: (index: number, count: number) => Rect) => {
    // Every open exhibit comes in front of the tools, in the order they were.
    onRaiseExhibits(windows.map((w) => w.id));
    setWindows((now) => now.map((w, i) => ({ ...w, rect: place(i, now.length) })));
  };

  let journals = 0;

  return (
    <SimulationContext.Provider value={context}>
      <div ref={rootRef} className="exam-sim" hidden={!active}>
        <ExhibitBar
          links={links}
          open={windows.map((w) => w.id)}
          onOpen={openExhibit}
          onCascade={() => arrange((i) => cascadeRect(i, viewport()))}
          onTile={() => arrange((i, count) => tileRects(count, viewport())[i])}
          onCloseAll={() => setWindows([])}
        />

        <div
          ref={scrollRef}
          className="exam-sim__scroll"
          onScroll={(event) => {
            scrollTop.current = event.currentTarget.scrollTop;
          }}
        >
          <div className="exam-sim__task">
            {question.directions && (
              <div className="exam-sim__prose exam-doc">
                <p>
                  <strong>{question.directions}</strong>
                </p>
              </div>
            )}
            {sections(question.body).map((section, i) => {
              if (Array.isArray(section)) {
                return (
                  <div key={i} className="exam-sim__prose exam-doc">
                    <DocBlocks blocks={section} />
                  </div>
                );
              }
              if (section.kind === "grid")
                return <ResponseGrid key={i} grid={section} label="Responses" />;
              if (section.kind === "review") return <DocumentReview key={i} review={section} />;
              journals += 1;
              return <JournalEntry key={i} journal={section} number={journals} />;
            })}
          </div>
          {active && <div className="exam-sim__footer">{props.footer}</div>}
        </div>

        {control?.kind === "options" && (
          <OptionListDialog
            key={control.id}
            options={control.options}
            saved={responses[control.id]}
            onAccept={(value) => {
              respond({ [control.id]: value });
              close();
            }}
            onReset={() => {
              respond({ [control.id]: null });
              close();
            }}
            onCancel={close}
          />
        )}

        <div
          className={`exam-sim__workspace${windows.length > 0 ? " exam-sim__workspace--used" : ""}`}
          aria-hidden="true"
        >
          Workspace
        </div>

        {/* In the order of the links, so that raising a window never moves it in the page. */}
        {links.map((link) => {
          const depth = windows.findIndex((w) => w.id === link.id);
          if (depth < 0) return null;
          const exhibit = question.exhibits.find((e) => e.id === link.id);
          return (
            <ExhibitWindow
              key={link.id}
              title={exhibit ? exhibit.title : "Correct Answer"}
              rect={windows[depth].rect}
              zIndex={props.exhibitZ(link.id)}
              onChange={(rect) =>
                setWindows((now) => now.map((w) => (w.id === link.id ? { ...w, rect } : w)))
              }
              onActivate={() => raise(link.id)}
              onClose={() => setWindows((now) => now.filter((w) => w.id !== link.id))}
            >
              <Highlightable
                highlights={highlights[link.id] ?? NO_HIGHLIGHTS}
                onChange={(spans) => setHighlights((now) => ({ ...now, [link.id]: spans }))}
              >
                <div className="exam-doc">
                  {exhibit ? (
                    <DocBlocks blocks={exhibit.blocks} />
                  ) : (
                    <AnswerKey question={question} />
                  )}
                </div>
              </Highlightable>
            </ExhibitWindow>
          );
        })}
      </div>
    </SimulationContext.Provider>
  );
}
