/**
 * A skin is how the spreadsheet looks, not what it does: the pictures on its
 * buttons, and a name the stylesheet keys its colors and shapes from. Every
 * skin has the same commands in the same places.
 *
 * Classic is the look the spreadsheet has always had. The others are
 * prototypes drawn from open-source icon sets, loaded only when asked for.
 */
import { createContext, useContext } from "react";
import type { ReactNode } from "react";

import type { icon } from "../icons";
import { classic } from "./classic";

export type IconName = keyof typeof icon;

/** The shelves of the function library on the FORMULAS tab. */
export type Shelf = "autosum" | "financial" | "logical" | "text" | "date" | "lookup" | "math" | "more";

export interface Skin {
  name: SkinName;
  icon: Record<IconName, ReactNode>;
  library: Record<Shelf, ReactNode>;
  /** The buttons that are a letter in the classic look. A string is shown as that letter. */
  glyph: {
    bold: ReactNode;
    italic: ReactNode;
    underline: ReactNode;
    doubleUnderline: ReactNode;
    grow: ReactNode;
    shrink: ReactNode;
    fontColor: ReactNode;
    percent: ReactNode;
    comma: ReactNode;
  };
  /** The small marks around the cells: formula bar, sheet tabs, status bar, group corners. */
  chrome: {
    cancel: ReactNode;
    accept: ReactNode;
    fx: ReactNode;
    earlierSheets: ReactNode;
    laterSheets: ReactNode;
    addSheet: ReactNode;
    zoomOut: ReactNode;
    zoomIn: ReactNode;
    launcher: ReactNode;
    /** Shown before the word Ready in the status bar, if anything. */
    mark?: ReactNode;
  };
}

export const SKINS = [
  { name: "classic", label: "Classic", about: "Today's look, for comparison." },
  { name: "slate", label: "Slate", about: "Lucide icons, slate ink, a teal accent and a deep teal status bar." },
  { name: "ledger", label: "Ledger", about: "Tabler icons, navy ink, an indigo accent, a light status bar and pill sheet tabs." },
  { name: "honey", label: "Honey", about: "Phosphor duotone icons, warm brown ink with honey fills, and a bear in the status bar." },
] as const;

export type SkinName = (typeof SKINS)[number]["name"];

export function isSkinName(name: string | null | undefined): name is SkinName {
  return SKINS.some((each) => each.name === name);
}

/** Fetches a skin's pictures; classic is already here. */
export async function loadSkin(name: SkinName): Promise<Skin> {
  switch (name) {
    case "slate":
      return (await import("./slate")).slate;
    case "ledger":
      return (await import("./ledger")).ledger;
    case "honey":
      return (await import("./honey")).honey;
    default:
      return classic;
  }
}

const SkinContext = createContext<Skin>(classic);

export const SkinProvider = SkinContext.Provider;

export function useSkin(): Skin {
  return useContext(SkinContext);
}
