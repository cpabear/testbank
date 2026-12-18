import type { DialogName, SheetApi } from "./api";
import { Dialogs } from "./dialogs";
import type { CustomFilterArg, TopFilterArg } from "./FilterPanel";
import { FormatCellsDialog } from "./FormatCells";
import type { FormatTab } from "./FormatCells";
import { FunctionArgumentsDialog } from "./FunctionArguments";
import { CellTypeDialog, CommentDialog, GoToSpecialDialog, HeadersDialog, ProtectDialog } from "./moredialogs";
import { GroupDialog, OutlineSettingsDialog, SeriesDialog, SubtotalDialog, TextToColumnsDialog, ValidationDialog } from "./datadialogs";
import { MoveOrCopyDialog, NameManagerDialog, NewNameDialog, RichTextDialog, TagDialog, UnhideSheetDialog } from "./namedialogs";
import { ColorsDialog } from "./Palette";
import { NewRuleDialog, QuickRuleDialog, RulesManagerDialog } from "./rules";
import { CustomFilterDialog, TableRangeDialog, TopFilterDialog } from "./tabledialogs";

/** Whichever dialog is open, if one is. */
export function AllDialogs({ name, arg, api }: { name: DialogName | null; arg?: unknown; api: SheetApi }) {
  switch (name) {
    case "customFilter":
      return <CustomFilterDialog api={api} arg={arg as CustomFilterArg} />;
    case "topFilter":
      return <TopFilterDialog api={api} arg={arg as TopFilterArg} />;
    case "createTable":
    case "resizeTable":
      return <TableRangeDialog key={name} api={api} resizing={name === "resizeTable"} />;
    case "functionArgs":
      return <FunctionArgumentsDialog key={String(arg)} api={api} name={String(arg)} />;
    case "formatCells":
      return <FormatCellsDialog api={api} arg={arg as FormatTab | undefined} />;
    case "moreColors": {
      const colors = arg as { color?: string; onPick: (color: string) => void };
      return <ColorsDialog color={colors.color} onPick={colors.onPick} onClose={api.close} />;
    }
    case "goToSpecial":
      return <GoToSpecialDialog api={api} />;
    case "protect":
      return <ProtectDialog api={api} />;
    case "headers":
      return <HeadersDialog api={api} />;
    case "formatComment":
      return <CommentDialog api={api} />;
    case "cellType":
      return <CellTypeDialog key={String(arg)} api={api} arg={arg} />;
    case "quickRule":
      return <QuickRuleDialog key={String(arg)} api={api} arg={arg} />;
    case "newRule":
      return <NewRuleDialog key={JSON.stringify(arg)} api={api} arg={arg} />;
    case "manageRules":
      return <RulesManagerDialog api={api} />;
    case "validation":
      return <ValidationDialog api={api} />;
    case "textToColumns":
      return <TextToColumnsDialog api={api} />;
    case "group":
      return <GroupDialog key={String(arg)} api={api} arg={arg} />;
    case "subtotal":
      return <SubtotalDialog api={api} />;
    case "series":
      return <SeriesDialog api={api} />;
    case "outlineSettings":
      return <OutlineSettingsDialog api={api} />;
    case "names":
      return <NameManagerDialog api={api} />;
    case "newName":
      return <NewNameDialog api={api} arg={arg} />;
    case "richText":
      return <RichTextDialog api={api} />;
    case "tag":
      return <TagDialog key={String(arg)} api={api} arg={arg} />;
    case "moveSheet":
      return <MoveOrCopyDialog api={api} arg={arg} />;
    case "unhideSheet":
      return <UnhideSheetDialog api={api} />;
    default:
      return <Dialogs name={name} api={api} />;
  }
}
