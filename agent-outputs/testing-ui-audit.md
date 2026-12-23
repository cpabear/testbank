# Audit: the testing screen, calculator and spreadsheet vs. the AICPA sample test (third pass)

- **Date:** December 22, 2026
- **App version:** `6cfd028` (#10)
- **Compared against:** the AICPA sample test, AUD ([exams.aicpa.org/Driver.Web.V13/#/sample/AUD/](https://exams.aicpa.org/Driver.Web.V13/#/sample/AUD/)). Its spreadsheet is SpreadJS 16.0.0.
- **Goals:** the calculator should be as close to identical as possible. The spreadsheet should behave the same but deliberately not look the same. The screens before the test starts are out of scope, and the exam shell will be redesigned for practice, so shell differences count only when they change what a candidate does.
- **Checked again:** December 23, 2026, side by side, once the sample test answered again. See [Compared again on December 23](#compared-again-on-december-23).
- **Status:** S1 to S14, S16 to S19, C1 to C3, T1 and T4 are fixed, and S15 is in Help, as described under [Fixed since](#fixed-since). The icon, label, merging and circular formula rows there have no number. T2, T3 and the [small differences](#small-differences) are still open. The tables below describe the app as it was at `6cfd028`, and their line numbers are from that version.
- **Method:** both apps ran side by side in Chromium at 1920x1080, driven with the same clicks and keys, and their cells, displays and window positions were compared.
- **No screenshots are included**, because this repository is public.

Earlier passes: [aicpa-sample-audit.md](aicpa-sample-audit.md) (December 10) and [calculator-spreadsheet-audit.md](calculator-spreadsheet-audit.md) (December 18).

## Summary

| Area | Verdict |
|---|---|
| **Calculator** | **Matches.** About 18,800 random key clicks gave the same display, memory and tape every time. Of four small differences, three (C1 to C3) are since fixed. The fourth, where the keyboard starts (C4), is left as it is on purpose. |
| **Spreadsheet, behavior** | **Mostly matches, but has bugs that lose work or give wrong numbers** (S1 to S4). Filling, sorting, percent and some keys also work differently from the exam. What has been fixed since is listed below. |
| **Spreadsheet, look** | **Colors, icons and dialogs are its own. The layout is still the exam's**, group by group. That was a deliberate choice in the README, so it needs a decision. |
| **Testing screen** | **Matches.** Exhibits, option lists, amount boxes, highlighting, Overview and submitting all work alike. One real difference, in document review (T1), since fixed. When a task counts as attempted (T4) also followed a different rule, since changed. |

### Fix first

1. **S1:** a typed entry disappears if you click a column or row heading before pressing Enter. Undo does not bring it back.
2. **S2:** inserting or deleting cells inside a summed range gives a wrong total.
3. **S3:** Tab in the Function Arguments dialog drops the next argument you type.
4. **S4:** `CEILING` and `FLOOR` give each other's answer when both arguments are negative.
5. **S5:** the fill handle continues a series where the exam copies, and copies where the exam continues.

### Fixed since

| ID | Now | Checked against the exam |
|---|---|---|
| S1 | Clicking a heading keeps the entry. In the middle of a formula it adds the whole column or row, as in `=SUM(B:B)`; dragging or Shift+click takes several. Sum and Remove Duplicates include the entry too. | The same after 9 ways of leaving an entry and 8 ways of picking headings |
| S2 | Ranges stretch and shrink with the cells, and a deleted cell's reference becomes `#REF!`. | 102 of 102 results the same |
| S3 | Tab goes from box to box, and Shift+Tab back. | Same arguments kept |
| S4 | `CEILING(-2.1,-1)` is -3 and `FLOOR(-2.1,-1)` is -2. | 15 formulas the same |
| S5 | One cell is copied and several go on as a series, each run of like cells on its own. Dates go on by months or years where they fit. Double-click fills down, dragging back clears, Ctrl swaps copy and series, and a button after each fill offers the exam's four choices. | 116 of 116 fills the same |
| S6 | Right-clicking a heading gives the keyboard to the cells, so Ctrl+Z, typing and Delete work right after its commands. | 25 of 25 sequences the same |
| S7 | Percent Style shows two decimals, so 0.256 reads 25.60%. | 7 of 8 cases the same; the eighth was S16, now fixed |
| S8 | A sort takes just the selected cells, a heading row included. One cell outside a table, or several ranges, sort nothing, and Custom Sort asks for a selection first. Any part of a table sorts the whole table. Hidden rows stay put, and text, errors and TRUE or FALSE come in the exam's order. | 51 of 51 results the same |
| S9 | Sum puts the totals into the last row or column of the selection where that is empty, into both with a grand total where both are, and otherwise below or beside it. In one cell, it guesses the nearest numbers above or to the left, past empty cells and words. Several selected ranges each get totals. With nothing to add up, Enter gives a message in both; the exam then moves on with the cell empty, while the app keeps it open until Esc. | 117 of 117 selections the same. Two rare ones differ: overlapping selections, and one cell picked before a range with Ctrl |
| S10 | Dragging the selection's border moves the cells, and with Ctrl held copies them. Formulas follow: a range stretches or shrinks with the end that moved, and a reference to an overwritten cell becomes `#REF!`. The exam treats cut and paste the same way, so that changed too. Merged cells now stay merged through a drag or a paste, and a whole table moves as a table. | 57 of 65 drags the same. All 6,776 up and down moves of small ranges and all straight sideways ones rewrite formulas alike |
| S11 | Home, End, Page Up, Page Down and the arrows follow the exam, with Shift and Ctrl too. Page Up and Page Down scroll a full screen and stop at the first and last one. Ctrl+Page Up and Page Down change sheets, and Alt with any of these keys does nothing. While you type, they enter a value or finished formula and then move; in an unfinished formula they pick cells, on another sheet as well. After Enter or Esc in the formula bar the keyboard goes back to the cells, and an entry whose cell scrolls out of sight goes on in the formula bar: before, the next keys were added to the old value, or lost. | 347 of 374 key sequences exactly the same. Of the other 27, 16 come from the width of the window, a `Sheet1!` that the exam writes without need, or limits of the test; 11 are real and under [Small differences](#small-differences). All 25 sheet changes reached the same sheet and cell |
| S12 | A name typed in the name box is given to the selected cells, so `=SUM(Sales)` works, and the box shows it while exactly those cells are selected. A name already defined goes to its cells. `B:C`, `2:3` and `Sheet1!B2` go there too, and a cell past the edge, such as `A999` or `TAX2024`, to the last one there is. | 25 of 27 entries do the same. The exam turns `$B$2` away and takes TRUE as a name; the app does the opposite |
| S13 | Dates are totalled as dates and times as times, as they first were. With other numbers among them, the first of those gives the format. The change made here before, plain numbers for all dates, was wrong: what the audit had recorded was a mix of dates and numbers. | 40 of 41 selections the same. The other is a date with an entry such as "Jan 2" |
| S14 | Delete... starts on "Shift cells left". Insert... still starts on "Shift cells down". | Same choices and same start in both |
| S15 | Kept: adding or deleting a sheet can be undone in the app. Help now says that it cannot be in the sample test. | |
| S18 | An entry typed with a plus sign is read as one with a minus sign is: `+1,234` and `+1 2` are `#VALUE!`, and `+$5` and `+a b` are `#NAME?`. `+5x` and `+a:` are turned away with a message. `-1 2` and `-Hello, world` now give the exam's errors too. | 38 of 46 entries exactly the same. The others differ in the spaces or digits shown, in `+#` and `+@`, and after a message: the exam moves on with the cell empty, the app keeps it open |
| S16 | Typing over a percent cell adds the %, and only a % divides by 100. "1/2" there is 50%. A format that came from typing gives way to the next entry's, so 7.25 typed over 5% shows 7.25%. | 98 of 98 entries the same, compared key by key |
| S17 | Typed into a cell with a chosen number format, (500) stays text. Pasted there, or typed into any other cell, it is -500. Formulas read such text as the exam does: SUM, SUMIF, SUMPRODUCT and MEDIAN count it; AVERAGE, COUNT, MIN, MAX, PRODUCT and SUBTOTAL do not. AutoSum's guess stops at it when there are numbers below it. | 38 of 38 typed entries give the same value, and 15 of 15 pasted or formatted ones are the same. One shows differently: (500) typed over a date or time you typed is 8/17/1898 or 0:00 in the exam and ######## in the app, as in Excel. For formulas, see the note below |
| S19 | In COUNTIF, SUMIF, AVERAGEIF and the functions ending in IFS, a condition with a number compares words with it by their characters, so a heading is above `">0"`; TRUE is 1 and FALSE 0; an empty cell is neither. A condition with a word compares every cell as text. An empty condition cell means 0. | 134 of 134 formulas over ranges with headings the same, and every kind of cell against 63 conditions, except as noted below |
| C1 | After an error the same 15 controls are greyed out as in the exam, in the same colors, and do nothing. CLEAR TAPE is one of them: in the app it still emptied the tape then, which the audit had missed. | Same handling and looks, under the mouse and pressed too |
| C2 | With Num Lock off, the keypad's decimal key works as Delete: it clears the display and keeps the operation. The keypad's digits do nothing then, as before. Help says so. | 150 random key sequences, with Num Lock on and off, gave the same display, memory and tape |
| C3 | CLEAR TAPE looks pressed in while it is held. TAPE does not while the tape is hidden: it sinks once the tape is out. Nothing needed changing on =: the color that differed belongs to a border 0 pixels wide in both, so the audit was wrong to call it a visible difference. | Same colors, border and shadow |
| T1 | A passage in a document review shows the revision as soon as it is picked. Its panel stays open, with the pick, after a visit to another question. CANCEL puts back what was there, and only ACCEPT makes it a response. The simulation counts as attempted once every passage has a response. | Seen in the exam, with all six passages of its document review |
| T4 | A task counts as attempted, in Overview and in the skipped-questions warning, only when each of its response areas does. A table needs one response in any cell, a journal entry one response or a tick for no entry required, and a document review a response to every passage. | Seen in the exam: with two journal entries, answering one left the question unanswered |
| Icon | Increase Decimal shows .0 becoming .00 with the arrow pointing left, and Decrease Decimal .00 becoming .0 with the arrow pointing right. Before, the arrows pointed the other way. | Same arrows and digits as in the exam, drawn in the app's own style |
| Labels | "Conditional" on Home fits beside the scroll arrow at the usual window width, and so does "Show Detail" on Data, which the audit had missed. | Measured on all five tabs |
| Merging | The cells under a merged cell keep their values out of sight. Formulas still count them, and they show again when it is unmerged. The merged cell shows what its top-left cell holds, even when that is nothing. Its outline is drawn in the sheet's gridlines, and it moves along when cells are inserted or deleted beside it; before, it stayed behind and hid its own value. | See below |
| Circular formulas | A formula that includes its own cell, directly or through others, is worked out up to 1,000 times, so `=SUM(A1:A4)` in A4 over 10, 20 and 30 gives 60,000 instead of a plausible 60. It stops early once nothing changes by as much as 0.01. | Same totals and same settings in the exam, on a first calculation; see [Small differences](#small-differences) for what follows |

### Compared again on December 23

Several fixes were made while the sample test was not answering, from what had been recorded on December 22. It came back the same day, and each was then compared side by side. T1, T4, S14, C1, C2 and the circular totals held. These did not, or had gone unnoticed, and are fixed:

| Found | Now | Compared |
|---|---|---|
| With a merged cell over B2:C3, deleting row 3 deleted row 2 as well, with its values. Clearing or hiding a row or column beside a merged cell reached too far in the same way. | Only the rows or columns picked by their headings are changed. | 14 of 15 the same; in the other both refuse |
| Pasting one value onto a merged cell took it apart and filled every cell. | The merged cell stays and shows the value. Part of a merged cell cannot be cut, copied or replaced, and the app says so. | 11 of 11 |
| After Merge & Center, Enter left the cell. | Enter and Tab stay on it until another cell is picked. Tab and Enter also pass over merged cells as in the exam. | 22 of 22 |
| A merged cell stayed behind when only some of its cells moved. | It goes along with its first cell. | 5 of 7, both rare: which cell is selected after a delete, and two merged cells that would overlap |
| `=A1` over a date gave a number such as 45659. So did IF, IFERROR, INDEX and the lookups. | The date shows. `=A1+1` is a plain number, and so are DATEVALUE, TIMEVALUE and WORKDAY. NOW shows seconds, and TIME the day the exam counts from, 12/30/1899. | 119 of 123 formulas; the others are LET, TRANSPOSE, `=A1` over "Jan 2", and a cell off the sheet. Also, over a plain number that was given a date format afterwards, `=A1` shows a number in the exam and a date in the app |
| `=+A1` over a word gave `#VALUE!`. | A leading plus changes nothing, so the word shows. | In the count above |
| A loop with small steps, such as `=A1+0.001` in A1, went one round too far, to 0.002. | It stops after the first round, at 0.001. | 14 of 14 |
| The status bar showed dates as plain numbers (S13), the name box refused whole columns and rows (S12), and TAPE looked pressed while the tape was hidden (C3). | As described above. | As above |

For S17, SUM and the other everyday functions agree with the exam. These still differ over numbers held as text: IF, AND, OR and NOT on such a cell, the database functions (DSUM and the like), and rarely used array functions such as MMULT, TREND and SERIESSUM, where the app mostly gives `#VALUE!`.

For S19, a few rare cases still differ: dates compared with a word, where the exam uses the weekday's name; `"1/2"` without a year, which the exam takes for 2001; a wildcard after `<` or `>`; and AVERAGEIF with `<` over errors. The database functions follow another rule in the exam and were left as they are.

Two things in S5 are the exam's oddities, copied on purpose: 12/30, 1/30 goes on to 3/2 before 3/30, and "Item 1" filled upward gives Item 0, then Item 1 again. Fill > Series with AutoFill follows the same rules, so a single 5 now goes on 6, 7, 8 there, as in the exam.

### Removed on purpose

The exam has these and the app no longer does, because scratch work has little use for them: Cell Editors, Freeze Bottom Row and Freeze Last Column, the Headers dialog, Tag, SheetTab Position, and the TabStrip and NewTab switches. One Gridlines switch replaces the separate vertical and horizontal ones.

---

## 1. Calculator

Same in both: arithmetic, memory, tape, pasting (13 strings), copying, key positions (within half a pixel), colors, window size and position, closing on a question change, and keeping its numbers.

| ID | What happens | Exam | App | Matters | Where |
|---|---|---|---|---|---|
| C1 | An error is showing, such as after dividing by zero | 15 controls are greyed out: CLEAR TAPE, the memory keys, and every operator, square root, %, 1/x, ± and = | Nothing is greyed out. The keys do nothing in both, except that CLEAR TAPE still empties the tape in the app. | Medium: the only difference a candidate can see | `components/Calculator.tsx`, `exam.css` |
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
| S16 | Type 5.5% into a cell that already has Percent Style | The % is added as you type, so typing your own gives the text "5.5%%", which is not a number. Without a %, an entry counts as written: `.5` is 50%. | Divides whatever is typed by 100 |
| S17 | Type (500) into a cell with a number format, such as Accounting or Number | Stays text, though SUM still counts it as -500. Only an unformatted cell reads it as a number. | Reads it as -500 everywhere except percent cells |
| S18 | Type +1,234, with a plus sign and a comma | `#VALUE!` | Text |
| S19 | `=COUNTIF(A1:A6,">0")`, or SUMIF, COUNTIFS or SUMIFS, over cells that include a label or TRUE | Counts the label and TRUE as greater than any number, so a heading inside the range adds one | Counts only numbers, as Excel does |

For S5, S8 and S9 the app is often the friendlier of the two. I still suggest following the exam, because these are habits a candidate would carry into it.

### Small differences

- **Formulas the app refuses.** The exam accepts `=A1,A2`, `=SUM A1`, `=1,000+5` and similar slips and shows an error value. The app shows a message and keeps the cell open. Both refuse `=1+` and an extra bracket, and since the fix to S9 also empty brackets, as in `=SUM()`; the exam then moves on with the cell as it was. The exam also refuses too few or too many arguments, as in `=ROUND(1)`, where the app shows `#VALUE!`.
- **Circular formulas.** Both now work them out 1,000 times. The exam goes on from the value already there after every edit, in any cell, so the same total reads 60,000, then 120,000, then 180,000. The app starts from an empty cell each time and stays at 60,000. Correcting the formula gives 60 in both.
- **Off the sheet.** `=A201` gives 0 in the exam and `#REF!` in the app.
- **Dragging cells by the border.** With Shift, the exam makes room for the cells and pushes the others aside, while the app puts them over what is there. The exam cannot drag by a border that touches the headings; the app can. When a block is dropped diagonally onto a range it partly came from, the exam shrinks `SUM` to the moved part, and the app leaves the range as it was.
- **Keys.** After Ctrl+Page Up or Page Down, the exam loses the first thing typed unless a cell is clicked first; the app keeps it. An ordinary Chrome window uses those two keys for its own tabs and does not pass them on, to either program; in full screen (F11) it does. When Page Down is pressed twice to pick a cell for a formula, the exam measures the second page from the formula's own cell, the app from the cell picked. When a cell is picked and the sheet then changed, the next arrow key picks a cell on the new sheet in the app, while the exam keeps the first one. With a whole row selected by its heading, Shift+Home leaves it selected in the exam and selects one cell in the app. The exam can scroll past row 200, the app stops there.
- **Copying cells picked with Ctrl+click.** The exam pastes them all, the app only one.
- **Pasting an exhibit's table.** The values match. The exam drops commas and `$`; the app keeps them.
- **Find.** The exam has Find All; the app does not. With a merged cell in the way, Find Next in the exam also stops on the covered cell and never gets past it. The app goes on to the next match.
- **Name box.** After an entry the exam leaves it as typed, such as `A999`, until another cell is picked. The app shows the cell it went to.
- **Keys that do nothing in the exam but work in the app:** Ctrl+Enter, Alt+Down, Ctrl+Delete, Ctrl+Backspace.
- **Display.** Error values are centered in the app and left-aligned in the exam. Pointing at `########` shows the number only in the exam.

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
| **T4** | Answer one table of a task that has several, then open Overview or submit | Not seen in use. The page's script counts a question as attempted only when each of its response areas has a response. | The task counts as attempted after its first response in any table. | Small, but it changes the skipped-questions warning (`session.ts`) |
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
- The app's 1,899 unit tests passed at `6cfd028`, so none of them caught bugs S1 to S4. S2, S4 and S5 now have tests. S1 and S3 depend on clicks and focus, which the test suite cannot exercise, so they were checked only in a browser.
- The AICPA moves to a new exam platform on July 12, 2027. One AICPA presentation lists the on-screen calculator as removed and the spreadsheet as updated ([December 18 audit, section 8](calculator-spreadsheet-audit.md#8-the-2027-platform)). A new sample test is promised for spring 2027, so large investments in matching today's screens may be short-lived.
