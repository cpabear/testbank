# Audit: calculator and spreadsheet vs. the AICPA sample test (second pass)

- **Compared against:** AICPA sample test, AUD ([exams.aicpa.org/Driver.Web.V13/#/sample/AUD/](https://exams.aicpa.org/Driver.Web.V13/#/sample/AUD/)), Driver.Web.V13. The spreadsheet is SpreadJS 16.0.0 (MESCIUS/GrapeCity Designer) in an iframe. The calculator, exhibits and dialogs are jQuery UI dialogs.
- **App version:** `app/exam` as of `9dfe98b` (PR #8, "Slate" restyle). Nothing under `app/exam` has changed since. HEAD was `25ef4d7` during the audit; the newer commits only touch data.
- **Date:** December 18, 2026.
- **Method:** I drove both apps side by side in headless Chromium at 1920x1080 with Playwright. Key presses were raw Chrome DevTools Protocol key events, so modifiers and key codes match a real keyboard. I measured window positions, focus, clipboard contents and cell values from each page. The sample was loaded once and used as one candidate would use it, through testlets 1 to 4. The app ran from a local `react-router dev` server.
- **Scope:** what a candidate notices, or is tripped up by, when moving from the app to the exam. PR #8's look (Lucide icons, teal accent, restyled dialogs) is intentional. I report a visual difference only when it could cost time or keep a candidate from recognizing a command.
- **Status:** most findings are fixed in this PR; [section 10](#10-what-this-pr-changes) lists what changed and what was left as it is on purpose. Sections 1 to 9 describe the app before these fixes.
- **No screenshots are included.** This repository is public, and the comparison images show the AICPA sample test. Every number below comes from measurements in the browser.

The earlier audit is [aicpa-sample-audit.md](aicpa-sample-audit.md). Section 7 re-checks each of its findings.

---

## Summary

| Area | Verdict | What a candidate would notice |
|---|---|---|
| **Calculator** | **Same arithmetic, keys and paste parsing.** 60 key sequences (keyboard and mouse) and 24 paste strings gave identical displays, memory and tape. The window opens and reopens at (1475,150), 445x375, in both. | In the exam the calculator **closes every time you change questions**; the app keeps it open, and its Help says so. In the exam **Ctrl+V works only after you click the display**; otherwise the paste is ignored without a message. The app's Help says "Ctrl+C copies the display", but it does not, in the app or the exam. |
| **Spreadsheet window** | **Same default box and the same keep-or-clear rules.** Both open at (1160,390), 750x680, remember a moved or resized box, keep one workbook for the whole testlet, and start the next testlet blank. | The exam resizes from all four edges and corners; the app only from the bottom-right corner. In the app you can start typing as soon as the window opens; in the exam you must click a cell first. |
| **Spreadsheet, everyday use** | **Formula results agree.** 99 of 101 formulas give the same value, including every TVM and depreciation function asked about. Insert Row, fill handle, AutoSum, copy and paste of formulas, Comma Style and undo behave alike. | **The exam ignores F2, F4, Ctrl+A, Ctrl+B, Ctrl+I, Ctrl+U, Ctrl+D, Ctrl+R, Ctrl+H and Ctrl+G.** The app supports them all, and its Help teaches F2 and F4. Ctrl+End and Ctrl+arrow go to the edge of the sheet (row 200, column T) in the exam, but to the end of the data in the app. Insert Function opens a Function Arguments dialog in the exam; the app just types `=PMT(` into the cell. **Double-clicking a column edge does not fit the column in the app (a bug)**, though its Help says to. |
| **Moving data** | **Numeric response cells read input the same way.** 31 typed and pasted strings gave the same recorded value and formatted response. Copying a spreadsheet cell, or the calculator display, into a response cell gives the same result. | **The app's worst gap:** after you select text in an exhibit, the first Ctrl+V into the spreadsheet does nothing, and Ctrl+C in the spreadsheet or calculator copies the exhibit text instead. The exam's numeric popover opens on the right when there is room, so the row labels stay visible; the app's always opens on the left, over them. |
| **Help** | Same window (900,150, 1020x906). The topics cover similar ground. | The app's Help promises things the exam doesn't do: the calculator staying open, F2 and F4, Ctrl+C copying the display, and the double-click fit. It leaves out the exam's warnings: some hotkeys are disabled, and you should check what you paste. |
| **Focus** | After you close a tool, focus goes to the page body in both, so no keystrokes leak into a closed tool. | Tab is trapped on the TAPE button in the exam's calculator; in the app it walks through the keys. After a column resize the app loses focus, so Ctrl+Z does nothing until you click the grid. |
| **2027 platform** | A new "Cloud Driver" platform starts **July 12, 2027**, after a testing blackout from July 1 to 11. AICPA has promised a new sample test for **spring 2027**; none is available yet. | Only one AICPA presentation (Washington State Board of Accountancy, October 2026) lists **"Removal of on-line calculator"** and an **"Updated version of spreadsheet"**. AICPA's public candidate pages don't mention either. See section 8. |

### Top findings by importance

1. **M1 (High):** an exhibit text selection captures copy and paste. The first Ctrl+V into the spreadsheet after copying from an exhibit fails without a message.
2. **X1 (High):** the app supports hotkeys the exam disables (F2, F4, Ctrl+A/B/I/U/D/R/H/G), and its Help teaches F2 and F4. Candidates build habits that do nothing on exam day.
3. **K1 (Medium):** the exam closes the calculator on every question change. The app keeps it open, and its Help says it stays open.
4. **K2 (Medium):** in the exam, Ctrl+V into the calculator works only after clicking the display. In the app it works anywhere in the window.
5. **H1 (Medium):** the app's Help says "Ctrl+C copies the display". It doesn't, in either. A candidate who trusts the Help then pastes whatever was copied before.
6. **X2 (Medium):** Ctrl+End, Ctrl+arrow and Ctrl+Shift+arrow go to the edge of the sheet (A1:T200) in the exam, but to the end of the data in the app.
7. **X3 (Medium):** Insert Function then OK opens a Function Arguments dialog in the exam. The app types `=PMT(` into the cell.
8. **X4 (Medium, app bug):** double-clicking a column edge doesn't fit the column in the app, though its Help says to. It works in the exam.
9. **T1 (Low to medium, reopened):** the exam's numeric popover opens on the right when there is room. The app's always opens on the left, over the row labels.
10. **X5 (Low):** the status bar order is reversed (the exam shows Average, Count, Sum). With several separate ranges selected, the exam still shows totals; the app shows none.

---

## 1. Opening and arranging the tools

| ID | What the candidate does | Sample (exam) | App | How much it matters | Likely place in code |
|---|---|---|---|---|---|
| W1 | Opens the calculator, then the spreadsheet, for the first time | Calculator at (1475,150), 445x375. Spreadsheet at (1160,390), 750x680. | Same | None | |
| W2 | Moves or resizes them, closes them, reopens them | Calculator returns to (1475,150). Spreadsheet keeps the moved or resized box. | Same | None. C2 is fixed. | |
| W3 | Resizes the spreadsheet | Any of 4 edges or 4 corners (jQuery UI handles n, e, s, w, ne, se, sw, nw). It can be dragged or sized partly off-screen. | Bottom-right corner only (`.exam-window__sizer`), minimum 400x300, kept on-screen | **Low.** Widening to the left, or from the top edge, is a habit that won't carry over to the app. | `spreadsheet/ui/SpreadsheetWindow.tsx` (one sizer; clamp at line 90) |
| W4 | Drags the calculator toward the screen edge | Stops at x 1831, y 1005 | Stops at x 1840, y 1055 | None | `components/FloatingWindow.tsx` |
| W5 | Moves to another question in the same testlet (arrows, question number, Overview) | **The calculator closes.** Its display, memory and tape are kept, and come back when reopened. The spreadsheet stays open. | The calculator stays open. The app's Help says "It stays open, and keeps its numbers, as you move between questions". | **Medium (K1).** Every question change in the exam costs a click to reopen the calculator. A candidate used to the app will look for a window that has closed. | `ExamShell.tsx` (`goTo`; `calculatorOpen` is only cleared on submit, line 102) |
| W6 | Submits a testlet | Both tools close. The next testlet starts with a blank calculator (display, memory and tape) and a blank workbook. | Same | None | `ExamShell.tsx` (`toolsKey = testletIndex`) |
| W7 | Uses the spreadsheet in both simulations of a testlet | One workbook is shared by every simulation in the testlet. The exam's Help says so. | Same | None | |
| W8 | Has exhibits, the calculator and the spreadsheet open, and clicks each in turn | Each dialog has its own z-index. The one clicked comes to the front, and the others keep their order. | One "front" window (z 31). Every other tool sits at z 30, so DOM order decides which of two overlapping tools shows. Exhibits are at 20, or 32 when in front. | **Low.** It only matters when the calculator and spreadsheet overlap after an exhibit was clicked. | `ExamShell.tsx` (`frontWindow`), exam CSS z values |
| W9 | Hides and shows the calculator tape, then closes and reopens the calculator | The tape stays hidden (dialog 220 wide) | The tape shows again (445 wide) | **Low.** One extra click. | `components/Calculator.tsx` line 77: `tapeOpen` is local state, lost when the window unmounts |
| W10 | Opens or reopens the spreadsheet and starts typing | Focus is on the dialog. Keys do nothing until a cell is clicked. | The grid has focus, so typing goes into the active cell straight away | **Low.** The app is more forgiving. A candidate may type into nothing on exam day. | `components/FloatingWindow.tsx` (focus on open) |
| W11 | Looks at the ribbon at the default 750 px width | The Editing group (Sum, Fill, Clear, Sort & Filter, Find) is cut off. It is reached with the ribbon's scroll arrow or by widening the window. | Same (scroll arrows on both sides) | None | |

## 2. Calculator

| ID | What the candidate does | Sample (exam) | App | How much it matters | Likely place in code |
|---|---|---|---|---|---|
| K0 | Keys calculations with the keyboard and mouse: chains, %, square root, 1/x, +/-, memory keys, CE, C, Backspace, Delete, Esc, divide by zero, overflow, long numbers | 60 sequences recorded | **0 of 60 differ** in display, memory or tape | None. The engine matches. | |
| K1 | Changes question with the calculator open | Calculator closes (see W5) | Stays open | **Medium** (see W5) | `ExamShell.tsx` |
| K2 | Copies a number, then presses Ctrl+V with the calculator open | **Pasted only if the display box has focus** (the candidate clicked the display). When focus is on TAPE (the default after opening), a key, or the title bar, the paste is ignored without a message. | Pasted whenever focus is anywhere in the calculator window | **Medium.** In the app, pasting works every time. On exam day the same habit silently does nothing, and the candidate may then compute with the old display value. | `components/Calculator.tsx` lines 103-111 (document paste listener, `focused()` is the whole window) |
| K3 | Pastes various strings with the display focused | 24 strings tested, e.g. `1,234.50` works; `$1,234`, `(1,234)`, `12%`, `abc` and tab-separated text show Paste Error; `" 42 "` and `+7` are accepted; `1e3` and 15 digits give Overflow Error | Identical in all 24 | None. The earlier "known gap" for `+7` is gone: both now give 14 for `+7` x 2 =. | |
| K4 | Selects the display text and copies it | Clicking the display and pressing Ctrl+A selects only the display text; Ctrl+C then copies `3,703.5`. Double-click and triple-click selection copy too. | Ctrl+A selects the whole page. Double-click works. Triple-click copies the number with a trailing newline (harmless when pasted into a response). | **Low.** The exam's Ctrl+A route doesn't work in the app. | `components/Calculator.tsx` (the display is an `<output>`, not a focusable input) |
| K5 | Presses Ctrl+C with nothing selected | Clipboard unchanged | Clipboard unchanged | None in behavior, but see **H1**: the app's Help says otherwise | `components/HelpWindow.tsx` |
| K6 | Presses Tab in the calculator | Focus stays on TAPE (Tab is trapped) | Focus walks through x, TAPE, CLEAR TAPE, MC, MR, MS... Enter still means "=" even with a key focused. | **Low** | `components/Calculator.tsx` |
| K7 | Points at a key | The `title` tooltips match the sample's wording (C1 fixed) | Same | None | |
| K8 | Opens the calculator and types at once | Focus on TAPE; digits and Enter work | Focus on the window; digits and Enter work | None | |

## 3. Spreadsheet, everyday use

### 3a. Typing entries

36 typed entries compared by display, ISNUMBER and `=cell*2`. Differences in `########` against wider text come from the test harness, because SpreadJS `getText` ignores column width. Those are not listed.

| ID | What the candidate types | Sample (exam) | App | How much it matters | Likely place in code |
|---|---|---|---|---|---|
| E1 | `(1,234)` or `($1,234)` | Number shown as `-1,234` (comma kept) | Number shown as `-1234` | **Low.** Same value, different display. | `spreadsheet/engine/input.ts` |
| E2 | `-1,234` (open since the earlier audit) | `#VALUE!` | Left-aligned text `-1,234` | **Low to medium.** In both it isn't a number, but the exam makes that obvious with an error. In the app it looks like a number until a SUM ignores it. | `spreadsheet/engine/input.ts` |
| E3 | `-$1,234` and `-(1,234)` | `#NAME?` and `#VALUE!` | Text | **Low.** Same as E2. | `spreadsheet/engine/input.ts` |
| E4 | `$-1,234` | `($1,234)` in black | `($1,234)` in **red** | **Low.** The app's currency formats carry `[Red]`. | `spreadsheet/engine/input.ts` lines 21-22 (`CURRENCY_WHOLE`, `CURRENCY_CENTS`) |
| E5 | `15-Mar-26` | A date (3/15/2026) | Text | **Low** | `spreadsheet/engine/input.ts` (date patterns) |
| E6 | `1/2`, `1 1/2`, `3/15`, then uses the cell in arithmetic | Text, but arithmetic coerces it to a date serial (`=A1*2` gives 73786). TEXT() and arithmetic also coerce text such as `1-Jan` and `Dec-2025`. | Text, and arithmetic gives `#VALUE!` | **Low.** Neither treats it as a fraction. The app's error is safer. | formula engine, text-to-number coercion |
| E7 | `$1,234`, `12%`, `1,234.5`, `1.5E3`, `.5`, `'123`, `10:30`, `$ 1,234`, `50 %`, `$.5`, `+5`, `(1234)`, other dates | Same in both | | None | |

### 3b. Formulas and functions

| ID | What the candidate does | Sample (exam) | App | How much it matters | Likely place in code |
|---|---|---|---|---|---|
| F0 | Enters 101 formulas: SUM, AVERAGE, ROUND (halves, negatives, -2 digits), IF, PV, FV, PMT, NPV, IRR, RATE, NPER, SLN, DDB, VDB, SYD, IPMT, PPMT, CUMIPMT, MIRR, XNPV, XIRR, EFFECT, NOMINAL, PRICE, YIELD, dates, lookups, errors | | 99 of 101 give the same value | None | |
| F1 | `=PMT(0.05,0,100)` (zero periods) | `#DIV/0!` | `#NUM!` | **Low.** An error either way. | formula engine, PMT |
| F2 | `=SUM(A1:A4,"x")` | 4000 (text argument ignored) | `#VALUE!` | **Low** | formula engine, SUM argument coercion |
| F3 | AutoSum (Home tab, Sum) under a column of numbers | `=Sum(A1:A4)` in Edit mode; Enter gives 1000 | `=SUM(A1:A4)` in Enter mode; Enter gives 1000 | None | |
| F4 | Insert Function (fx button), picks PMT, OK | **A "Function Arguments" dialog opens**, with boxes for rate, nper, pval, fval and type, each with a range picker, the description, "Formula = PMT()", and OK and Cancel | `=PMT(` is typed into the cell, with the argument tip | **Medium (X3).** Candidates who learn TVM functions through the dialog in the exam meet a screen the app never showed. Those who practice in the app type the arguments, which also works in the exam. | `spreadsheet/ui/FormulaBar.tsx` line 84, `Ribbon.tsx` around line 847 (Insert Function); no Function Arguments dialog exists |
| F5 | Looks at the Insert Function categories | Includes Engineering and Web | No Engineering or Web | **Low.** Those functions are not exam content. | `spreadsheet/ui` Insert Function dialog |
| F6 | Reads argument names | `PMT(rate,nper,pval,fval,type)` | `PMT(rate, nper, pv, [fv], [type])` | None (cosmetic) | |

### 3c. Keys, selection and editing

| ID | What the candidate does | Sample (exam) | App | How much it matters | Likely place in code |
|---|---|---|---|---|---|
| X1 | Presses **F2** to edit, **F4** to anchor a reference ($A$1) | **Nothing.** F2 doesn't enter edit mode (status stays Ready). F4 does nothing in Enter mode, in Edit mode, or in the formula bar. The exam's Help: "For security reasons, certain features, including some hotkeys, have been disabled." | Both work, and the app's Help teaches them: "Press F2, or double-click, to edit a cell... F4 switches a reference between relative and absolute" | **High.** These habits fail without any message on exam day. A candidate who expects F4 must stop and type `$` signs by hand. | `spreadsheet/ui/Spreadsheet.tsx` lines 432 (F4) and 658 (F2); `components/HelpWindow.tsx` |
| X1b | Presses Ctrl+A, Ctrl+B, Ctrl+I, Ctrl+U, Ctrl+D (fill down), Ctrl+R (fill right), Ctrl+H, Ctrl+G | Nothing (tested one at a time) | All work: select all, bold, italic, underline, fill down, fill right, Replace, Go To | **Medium.** Ctrl+D and Ctrl+R are the ones that matter. In the exam, use the fill handle or Home, Fill instead. | `spreadsheet/ui/Spreadsheet.tsx` lines 609-627 |
| X1c | Ctrl+Enter after typing in a range | The editor stays open and nothing is entered | Commits to the active cell only | **Low** | `spreadsheet/ui/Spreadsheet.tsx` |
| X1d | Ctrl+F | "Find and Replace" dialog with Find and Replace tabs, Find All, Find Next, Option >> and Close | "Find" dialog (Find what, Match case, Match entire cell contents, Find Next, Close). Replace is a separate dialog (Ctrl+H or the Find menu). No Find All. | **Low** | `spreadsheet/ui/dialogs.tsx` (`FindDialog`) |
| X2 | Ctrl+End; Ctrl+Down, Ctrl+Right; Ctrl+Shift+Down to select a column of data | The sheet is A1:T200. **Ctrl+End goes to T200, Ctrl+Down from A1 to A200** (with data in A1:A4), and Ctrl+Shift+Down selects through row 200. | Ctrl+End goes to the last used cell; Ctrl+Down stops at the end of the data (A4) | **Medium.** A candidate who selects or picks a column of data with Ctrl+Shift+Down in the app gets rows down to 200 in the exam, including anything below the data (for example, a total under a blank row, which a SUM built this way then double-counts). Copying such a range also copies 200 rows. | `spreadsheet/ui/Spreadsheet.tsx` line 643 (`lastCell`), `move(..., ctrl)` |
| X2b | Ctrl+Home, arrows, Tab then Enter, Esc, Backspace, Delete, Alt+Enter, typing then an arrow, Shift+Space and Ctrl+Space | Same in both. (Shift+Space types a space in both; neither selects the row.) | | None | |
| X2c | Shift+click and arrow keys while picking a formula range; Ctrl+click separate ranges | `=SUM(A1:A4` from Shift+click (S1 fixed); the rest the same | Same | None | |
| X4 | **Double-clicks the edge of a column heading** to fit a `########` column | Column fits (62 to 89 px) | **Nothing happens.** The heading strip takes pointer capture on pointerdown, so `dblclick` reaches `.ss-heads--col`, never the grip's `onDoubleClick`. The app's Help says "double-click that edge to fit it". | **Medium (app bug).** The app's Help tells candidates to do it. Workarounds: drag the edge, or Home, Format, AutoFit Column Width. | `spreadsheet/ui/Grid.tsx` line 1091 (`setPointerCapture` in `onHeaderDown`) and line 1195 (grip `onDoubleClick`). The row grips have the same problem. |
| X4b | Drags a column edge, then presses Ctrl+Z | The resize is undone | Nothing happens, because focus left the grid during the drag. Undo works after clicking a cell. | **Low** | `spreadsheet/ui/Grid.tsx` `onHeaderDown` (no `viewport.focus()` on the grip branch) |
| X6 | Right-clicks a row heading, Insert, then undo | Same menu (Insert, Delete, Clear Contents, Format Cells..., Tag..., Row Height..., Hide, Unhide..., Headers...). `=SUM(A1:A4)` becomes `=SUM(A1:A5)`; undo restores it. | Same | None | |
| X7 | Drags the fill handle; copies a formula cell and pastes it | Relative references adjust | Same | None | |
| X8 | Comma Style on A1:A4 | ` 100.00 ` (Accounting) | Same | None | |

### 3d. Status bar

| ID | What the candidate does | Sample (exam) | App | How much it matters | Likely place in code |
|---|---|---|---|---|---|
| X5 | Selects numbers and reads the status bar | Left to right: **Average, Count, Sum**, in the cells' format (`Average:  250.00  Count: 4  Sum:  1,000.00`) | **Sum, Count, Average**, in the cells' format. The earlier audit's "fixed, in the sample's order (Sum, Count, Average)" is wrong; the sample's own measurement in that audit shows Average first. | **Low.** A candidate reading the first number on the left gets the average in the exam and the sum in the app. | `spreadsheet/ui/StatusBar.tsx` lines 36-38 |
| X5b | Selects separate ranges with Ctrl+click | Totals across all the ranges | Status bar blank | **Low** | `spreadsheet/ui/StatusBar.tsx` (totals computed for a single range only) |

## 4. Moving data between exhibits, tools and response cells

| ID | What the candidate does | Sample (exam) | App | How much it matters | Likely place in code |
|---|---|---|---|---|---|
| M1 | Drag-selects a table in an exhibit, Ctrl+C, clicks a spreadsheet cell, Ctrl+V | Pastes. Exhibits and the spreadsheet are in separate iframes, each with its own selection. | **The first Ctrl+V does nothing, with no message.** Clicking the grid doesn't clear the exhibit's text selection (the grid is `user-select: none` and is focused from code), so Chrome sends the paste event to the exhibit's `<th>`. The spreadsheet's React `onPaste` never runs. Reproduced twice; the event trace shows `paste` on `TH`. While that selection remains: **Ctrl+C on a spreadsheet cell copies nothing new**, and **Ctrl+C in the calculator copies the exhibit text** ("Alder Outfitters") instead of the number. Calculator paste still works. | **High.** This is the exam's main data path (exhibit to spreadsheet). A candidate may conclude that pasting doesn't work, or carry a stale clipboard into a response cell. | `spreadsheet/ui/Grid.tsx` `onPointerDown` around line 998 (focus without clearing `window.getSelection()`); `spreadsheet/ui/Spreadsheet.tsx` lines 682-716 (copy and paste handled only as React events on the spreadsheet root) |
| M2 | Pastes an exhibit table into the spreadsheet | Chrome's text/plain for the table is one cell per line (`\n\n`), but SpreadJS uses the text/html. The result is a proper grid with numbers parsed (`5,461,000` becomes 5461000, shown unformatted; `(456,250)` becomes -456250). Empty table cells become a one-space text `" "`, and bold and Times-style fonts carry over. | Tab-separated text/plain is split into columns; `$182,400` becomes a number. No formatting carries over, and empty cells stay empty. | **Low.** Both give a usable grid. In the exam, `=B2+C2` over a pasted blank gives `#VALUE!` because of the `" "` text, and the exam's Help advises checking pasted results. | `spreadsheet/ui/Spreadsheet.tsx` `onPaste` (text/plain only) |
| M3 | Copies spreadsheet cells | Clipboard text/plain is the shown text plus a trailing newline (`$1,234.50\n`), with 15 significant digits for General (`333.333333333333`). text/html is also written. | Shown text, no trailing newline, 10 significant digits (`333.3333333`). text/plain only. | **Low.** Responses round the same way (see M4). Pasted into the calculator, `=1/3*1000` gives 333.333333333 in the exam and 333.3333333 in the app. | `spreadsheet/ui/Spreadsheet.tsx` `onCopy` (`shownText`) |
| M4 | Types or pastes into a numeric response cell (AUD testlet 4, TBS 1, whole dollars): `1234`, `$1,234.50`, `(500)`, `-1,234`, `12%`, `1234567890`, 15 digits, `abc`, `--5`, `5-3`, `(500`, `1.5`, `0.333`, `1,2,3`, `" 42"`, `1e3`, `$ (2,500.00)`, `-0`, a multi-cell copy `$1,234.50<tab>abc<newline>-500...`, `0.333333333333333<newline>` and 20 digits | Recorded values: 1,234; 1,235; (500); (1,234); 12; 123,456,789; 123,456,789; 0; 0; 5; 500; 2; 0; 123; 42; 13; (2,500); 0. The multi-cell paste becomes `$1,234.50<tab>abc -` (15 characters) and records 1,235. | **Identical values in all 31 cases** | None. T2 and T3 are fixed. | |
| M5 | Copies a spreadsheet cell (`$1,234.50`, `=1/3*1000`, `(500)`, `=-2500/3`, `12%`, or A1:A3), clicks a numeric cell, Ctrl+V | 1,235; 333; (500); (833); 12; 1,235 (A1:A3 becomes `$1,234.50 333.3`) | Same values | None | |
| M6 | Reads the formatted response in the same cell | `$1,234`, `($500)`. The accepted cell shows `$1,234`. | `1,234`, `(500)`: the app's sample data uses plain style for every amount | **Low.** This is item-specific in the exam: the earlier audit saw plain numbers in another AUD item. So T4 is "changed": the exam uses `$` in some items and not others. | `app/data/simulations.ts` (`AMOUNT` format) |
| T1 | Clicks a numeric response cell | The popover opens on the **right** when there are more than 235 px between the cell and the right edge of the scrolling response area (and more than 40 px above and below). Otherwise it opens on the left, then on top, then below. Rule from the sample's `NumericEntryHomeDirective.setPopoverPlacement` (`widthBoundary=235`, `adjacentTopBoundary=40`, `heightBoundary=115`). In AUD testlet 4, TBS 1, column B: `popover right` at (674,571), 220x123. | **Always on the left** (`exam-numeric--left`). In the app's AUD testlet 4, TBS 1, column B, it sits at (96,573), 220x120, over the column A account names. | **Low to medium.** In the app the popover hides the row label the candidate is answering. In the exam it doesn't. The earlier "fix" (always left) only matched cells near the right edge. | `simulation/NumericPopover.tsx` (class `exam-numeric--left`), `simulation/simulation.css` |
| M7 | Pastes a currency-formatted spreadsheet value into the calculator | `$1,234.50` gives Paste Error | Same | None (same trap in both; neither Help mentions it) | |
| M8 | Journal entry amounts | Not tested in the exam (AUD has no journal entry). The earlier audit measured the FAR journal entry layout. | Uses the same `NumberCell` and `NumericPopover` as M4 | Expected to match M4 | `simulation/JournalEntry.tsx` |

## 5. Help for the tools

| ID | Topic | Sample (exam) Help | App Help | How much it matters | Likely place in code |
|---|---|---|---|---|---|
| H1 | Calculator copy | "Use the following shortcut keys to cut or copy values from the calculator and paste it into a response area or the spreadsheet tool. Cut: Ctrl-X, Copy: Ctrl-C, Paste: Ctrl-V" | "Ctrl+C copies the display." In fact, as in the exam, Ctrl+C copies only selected text. | **Medium.** A candidate who trusts the Help pastes a stale number into a response. | `components/HelpWindow.tsx` (Calculator topic) |
| H2 | Calculator across questions | "Information within the tape of the calculator will be automatically saved as you open and close the calculator, and when navigating between questions." It doesn't say the calculator closes. | "It stays open, and keeps its numbers, as you move between questions." True for the app, false for the exam (W5). | **Medium**, together with W5 | `components/HelpWindow.tsx` |
| H3 | Calculator paste | Doesn't say the display must be clicked first | "Ctrl+V pastes a number into the display" | **Low**, together with K2 | `components/HelpWindow.tsx` |
| H4 | Spreadsheet hotkeys | "For security reasons, certain features, including some hotkeys, have been disabled." | Teaches F2 and F4. No mention that the exam disables hotkeys. | **High**, together with X1 | `components/HelpWindow.tsx` (Spreadsheet topic) |
| H5 | Spreadsheet window | "can be moved and can be resized. It is not confined to the workspace on the right..." | "Drag it by its title bar to move it, and by its lower right corner to resize it." Accurate for the app. | **Low** (W3) | |
| H6 | Copying into the spreadsheet | "Cut, Copy and Paste functions are only available using Ctrl-X, Ctrl-C and Ctrl-V..." and "inspect the results of your paste... If information is missing, highlight a smaller amount of information and copy tables independently of surrounding text." | Only "Ctrl+C, Ctrl+X and Ctrl+V copy, cut and paste" | **Low to medium.** The exam's advice would also have helped with M1. | `components/HelpWindow.tsx` |
| H7 | Fitting a column | Not mentioned | "double-click that edge to fit it". Broken in the app (X4). | **Medium**, together with X4 | `spreadsheet/ui/Grid.tsx` |
| H8 | Numeric entry | "Any character other than 0-9, a decimal point, a minus sign before a number, and parentheses enclosing a number will be discarded automatically... rounded to the nearest whole number"; paste with Ctrl-V; percentages are not converted | Behavior matches (M4) | None in behavior. The app's TBS Help wasn't compared word for word. | |
| H9 | Tabs listed | INSERT tab exists | The Help's tab list leaves out Insert (the tab exists in the app, with Table) | None | |

## 6. Accessibility and focus

| ID | What the candidate does | Sample (exam) | App | How much it matters |
|---|---|---|---|---|
| A1 | Closes the spreadsheet with Save & Close, or the calculator with its x button or the toolbar | Focus goes to the page body. Typing then does nothing. | Same | None |
| A2 | Tabs inside the calculator | Trapped on TAPE | Moves through the controls (K6) | Low |
| A3 | Opens Help | Help window at (900,150), 1020x906 | Same. Esc doesn't close it in the app. | Not compared for Esc in the exam |
| A4 | Toolbar tooltips | "Click to open the calculator", "Click to open spreadsheet", "Click to open testlet overview", "Click to open help" | No `title` tooltips on the tool buttons (`aria-pressed` only) | Low. The labels are the same words. (`components/Toolbar.tsx`) |
| A5 | Keystroke leakage between tools | Each tool takes keys only when focused | Same: the calculator's document listeners check focus; the spreadsheet handles keys on its own root | None, except clipboard events with an exhibit selection (M1) |

---

## 7. The earlier audit's findings, re-checked

"Fixed" means re-measured in this pass and now matching. "Not re-measured" means outside this pass's tools focus, or unchanged code that I didn't drive again.

| ID | Earlier finding | Status now | Evidence |
|---|---|---|---|
| C1 | No hover tooltips on calculator keys | **Fixed** | Keys have the sample's `title` text |
| C2 | Calculator kept its dragged position on reopen | **Fixed** | Both reopen at (1475,150) |
| C3 | Paste of `" 42 "` and `+7` | **Matches** | 24 paste strings identical. The sample's old `+7` defect is gone: both give 14. |
| C4 | Ctrl+C copied the display whenever the calculator had focus | **Fixed (follows the sample)**, but the Help still says otherwise | H1 |
| C5 | Dragging the calculator off-screen | **Matches closely** | Sample stops at (1831,1005), app at (1840,1055) |
| C6 | Initial focus (TAPE vs. window body) | **Open, low** | Matters only for Tab (K6) |
| S1 | Shift+click while picking a range replaced the reference | **Fixed** | `=SUM(A1:A4` in both |
| S2-S4 | Picked-range look, editing border, autocomplete | **Changed by PR #8** (teal accent). Intentional and not re-measured. | |
| S5 | No scrollbars | **Not a gap** | The app draws `.ss-bar` scrollbars (`overflow: scroll`); headless Chromium hides them |
| S6 | Status bar unformatted | **Format fixed; order still reversed** | X5. The update note's "sample's order (Sum, Count, Average)" is wrong. |
| S7 | Number format box names | Not re-measured | |
| S8 | Format Cells position | Not re-measured | |
| S9 | Fill, Series... | Not re-measured (added in PR #7) | |
| S10, S11 | Format Table and Cell Styles galleries | Not re-measured | |
| S12 | Range Template | Not built (README) | |
| T1 | Popover side | **Reopened** | The sample picks the side from the space available (section 4, T1). The app always uses the left. |
| T2, T3 | Numeric entry digits and invalid input | **Fixed** | 31 strings identical (M4) |
| T4 | `$` in numeric cells | **Changed** | Item-specific in the exam (M6) |
| T5, T6, T8, T9 | Tile layout, Reset wording, MCQ spacing, tab marks | Not re-measured (outside the tools focus) | |
| T7 | Exhibits dragged off-screen | Not re-measured | |
| T10 | No break screen | **Intentional** | The app's AUD practice test has no break screen |
| Known gap | Typing `-1,000` gives text (sample `#VALUE!`) | **Open** | E2 |
| Known gap | Pasting `+7` into the calculator | **Closed** | The sample now gives 14 too |
| Known gap | COUNTIF over text | Not re-tested | |

---

## 8. The 2027 platform

### What has been announced (as of December 18, 2026)

| Date | Source | What it says about the calculator, spreadsheet, screens and sample test |
|---|---|---|
| August 19, 2026 | AICPA, "CPA Exam user interface changes coming in 2027" | The exam moves to a new technology delivery platform from July 2027, with user interface changes. No testing **July 1 to 11, 2027**; testing resumes **July 12, 2027**. Score release timing is adjusted for 12 months. Nothing specific about the calculator, the spreadsheet or a sample test. |
| August 31, 2026 | AICPA, "CPA Exam UI changes: what candidates need to know" | Same dates. Candidates may see "changes to navigation, accessibility features, or screen layout". No tool details. |
| October 2026 | Washington State Board of Accountancy, "CPA Pipeline and CPA Exam Update" slides, presented by AICPA's VP of CPA Examination and Pipeline | Slide 34: "CPA Exam Cloud Driver Coming in July 2027" (a cloud-native web app replacing the current drivers, built for WCAG compliance). Slide 38, "Candidate Impact: User Experience & Interface": "User interface changes related to WCAG and Screen Reader compliance include: Added ability to Zoom in and out on the screen; Compliant timer added; **Removal of on-line calculator**". "Other user interface updates: **Updated version of spreadsheet**; Break option screens simplified; **Same layout for all question types (more real estate for exhibit organization)**; Candidate attendance confirmation email replaces print version". Slide 39: "Testing will not be available July 1 through July 11, 2017" (the year is a typo for 2027); "Testing will resume July 12, 2027". Slides 40-41: recalibration, with score release delays from 2027 Q3 to 2028 Q2. For 2027 Q3, Core sections test July 12 to September 30 with scores around October 18; Discipline sections test July 12 to August 12 with scores around September 27. |
| September 1, 2026 | Idaho DOPL news release | Same blackout and resume dates |
| September 4, 2026 | The Accountant Times | No screen tour published. Candidates shouldn't assume old tutorials show the 2027 screens. |
| September 10, 2026 | Becker blog | The AICPA "hasn't released detailed specifics on the new navigation or screen layout". Same dates. |
| December 1, 2026 | AICPA, "CPA Exam platform transition: what candidates need to know" | "While candidates will see a refreshed interface, these changes will not impact the content outlined in the CPA Exam Blueprints." "That's why a **sample test will be available in spring 2027**." "The sample test will give candidates an opportunity to become familiar with the updated interface before sitting for an exam." Access details to come. |
| December 7, 2026 | Miles Education blog | No screenshots or calculator or spreadsheet details yet. Updated sample test expected in spring 2027. |
| Undated (checked December 2026) | NASBA CPA Exam FAQ; Gleim | New platform with interface changes; no exams July 1 to 11, 2027. Gleim: "adjustments to navigation, screen layout, and accessibility features". |

**Facts and gaps:**
- **Calculator:** only the Washington State Board deck says the on-line calculator will be removed. No AICPA candidate-facing page I found confirms it or explains what replaces it (for example, the spreadsheet only, or an operating-system calculator).
- **Spreadsheet:** "Updated version of spreadsheet" (same deck). No version, vendor or feature list.
- **TBS screens:** "Same layout for all question types (more real estate for exhibit organization)", zoom, and an accessible timer (same deck). No screenshots.
- **Sample test:** promised by the AICPA for spring 2027. As of December 18, 2026 none is available, and the current sample test (Driver.Web.V13, used for this audit) still shows the calculator.
- Until July 1, 2027, candidates test on the current platform, with the calculator and SpreadJS 16 spreadsheet that this audit compares against.

### Recommendations (no code changed)

1. **Keep the calculator.** Candidates testing before July 1, 2027 will have it, and the app's calculator matches the current exam (K0, K3).
2. **Add a short Help note now**, in the Calculator topic and on the test start screen. For example: "From July 12, 2027 the CPA Exam moves to a new platform. An AICPA presentation (October 2026) lists removal of the on-line calculator and an updated spreadsheet. AICPA says a sample test of the new interface will be available in spring 2027. If you test after July 11, 2027, practice your calculations in the spreadsheet." Cite the AICPA page, not the slide deck, as the primary source, and call the calculator removal "announced in an AICPA presentation".
3. **Offer an optional "2027 platform" practice setting**, for candidates who say they will test on or after July 12, 2027. For now it should only hide the calculator button. Don't imitate other 2027 screens (layout, zoom, timer) until the spring 2027 sample test shows them.
4. **Re-run this audit when the 2027 sample test is released.** Then decide whether the "2027 platform" setting needs layout changes, and whether the spreadsheet update changes any finding in section 3.

### Suggested order of fixes for the current exam (findings above)

1. M1: clear the document selection when the grid is pressed, or handle copy and paste for the focused spreadsheet at document level.
2. X1, H4: decide whether to match the exam (ignore F2, F4, Ctrl+A/B/I/U/D/R/H/G) or keep them with a Help warning that the exam disables them. Either way, stop teaching F2 and F4 as exam features.
3. K1, H2: close the calculator on question change, keeping its state, and update the Help.
4. H1: change "Ctrl+C copies the display" to "select the display, then Ctrl+C".
5. K2: accept Ctrl+V only when the display has been clicked, or keep the app's behavior and say in Help that the exam needs a click on the display first.
6. X4, X4b: let the column and row grips get the double-click (skip pointer capture for grip presses, or detect the double-click in `onHeaderDown`), and focus the grid after a resize.
7. X2: make Ctrl+End and Ctrl+arrow go to the sheet edge, as the exam's 200x20 sheet does, or note the difference in Help.
8. X3: add a Function Arguments dialog after Insert Function, OK.
9. T1: use the sample's placement rule for the numeric popover.
10. X5, W9, W3, E1 to E5: low-priority matches.

---

## 9. What I couldn't test, and why

- **The 2027 platform.** No sample test exists yet; AICPA promises one for spring 2027.
- **Other sections' sample tests.** Only the AUD sample was used, to avoid repeated loads. FAR, REG, BAR, ISC and TCP use the same driver, but their items (for example, journal entries and numeric cells with decimals) weren't checked in this pass.
- **Journal entry amounts in the exam (M8).** AUD has none. The app uses the same numeric control, so I expect M4 to hold.
- **Numeric cells with decimals or percentages.** The AUD items used here only had whole-dollar cells.
- **Real hardware and operating systems.** Everything ran in headless Chromium on Linux: no native scrollbars, no macOS Cmd shortcuts, no clipboard managers, no screen readers, no touch, and no browser zoom. The exam runs on Prometric workstations with their own browser shell.
- **Sort, filter, multiple sheets, Format Cells position, Fill Series and the Cell Styles gallery** weren't re-measured. They weren't changed in `app/exam` since the earlier audit, apart from PR #8's styling.
- **COUNTIF over text**, an earlier known gap, wasn't re-tested.
- **Exam behavior is inferred only from the sample test.** The live exam may differ in small ways, as the sample's own Help warns that some features are disabled "for security reasons".

## 10. What this PR changes

Each fix was checked with the unit tests (1,899 pass), the type check, and a browser sweep of all 420 simulations and 1,599 exhibit windows with no console errors. M1, K1, K2 and X2 were also re-driven in a browser by hand.

### Fixed

| ID | Now |
|---|---|
| M1 | Pressing the spreadsheet, the calculator or another tool window clears a text selection outside it, so the first Ctrl+V after copying from an exhibit pastes. |
| X1, X1b, X1c, H4 | F2, F4, Shift+F2, Ctrl+A/B/I/U/D/R/H/G and Ctrl+Enter do nothing in the grid, as in the exam. Ctrl+A still selects the text of a cell being edited. Help says some hotkeys are disabled, and tells candidates to double-click to edit and type the `$` signs. |
| K1, W5, H2 | The calculator closes when the question changes. Its display, memory and tape are kept until the testlet is submitted. |
| K2, H3 | Ctrl+V reaches the calculator only when its display has focus. |
| K4, H1 | The display is a read-only text box: click it and press Ctrl+A to select the number, then Ctrl+C. Help says so. |
| W9 | Hiding the tape is remembered when the calculator is closed and reopened. |
| X2 | Ctrl+arrow, Ctrl+Shift+arrow and Ctrl+End go to the edge of the sheet (A1:T200), or to the last row or column that shows. Help says so. |
| X3, F4 | Insert Function, OK opens a Function Arguments dialog with a box for each argument, a range picker, the argument's description and a live result. |
| X4, X4b, H7 | Double-clicking a column or row heading edge fits it. Focus returns to the grid after a resize, so Ctrl+Z undoes it. |
| X5, X5b | The status bar reads Average, Count, Sum, and totals every range of a Ctrl+click selection. |
| T1 | The numeric popover uses the exam's placement rule: right when there is room, then left, top, bottom. |
| W3, H5 | The spreadsheet resizes from any edge or corner. |
| W8 | Every window keeps its own place in the stacking order: the one clicked comes to the front and the others keep their order. |
| W10 | Opening the spreadsheet focuses the window, not the grid: keys do nothing until a cell is clicked. |
| E1 | `(1,234)` and `($1,234)` keep the thousands separator. |
| E2, E3 | `-1,234`, `-$1,234` and `-(1,234)` are read as formulas, giving `#VALUE!` or `#NAME?` as in the exam, not text that looks like a number. |
| E4 | Typed currency shows negatives in black brackets, not red. |
| E5 | `15-Mar-26` is a date. |
| F1 | `=PMT(rate,0,pv)` gives `#DIV/0!`. |
| F2 | SUM leaves out text given straight to it: `=SUM(A1:A4,"x")` adds A1:A4. |
| M3 | Copied cells carry 15 significant digits, as the exam's do. |
| H6, H9 | Help advises checking a paste from an exhibit and copying a table apart from the text around it, and lists the Insert tab. |

### Left as they are, on purpose

| ID | Why |
|---|---|
| K6, A2, C6 | The exam traps Tab on the TAPE button. Copying that would only hurt keyboard users. |
| M6 | Whether a response shows `$` is set item by item in the exam. The app's data uses plain amounts throughout. |
| M3 (trailing newline) | The exam adds a newline after copied text. Leaving it out pastes the same value with nothing stray after it. |
| X1d | The app's Find and Replace are separate dialogs. Find is not exam content. |
| E6 | The exam turns `1/2` into a date serial in arithmetic. The app's `#VALUE!` is safer. |
| F5 | Engineering and Web functions are not exam content. |
| F6 | Argument names differ only in style. |
| M2 | Both give a usable grid from a pasted exhibit table. |
| A3, A4 | Esc on Help and toolbar tooltips weren't compared in the exam, or are cosmetic. |

### Limits of the new dialog (X3)

- Picking a row or column heading while the dialog is open selects the heading, as in the grid, rather than adding the whole row or column to the argument.
- The function lists on the Formulas tab still type `=NAME(` into the cell, as before. Only Insert Function opens the dialog.

### Not done: the 2027 recommendations

The Help note and the optional "2027 platform" setting in section 8 are not in this PR. They are follow-ups, best decided once the spring 2027 sample test is out.

---

## 11. Sources

- AICPA sample test, AUD, Driver.Web.V13: https://exams.aicpa.org/Driver.Web.V13/#/sample/AUD/
- Sample test Help, Calculator: https://exams.aicpa.org/Driver.Help.Web/help_v5/webhelp/Calculator.html
- Sample test Help, Spreadsheet Tool: https://exams.aicpa.org/Driver.Help.Web/help_v5/webhelp/Spreadsheet%20Tool.html
- AICPA, "CPA Exam user interface changes coming in 2027" (August 19, 2026): https://www.aicpa-cima.com/professional-insights/article/cpa-exam-user-interface-changes-coming-in-2027
- AICPA, "CPA Exam UI changes: what candidates need to know" (August 31, 2026): https://www.aicpa-cima.com/professional-insights/article/cpa-exam-UI-tech-changes-what-you-need-to-know
- AICPA, "CPA Exam platform transition: what candidates need to know" (December 1, 2026): https://www.aicpa-cima.com/professional-insights/article/cpa-exam-platform-transition-what-candidates-need-to-know
- Washington State Board of Accountancy, "CPA Pipeline and CPA Exam Update" (October 2026, AICPA presentation): https://acb.wa.gov/sites/default/files/2026-10/CPA%20Pipeline%20and%20CPA%20Exam%20Update%20-%20WA.pdf
- Idaho DOPL news release (September 1, 2026): https://dopl.idaho.gov/?p=48199
- NASBA, CPA Exam FAQ: https://nasba.org/exams/cpaexam/examfaq/
- Becker, "CPA Exam 2027 platform changes: what candidates need to know" (September 10, 2026): https://www.becker.com/blog/cpa/cpa-exam-2027-platform-changes-what-candidates-need-to-know
- The Accountant Times, "CPA exam changes 2027" (September 4, 2026): https://theaccountanttimes.com/cpa-exam-changes-2027/
- Miles Education, "Is the CPA exam changing" (December 7, 2026): https://www.mileseducation.com/blog/accounting/is-the-cpa-exam-changing
- Gleim, CPA exam changes: https://www.gleim.com/cpa-review/cpa-exam-changes/
- Earlier audit in this repository: [aicpa-sample-audit.md](aicpa-sample-audit.md)
