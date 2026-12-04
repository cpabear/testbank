import type { DialogName, SheetApi } from "./api";
import { Dialogs } from "./dialogs";
import type { CustomFilterArg, TopFilterArg } from "./FilterPanel";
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
    default:
      return <Dialogs name={name} api={api} />;
  }
}
