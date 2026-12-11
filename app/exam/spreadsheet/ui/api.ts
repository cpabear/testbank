import type { Calc } from "../engine/evaluate";
import type { Session } from "../engine/session";
import type { Command } from "./commands";

export type DialogName =
  | "find"
  | "replace"
  | "goto"
  | "function"
  | "zoom"
  | "rowHeight"
  | "colWidth"
  | "defaultHeight"
  | "defaultWidth"
  | "insertCells"
  | "series"
  | "deleteCells"
  | "sort"
  | "customFilter"
  | "topFilter"
  | "createTable"
  | "resizeTable"
  | "formatCells"
  | "moreColors"
  | "goToSpecial"
  | "protect"
  | "headers"
  | "formatComment"
  | "cellType"
  | "quickRule"
  | "newRule"
  | "manageRules"
  | "validation"
  | "textToColumns"
  | "group"
  | "subtotal"
  | "outlineSettings"
  | "names"
  | "newName"
  | "richText"
  | "tag"
  | "moveSheet"
  | "unhideSheet";

/** What the ribbon, the menus and the dialogs are given to work with. */
export interface SheetApi {
  session: Session;
  calc: Calc;
  /** Finishes any entry being typed, then changes the spreadsheet. */
  run: (command: Command) => void;
  /** Starts an entry in the active cell, optionally with part of it selected. */
  enter: (text: string, select?: [number, number]) => void;
  /** Opens a dialog; some are told what they are about. */
  open: (dialog: DialogName, arg?: unknown) => void;
  close: () => void;
  /** Shows a short message that has to be acknowledged. */
  tell: (message: string) => void;
  /** Scrolls so that the active cell can be seen. */
  reveal: Command;
}
