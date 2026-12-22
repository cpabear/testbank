# Audit: the testing screen, calculator and spreadsheet vs. the AICPA sample test (third pass)

- **Date:** December 22, 2026
- **App version:** `6cfd028` (#10)
- **Compared against:** the AICPA sample test, AUD ([exams.aicpa.org/Driver.Web.V13/#/sample/AUD/](https://exams.aicpa.org/Driver.Web.V13/#/sample/AUD/)). Its spreadsheet is SpreadJS 16.0.0.
- **Goals:** the calculator should be as close to identical as possible. The spreadsheet should behave the same but deliberately not look the same. The screens before the test starts are out of scope, and the exam shell will be redesigned for practice, so shell differences count only when they change what a candidate does.
- **Status:** findings only. Nothing in the app was changed.
- **Method:** both apps ran side by side in Chromium at 1920x1080, driven with the same clicks and keys, and their cells, displays and window positions were compared.
- **No screenshots are included**, because this repository is public.

Earlier passes: [aicpa-sample-audit.md](aicpa-sample-audit.md) (December 10) and [calculator-spreadsheet-audit.md](calculator-spreadsheet-audit.md) (December 18).

## Summary

| Area | Verdict |
|---|---|
| **Calculator** | **Matches.** About 18,800 random key clicks gave the same display, memory and tape every time. Four small differences remain; the visible one is that the exam greys out keys after an error. |
| **Spreadsheet, behavior** | **Mostly matches, but has bugs that lose work or give wrong numbers** (S1 to S4). Filling, sorting, percent and some keys also work differently from the exam. |
| **Spreadsheet, look** | **Colors, icons and dialogs are its own. The layout is still the exam's**, group by group. That was a deliberate choice in the README, so it needs a decision. |
| **Testing screen** | **Matches.** Exhibits, option lists, amount boxes, highlighting, Overview and submitting all work alike. One real difference, in document review (T1). |

### Fix first

1. **S1:** a typed entry disappears if you click a column or row heading before pressing Enter. Undo does not bring it back.
2. **S2:** inserting or deleting cells inside a summed range gives a wrong total.
3. **S3:** Tab in the Function Arguments dialog drops the next argument you type.
4. **S4:** `CEILING` and `FLOOR` give each other's answer when both arguments are negative.
5. **S5:** the fill handle continues a series where the exam copies, and copies where the exam continues.

---

## 1. Calculator

Same in both: arithmetic, memory, tape, pasting (13 strings), copying, key positions (within half a pixel), colors, window size and position, closing on a question change, and keeping its numbers.

| ID | What happens | Exam | App | Matters | Where |
|---|---|---|---|---|---|
| C1 | An error is showing, such as after dividing by zero | 15 controls are greyed out: CLEAR TAPE, the memory keys, and every operator, square root, %, 1/x, ± and = | Nothing is greyed out. The keys do nothing in both. | Medium: the only difference a candidate can see | `components/Calculator.tsx`, `exam.css` |
| C2 | The keypad's decimal key is pressed with NumLock off | Works as Delete and clears the display | Types a decimal point | Low | `calculator/engine.ts:421` |
| C3 | CLEAR TAPE or = is held down | CLEAR TAPE looks pressed in; = has a darker border | CLEAR TAPE stays flat; the = border is lighter | Low | `exam.css:882` |
| C4 | The calculator opens, or Tab is pressed | Focus sits on TAPE and Tab is trapped there | Focus is on the window and Tab moves through the keys | Leave as is: better for keyboard users | |

## 2. Spreadsheet: bugs

These are wrong whatever the exam does.

| ID | What happens | Exam | App | Where |
|---|---|---|---|---|
| **S1** | Type a value or formula, then click a column or row heading (left or right button) without pressing Enter | The entry is kept. In the middle of a formula, the click adds the whole column, as in `=SUM(B:B)`. | **The entry is lost**, and Undo cannot recover it. An edited cell goes back to its old value. The same happens with Remove Duplicates, and with Sum when a range is selected. | `Grid.tsx:1084-1087`, `1119`, `1170`: the click rebuilds the sheet from a copy made before the entry was saved. Same pattern at `Ribbon.tsx:343` and `945`. |
| **S2** | A1:A3 hold 10, 20, 30, A4 holds 999, and another cell has `=SUM(A1:A3)`. Delete A2 and shift up. | `SUM(A1:A2)` = 40 | **`SUM(A1:A3)` = 1,039** | `engine/workbook.ts:1092` (`shiftCells`) moves the cells as a cut and paste, so ranges do not shrink or grow |
| | Same cells: insert at A2 and shift down | `SUM(A1:A4)` = 60 | **`SUM(A1:A3)` = 30** | |
| | A formula refers to the deleted cell | `#REF!` | Silently points at the cell that moved in | |
| **S3** | In Function Arguments, type an argument, press Tab, type the next | Tab goes to the next box | Tab stops on the small range button, so **what you type next is lost** | `FunctionArguments.tsx:124` (take the button out of the Tab order) |
| **S4** | `=CEILING(-2.1,-1)` and `=FLOOR(-2.1,-1)` | -3 and -2, as in Excel | **-2 and -3** | `engine/functions.ts:641` (`toMultiple` drops the sign) |
| **S6** | Right-click a heading, choose Insert, Delete or Hide, then press Ctrl+Z | Undoes it | Nothing happens until a cell is clicked | `Grid.tsx:1093` returns before the grid takes focus |

## 3. Spreadsheet: behavior that differs from the exam

### Worth matching

| ID | What happens | Exam | App |
|---|---|---|---|
| **S5** | Drag the fill handle from **one** cell | Always copies: a date, Jan, Q1 or "Item 1" repeats | Continues the series |
| | Drag it from **two or more** cells | Always continues, even across a row (a 5 becomes 6, 7, 8) | Numbers in a row of several columns repeat |
| | Fill from 1/31, 2/28 | Month ends: 3/31, 4/30 | Every 28 days: 3/28, 4/25 |
| | Double-click the handle | Fills down beside the data | Opens the cell for editing |
| | Drag it back over the selection | Clears those cells | Does nothing |
| S7 | Percent Style on 0.256 | 25.60% | 26% |
| S8 | Sort A to Z with one cell selected | Does nothing | Sorts the whole block |
| | Sort A to Z with the header row selected | Sorts the header in with the data | Keeps the header on top |
| S9 | Sum with the numbers **and** the blank total cell selected (A1:A4) | Puts the total in A4 | Puts `=SUM(A1:A4)` in A5 |
| | Sum over a block with a blank last row and column | Fills the totals inside the block | Adds a row below it |
| | Sum with no numbers nearby | Leaves the cell empty | Leaves `=SUM()`, which shows `#VALUE!` |
| S10 | Drag the border of a selection | Moves the cells (Ctrl copies them) and updates formulas | Changes the selection |
| S11 | End, or Shift+End | Goes to, or selects to, column T | Does nothing |
| | Ctrl+Page Up or Page Down | Changes sheet | Scrolls a page |
| | Home, Page Down or Ctrl+arrow while typing an entry | Enters it and moves | Stays in the entry |
| S12 | Type a name in the name box with a range selected | Defines it, so `=SUM(Sales)` works | Nothing is defined; the formula gives `#NAME?` |
| S13 | Select dates and read the status bar | Plain numbers (Sum: 230310) | A meaningless date (Sum: 7/15/2530) |
| S14 | Delete... from the right-click menu | "Shift cells left" is preselected | "Shift cells up" is preselected (`dialogs.tsx:413`) |
| S15 | Add or delete a sheet, then press Ctrl+Z | Cannot be undone | Undone. Keep it, but say so in Help: on exam day a deleted sheet is gone. |

For S5, S8 and S9 the app is often the friendlier of the two. I still suggest following the exam, because these are habits a candidate would carry into it.

### Small differences

- **Formulas the app refuses.** The exam accepts `=A1,A2`, `=SUM A1`, `=1,000+5` and similar slips and shows an error value. The app shows a message and keeps the cell open. Both refuse `=1+` and an extra bracket.
- **Merge & Center.** The exam keeps the values of the covered cells, and still sums them. The app deletes them.
- **Circular formulas.** `=D1+1` in D1 gives 1000 in the exam and 1 in the app.
- **Off the sheet.** `=A201` gives 0 in the exam and `#REF!` in the app. Typing `A999` in the name box goes to A200 in the exam; the app ignores it.
- **Copying cells picked with Ctrl+click.** The exam pastes them all, the app only one.
- **Pasting an exhibit's table.** The values match. The exam drops commas and `$`; the app keeps them.
- **Find.** The exam has Find All; the app does not.
- **Keys that do nothing in the exam but work in the app:** Ctrl+Enter, Alt+Down, Ctrl+Delete, Ctrl+Backspace.
- **Display.** Error values are centered in the app and left-aligned in the exam. Pointing at `########` shows the number only in the exam.
- **Confusing icon.** The app's Increase Decimal arrow points the opposite way from the exam's, so it can be taken for Decrease Decimal (`icons.tsx:159-160`).
- **Cut-off label.** "Conditional Format" reads "Condition" at the default window width.

### Better left alone

- SUM over a range that contains TRUE: the exam counts it as 1. The app ignores it, as Excel does.
- `VALUE("5%")`: the exam gives 5, the app 0.05.
- Increase Decimal on a typed `$1,234`: the exam drops the `$`, the app keeps it.

### What matches

| Checked | Result |
|---|---|
| Formulas | 233 of 243 give the same result |
| Typed entries | 80 of 84 |
| Keyboard scenarios | 63 of 77; the others are covered above |
| Copy, cut and paste | 17 of 18 |
| Menus, ribbon commands, Freeze Panes, Find Next, Format Cells, filters, Insert Function | Same commands and results |
| Copying from an exhibit into the spreadsheet | Works the first time, so the main fix in #10 holds |

## 4. Spreadsheet: look and feel

**Already its own:** the icons, teal and slate colors, underlined tabs, status bar, menus, and the Sort, Find and Function Arguments dialogs.

**Still the exam's:**

- The ribbon has the same tabs, the same groups in the same order, the same captions under each group, and the same mix of large and small buttons in the same places. Only the icons and colors tell the two apart.
- Insert Function has the same size, position and two-list layout, and Format Cells has the same tabs in the same order.
- The name box, formula bar, sheet tabs and zoom control sit where the exam has them.

The README says this layout is kept on purpose. If the goal is now to avoid looking like a copy, these changes would do it without retraining anyone:

1. **Keep** the tab names, command names and menu wording. They are what a candidate learns to look for.
2. **Change the shape:** one compact row of buttons per tab, group captions removed or shown as tooltips, and commands an exam never needs moved under a "More" button. [Section 5 of the first audit](aicpa-sample-audit.md#5-spreadsheet-features-to-hide) lists those commands.
3. **Redraw Insert Function** as a single searchable list.
4. **Update the README** to match the decision.

## 5. Testing screen

| ID | What happens | Exam | App | Matters |
|---|---|---|---|---|
| **T1** | In a document review, pick a revision but do not press ACCEPT | The passage changes at once (struck through, or replaced). Leave the question and come back, and the panel is still open with the pick. CANCEL undoes it. | The passage changes only after ACCEPT. Leaving the question closes the panel and forgets the pick. | Medium (`DocumentReview.tsx:22`, `SimulationItem.tsx`, which clears the open control when a question is left) |
| T2 | An amount cell under a "($)" heading | Shows `$1,235` in the item tested | Shows `1,235` | Low. The exam sets this question by question. |
| T3 | WORKSPACE watermark | Higher on the screen | About 110 px lower | None if the shell changes |

**Same in both:**

- Exhibit windows: position, width, cascade, tile, coming to the front, and Close All.
- Highlight and Remove Highlight.
- Option lists: exhibits can be opened while the list is up, and an unaccepted pick is dropped when you leave.
- The amount box: its side, and how it reads `(500)`, `abc`, `12%` and long numbers.
- Overview, the skipped-questions prompt, and tools clearing with each testlet.

The exam offers optional breaks between testlets. The app leaves them out on purpose.

**When you restyle the shell, keep these**, because candidates rely on them: ACCEPT, CANCEL and RESET on every response; exhibits opening beside the task; the calculator closing on a question change; one spreadsheet per testlet; and no going back after a testlet is submitted.

## 6. Limits of this audit

- Only the AUD sample would load. FAR, REG, BAR, ISC and TCP returned a server error from the AICPA's site.
- Multiple-choice layout, journal entries and the Help window were not measured again. The earlier audits found them matching, apart from items since fixed.
- What the exam does when time runs out was not tested.
- The app's 1,899 unit tests pass, so none of them catches bugs S1 to S4. Each fix should add one.
- The AICPA moves to a new exam platform on July 12, 2027. One AICPA presentation lists the on-screen calculator as removed and the spreadsheet as updated ([December 18 audit, section 8](calculator-spreadsheet-audit.md#8-the-2027-platform)). A new sample test is promised for spring 2027, so large investments in matching today's screens may be short-lived.
