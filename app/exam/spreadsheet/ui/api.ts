import type { Calc } from "../engine/evaluate";
import type { Session } from "../engine/session";
import type { Command } from "./commands";

export type DialogName =
  | "find"
  | "replace"
  | "goto"
  | "function"
  | "functionArgs"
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
  | "formatComment"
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
  | "moveSheet"
  | "unhideSheet";

/** What the ribbon, the menus and the dialogs are given to work with. */
export interface SheetApi {
  session: Session;
  calc: Calc;
  /** Finishes any entry being typed, then changes the spreadsheet. */
  run: (command: Command) => void;
  /** Finishes any entry being typed, does `first` if given, and starts an entry in the active cell, optionally with part of it selected. */
  enter: (text: string, select?: [number, number], first?: Command) => void;
  /** Opens a dialog; some are told what they are about. */
  open: (dialog: DialogName, arg?: unknown) => void;
  close: () => void;
  /** Shows a short message that has to be acknowledged. */
  tell: (message: string) => void;
  /** Scrolls so that the active cell can be seen. */
  reveal: Command;
  /** Lets clicks and drags on the cells pick a range for a box in a dialog; null ends it. */
  pickRange: (picker: RangePicker | null) => void;
}

/** A box in a dialog waiting for a range to be picked on the sheet. */
export interface RangePicker {
  /** The sheet the box belongs to: a range on any other is named with its sheet. */
  sheetId: number;
  /** What the box holds, so that the ranges it names can be outlined. */
  text: string;
  /** Takes the reference to the range picked, such as B2:B6. */
  onPick: (reference: string) => void;
}
