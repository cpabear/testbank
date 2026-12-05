import { useId, useState } from "react";

import { Modal } from "../components/Modal";
import { NumberCell, OptionCell } from "./ResponseCells";
import { useSimulation } from "./context";
import { journalLineIds, journalNoneId, journalTableIds } from "./responses";
import type { JournalBlock, NumberFormat } from "./types";

const AMOUNT: NumberFormat = { style: "number" };

/**
 * A journal entry to prepare: an account and a debit or a credit on each line
 * used, or a tick in the box above the table when no entry is needed.
 */
export function JournalEntry({ journal, number }: { journal: JournalBlock; number: number }) {
  const sim = useSimulation();
  const [confirming, setConfirming] = useState(false);
  const checkboxId = useId();
  const noneId = journalNoneId(journal);
  const none = sim.responses[noneId] === "1";
  const tableIds = journalTableIds(journal);

  const setNone = () => {
    sim.close();
    const cleared = Object.fromEntries(tableIds.map((id) => [id, null]));
    sim.respond({ ...cleared, [noneId]: "1" });
  };

  const toggleNone = () => {
    if (none) sim.respond({ [noneId]: null });
    // Ticking the box discards the entry, so an entry in progress is asked about first.
    else if (tableIds.some((id) => id in sim.responses)) setConfirming(true);
    else setNone();
  };

  return (
    <div className={`exam-journal${none ? " exam-journal--none" : ""}`}>
      <div className="exam-journal__none">
        <input id={checkboxId} type="checkbox" checked={none} onChange={toggleNone} />
        <label htmlFor={checkboxId}>No Entry Required</label>
      </div>
      <table className="exam-journal__table">
        <caption className="exam-sr-only">Journal entry {number}</caption>
        <colgroup>
          <col style={{ width: 480 }} />
          <col style={{ width: 210 }} />
          <col style={{ width: 210 }} />
        </colgroup>
        <thead>
          <tr>
            <th scope="col">Account Name</th>
            <th scope="col">Debit</th>
            <th scope="col">Credit</th>
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: journal.lines }, (_, line) => {
            const ids = journalLineIds(journal, line);
            const label = `Journal entry ${number}, line ${line + 1}`;
            return (
              <tr key={line}>
                <OptionCell
                  id={ids.account}
                  label={`${label}, account`}
                  options={journal.accounts}
                  disabled={none}
                />
                <NumberCell
                  id={ids.debit}
                  label={`${label}, debit`}
                  format={AMOUNT}
                  disabled={none}
                />
                <NumberCell
                  id={ids.credit}
                  label={`${label}, credit`}
                  format={AMOUNT}
                  disabled={none}
                />
              </tr>
            );
          })}
        </tbody>
      </table>

      {confirming && (
        <Modal
          label="No Entry Required"
          className="exam-confirm exam-confirm--small"
          backdrop="heavy"
          onEscape={() => setConfirming(false)}
        >
          <div className="exam-confirm__body">
            <h2 className="exam-confirm__heading" tabIndex={-1} data-autofocus>
              No Entry Required
            </h2>
            <p>This journal entry contains responses.</p>
            <p>Select Confirm to clear all of them. Otherwise, select Cancel.</p>
          </div>
          <div className="exam-confirm__actions">
            <button
              type="button"
              className="exam-confirm__cancel"
              onClick={() => setConfirming(false)}
            >
              Cancel
            </button>
            <button
              type="button"
              className="exam-button"
              onClick={() => {
                setConfirming(false);
                setNone();
              }}
            >
              Confirm
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
