import { createContext, useContext } from "react";

import type { NumberFormat, ResponseChanges, Responses } from "./types";

/** The one input that is open in a simulation, if any. */
export type Control =
  | { kind: "options"; id: string; options: string[] }
  | { kind: "number"; id: string; format: NumberFormat }
  | { kind: "review"; id: string };

export interface SimulationContextValue {
  responses: Responses;
  /** The open control. Only one is open at a time. */
  control: Control | null;
  open: (control: Control) => void;
  close: () => void;
  respond: (changes: ResponseChanges) => void;
}

export const SimulationContext = createContext<SimulationContextValue | null>(null);

export function useSimulation(): SimulationContextValue {
  const value = useContext(SimulationContext);
  if (!value) throw new Error("A simulation control was rendered outside a simulation");
  return value;
}
