import { createContext, useContext } from "react";

import type { NumberFormat, ResponseChanges, Responses } from "./types";

/** The one cell input that is open in a simulation, if any. A document to review keeps its own. */
export type Control =
  | { kind: "options"; id: string; options: string[] }
  | { kind: "number"; id: string; format: NumberFormat };

export interface SimulationContextValue {
  responses: Responses;
  /** The open control. Only one is open at a time. */
  control: Control | null;
  open: (control: Control) => void;
  /** Closes the open control and gives the keyboard back to its cell. */
  close: () => void;
  /** Closes the open control when the keyboard is going somewhere else. */
  dismiss: () => void;
  respond: (changes: ResponseChanges) => void;
}

export const SimulationContext = createContext<SimulationContextValue | null>(null);

export function useSimulation(): SimulationContextValue {
  const value = useContext(SimulationContext);
  if (!value) throw new Error("A simulation control was rendered outside a simulation");
  return value;
}
