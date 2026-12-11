# Audit: calculator, spreadsheet and TBS screens vs. the AICPA sample test

- **Compared against:** AICPA sample test, AUD ([exams.aicpa.org/driver.web.v13/#/sample/AUD/](https://exams.aicpa.org/driver.web.v13/#/sample/AUD/)), Driver.Web.V13. Its spreadsheet is MESCIUS (GrapeCity) SpreadJS 16.0.0 Designer, with some commands turned off.
- **App version:** `a554c6b` ("Match the sample test's calculator, keys and dialogs; remove the score screen (#6)"), run locally with `react-router dev`.
- **Method:** Both apps were driven side by side in Chromium at 1920×1080 with Playwright. Key presses were sent as raw Chrome DevTools Protocol key events, so modifiers and key codes match a real keyboard. Window positions were measured from the page, and the same input sequences were sent to both. The calculator and spreadsheet engines were also compared directly: 116 calculator key sequences, 144 formulas and 26 number formats.
- **Date:** 2026-12-10.

No screenshots are included: this repository is public, and the comparison images contain screenshots of the AICPA sample test. The numbers below come from measurements taken in the browser.

---

## Summary

| Area | Verdict | Main gaps |
|---|---|---|
| **Calculator** | **Matches the sample in logic, keyboard and layout.** 0 of 116 key sequences differ in display, memory or tape. Every key sits at the same pixel position. | No hover tooltips on keys. Reopening keeps the dragged position (the sample snaps back to its default). Small differences in paste and copy. |
| **Spreadsheet** | **Very close for everyday exam work**: same window, ribbon, context menus, dialogs and defaults. Formula results agree, with two exceptions. | Shift+click while picking a formula range doesn't extend the range (**bug**). No scrollbars. `VDB` and about 300 less common functions are missing. Typing `1/2` makes a date. Status bar sums aren't formatted. A few ribbon items are missing. |
| **TBS (task-based simulations)** | **Nearly identical.** The task column, exhibits bar, exhibit windows, option list, numeric entry, document review, journal entry, Overview and Submit dialogs line up to the pixel in most places. | The numeric popover opens on the right (sample: left). Numeric entry allows more than 9 integer digits and reads `abc` differently. Tile layout differs for an odd number of windows. Reset's second step says "Confirm" (sample: "CONFIRM RESET"). |

The fix list in [§4](#4-prioritized-fix-list) is ordered by how much each gap could change a candidate's answer or habits.

### Update: fixes made

Every P1 and P2 item in §4 is fixed. Where the P3 items are cosmetic, they now follow the sample, as asked. Each fix was checked against the sample in the browser, and the numbers below are from those checks. Unit tests cover the logic: `npx vitest run` passes 666 tests.

| Item | Status | What changed |
|---|---|---|
| S1 Shift+click in point mode | Fixed | Shift+click (and Shift+drag) stretches the range being picked from its first cell: `=SUM(` A1, Shift+click B4 gives `=SUM(A1:B4)`. |
| S5 Scrollbars | **Not a gap** | The app has both scrollbars. Headless Chromium hides native scrollbars (`--hide-scrollbars`); without that flag they show. The sample's are drawn on a canvas, so they showed in the measurements. |
| Functions (VDB and others) | Fixed | 186 functions added, for 381 in all: VDB; the bond, T-bill and accrued-interest functions; the NORM, T, CHISQ, F, BINOM, GAMMA and BETA families; LINEST, TREND, GROWTH and FREQUENCY; the D functions; XMATCH, TRANSPOSE, ADDRESS, LET and AGGREGATE; and others. 287 of 288 test formulas match SpreadJS to 1e-9. The normal-distribution functions are within 4e-9, because SpreadJS's own normal CDF is slightly off. FILTER, SORT, SORTBY, UNIQUE, SEQUENCE and TEXTSPLIT give `#NAME?`, as they do in the sample. |
| T2, T3 Numeric entry | Fixed | Ported the sample's rules: paired parentheses mean negative, anything but digits, `.` and `-` is dropped, no number gives 0, and at most 9 integer digits. |
| Typed entries | Fixed | `1/2` and `1 1/2` stay text. Typing now follows the sample's rules for brackets, `$`, `%`, scientific notation, dates and times, and the format each gives. |
| S6 Status bar | Fixed | Sum, Count and Average use the active cell's format, in the sample's order (Sum, Count, Average). For General, a value shows 15 digits. |
| T1 Numeric popover | Fixed | Always opens to the left of the cell. |
| T5 Tile | Fixed | Fills row by row; a window with an empty cell below it stretches down. Three windows: (1005,115,454×478), (1459,115,454×955), (1005,593,454×478), as in the sample. |
| T6 Reset | Fixed | Second step reads CONFIRM RESET, with the sample's tooltips ("Click to reset", "Click to confirm reset", "Click to cancel", "Click to accept"). |
| S7 Number format box | Fixed | Uses the sample's names: a typed entry shows General; `0.00`, `#,##0` and the like show Number; the comma style shows Accounting; `m/d/yyyy` shows Short Date; other codes show Custom. |
| C1, C2 Calculator | Fixed | Key tooltips use the sample's wording. The window goes back to its first position when reopened. |
| S2–S4 Formula entry | Fixed, with a correction | The sample's picked ranges do **not** animate. The reference being picked has a dashed border and a light tint; the others are solid with corner squares, in the sample's seven colors. The editing border is `#5292f7`. The autocomplete list is 300 px wide, uses the sample's fonts and shows the highlighted function's description. The argument tip shows the syntax on a gray strip, with the current argument highlighted, and a summary below it. |
| T8 MCQ spacing | Fixed, with a correction | The cause was not a gap. The sample makes every choice as tall as the tallest one, so the app now does the same. |
| `# ?/?`, 8 `#`, 15 digits | Fixed | No leading space; as many `#` as fit, so 8 in a default column; each result is held to 15 significant digits. |
| C3–C5, T7 | Follow the sample | Paste keeps the raw text (`" 42 "`, `+7`) until it is used. Ctrl+C copies only selected text. The calculator and exhibit windows can be dragged partly off-screen. |
| T4, T9 | Follow the sample | Numeric cells in the sample data show plain numbers. Finished testlet tabs show a plain check mark. |
| S8 Format Cells | Fixed | Both dialogs were already centered. The app's is now the sample's size (698 px wide), so it sits in the same place. |
| S9 Fill › Series… | Added | Built from the sample's own behavior, which differs from Excel's. It leaves a single cell alone, even with a Stop Value; Trend changes nothing; months count from the first date and run over (Jan 31 + 1 month = Mar 3). |
| S10 Format Table | Corrected | The app already had all 11 Dark styles; the gallery scrolls to them. New Table Style… is not built. |
| S11 Cell Styles | Partly added | Added the 24 themed accent styles in the sample's colors, a six-column gallery and the sample's labels. The cell-type styles (Color, DateTime, Time, Calculator, Month, Slider, OKCancel, Clear), New Cell Style… and Manage Cell States are not built. |
| S12 Range Template | Not built | Listed in the README. |

Fixed along the way:
- `DATE()` gave the wrong day when days ran past the end of February in a non-leap year. `DATE(2026,3,0)` gave 3/1/2026 instead of 2/28/2026.
- The formula argument tip used the data-validation note's style and wrapped onto three lines.

Known gaps that remain:
- Typing `-1,000` gives text in the app; the sample gives `#VALUE!`.
- In the sample, pasting `+7` into the calculator and pressing × 2 = gives 2 with an empty tape. The app treats the paste as 7; the sample's result looks like a defect.
- `COUNTIF` over text with `">150"` still follows Excel (see §2).

---

## 1. Calculator

### What matches

| Check | Result |
|---|---|
| Arithmetic engine (116 key sequences: chained operations, `%`, `√`, `1/x`, `±`, repeated `=`, operator replacement, divide by zero, 12-digit rounding, memory keys, tape) | **0 differences** in display, memory or tape |
| Keyboard (21 tests: digits, numpad with NumLock on/off, `+ - * /`, `Enter`/`=`, `Backspace`, `Delete`, `Escape`, Shift+digit symbols, `?`, `_`, `x`, `c`, `,`) | **All identical.** For example, `Delete` clears the entry but keeps the pending operator, `Escape` does nothing, and NumpadDecimal always types `.` |
| Window | Same 445×375 window at (1475,150). Same key positions and sizes. Tape off gives the same 220 px width. |
| Toolbar CALC. button | Toggles the window open and closed in both |
| State on reopen | Display, memory and tape are all kept in both |

### Differences

| # | Behavior | Sample | App | Suggestion |
|---|---|---|---|---|
| C1 | Hover tooltips | Every function key has a `title`: Memory Clear, Memory Recall, Memory Store, Add to memory, Subtract from memory, Backspace, Clear Entry, Clear Calculator, Change sign, Square Root, Percent, Reciprocal | `aria-label` only, so no tooltip appears | Add the same `title` text in `app/exam/components/Calculator.tsx` |
| C2 | Position after close and reopen | Snaps back to (1475,150) | Keeps the dragged position | Reset the position when the window reopens |
| C3 | Paste `" 42 "` / `"+7"` | Shows the raw text, spaces and `+` included | Normalizes to `42` / `7` | Keep the app's version. The sample's behavior looks like a defect. |
| C4 | Ctrl+C | Copies only when display text is selected (native copy) | Copies the display whenever focus is in the calculator | Optional. The app is more forgiving. |
| C5 | Dragging off-screen | The window can be dragged until its title bar is out of reach | Kept inside the viewport | Keep the app's version |
| C6 | Initial focus | TAPE button | Window body (both accept keys) | None |

---

## 2. Spreadsheet

### Window, ribbon and menus: what matches

- The window is 750×680 at (1160,390), draggable and resizable, with **SAVE & CLOSE**. Position, size, contents and sheets persist across close and reopen in both.
- Workbook defaults are the same: 200 rows × 20 columns, column width 62 px, row height 20 px, Calibri 11.
- The ribbon tabs (HOME / INSERT / FORMULAS / DATA / VIEW, plus TABLE DESIGN when a table is selected) and nearly every group and command match the sample's SpreadJS configuration. I checked this against the effective SpreadJS Designer config read from the sample page.
- The cell and sheet-tab context menus have the same items in the same order. The sample also shows icons on Insert Comment, Format Cells and Protect Sheet.
- The Format Cells dialog has the same seven tabs (Number, Alignment, Font, Border, Fill, Padding, Protection) and the same 12 number categories.
- Autocomplete appears while typing a function name. Dates returned by formulas are formatted as dates automatically.

### Formulas and functions

- **Engine results:** of 144 formulas, only **2 give different values**:
  - `=VDB(10000,1000,5,0,1)`: the sample gives 4000; the app gives `#NAME?` because the function is missing.
  - `=COUNTIF(A1:A6,">150")` over 100, 200, 300, "text", blank, −50: the sample gives 3, the app gives 2. SpreadJS counts the text cell; Excel gives 2. **Keep the app's result.**
- **Stored precision:** SpreadJS keeps 15 significant digits, so `=1E+15+1` gives 1E+15 and `=1234567890123456` gives 1234567890123460. The app keeps full doubles. This rarely matters.
- **Number formats:** 26 format codes were compared and 4 differ.
  - `# ?/?` on 0.5: sample `1/2`, app ` 1/2` (leading space).
  - The other three are General numbers too long for the column (for example 0.333333333333333). These are an artifact of the test harness: SpreadJS's `getText` ignores column width. On screen both shorten the number.
- **Function coverage:** SpreadJS has 496 functions; the app has 195. 194 are shared, and the app adds `FORECAST.LINEAR`. Missing functions most likely to come up in an exam:
  - **Finance:** `VDB`, `PRICE`, `YIELD`, `DURATION`, `MDURATION`, `ACCRINT`, `RRI`, `PDURATION`, `FVSCHEDULE`, `ISPMT`, `DISC`, `INTRATE`, `TBILLYIELD`
  - **Statistics:** `NORM.DIST`, `NORM.INV`, `NORM.S.DIST`, `NORM.S.INV`, `T.DIST`, `T.INV`, `T.INV.2T`, `CONFIDENCE.NORM`, `CONFIDENCE.T`, `BINOM.DIST`, `POISSON.DIST`, `PEARSON`, `TREND`, `LINEST`, `GROWTH`, `FREQUENCY`, `TRIMMEAN`, `PERCENTRANK(.INC/.EXC)`, `RANK.AVG`, `PERCENTILE.EXC`, `QUARTILE.EXC`, `SKEW`, `KURT`, `STANDARDIZE`, `MAXA`, `MINA`
  - **Lookup and arrays:** `XMATCH`, `FILTER`, `SORT`, `SORTBY`, `UNIQUE`, `SEQUENCE`, `TRANSPOSE`, `LET`, `ADDRESS`, `AGGREGATE`
  - **Database:** `DSUM`, `DAVERAGE`, `DCOUNT`, `DCOUNTA`, `DGET`, `DMAX`, `DMIN`
  - **Dates and text:** `NETWORKDAYS.INTL`, `WORKDAY.INTL`, `TEXTBEFORE`, `TEXTAFTER`, `TEXTSPLIT`, `CLEAN`
  - **Rounding:** `CEILING.MATH`, `FLOOR.MATH`
  - The rest are engineering, complex-number, bit-wise, Bessel and legacy aliases, which an exam is unlikely to need.

### Typing into cells

The same 25 entries were typed into both apps; 23 look the same.

| Typed | Sample | App |
|---|---|---|
| `1/2` | Text `1/2` | Date `2-Jan` (as Excel does) |
| `1 1/2` | Text `1 1/2` | Number 1.5 (as Excel does) |
| A number too wide for the column | 8 `#` | 7 `#` (cosmetic) |
| `Jan-26`, `$(1,234)`, `'123` | Text | Text (match) |

### Formula entry

| # | Behavior | Sample | App |
|---|---|---|---|
| S1 | **Shift+click while picking a range** (type `=SUM(`, click A1, Shift+click A3) | `=SUM(A1:A3)` | **`=SUM(A3)`: the reference is replaced.** In `app/exam/spreadsheet/ui/Grid.tsx:997-999`, point mode ignores `event.shiftKey`. Dragging and Shift+Arrow do work. |
| S2 | Picked range | Dashed "marching ants" border with a light fill | Solid blue box |
| S3 | Border of the cell being edited | Blue | Green |
| S4 | Autocomplete list | Shows a description under the highlighted function; longer list | No description, but shows an argument tooltip |

### Other spreadsheet differences

| # | Behavior | Sample | App |
|---|---|---|---|
| S5 | Scrollbars | Vertical and horizontal scrollbars | ~~None~~ **Correction:** the app has both. Headless Chromium hid them in the measurements. |
| S6 | **Status bar sums** use the cells' number format | `Average: 247  Count: 5  Sum: 1,235` | `Average: 246.92  Count: 5  Sum: 1234.6` |
| S7 | Number format box on the ribbon for a cell typed as `1,000` | General | Shows **Custom**, while the app's own Format Cells opens on **Number**, so the app disagrees with itself |
| S8 | Where Format Cells opens | Sample position | Centered in the spreadsheet window |
| S9 | HOME › Editing › Fill | Down, Right, Up, Left, **Series…** | No Series… |
| S10 | HOME › Styles › Format Table | Light, Medium, Dark (11), **New Table Style…** | No New Table Style…. (**Correction:** the 11 Dark styles are there; the gallery scrolls to them.) The Light swatches look different. |
| S11 | HOME › Styles › Cell Styles | Adds a **"Color, DateTime and Other Cell Type Style"** section (Color, DateTime, Time, Calculator, Month, Slider, OKCancel, Clear), **24 themed accent styles**, **New Cell Style…** and **Manage Cell States** | These are missing. |
| S12 | HOME › Styles › Cell Editors › Cell Type | Includes Range Template | Not included (the README already says so) |

The README says the spreadsheet "has every command the sample test's spreadsheet shows". With S9–S11 that is no longer accurate. Either add those items or, better, hide them along with the rest of [§5](#5-spreadsheet-features-to-hide) and update the README.

---

## 3. TBS environment

### What matches (measured)

| Element | Result |
|---|---|
| Header, toolbar (CALC., SPREADSHEET, OVERVIEW, HELP, SUBMIT TESTLET), question numbers, Reminder flag, previous/next arrows at the top and bottom of the task | Same positions and labels |
| Task column (~997 px) and the WORKSPACE watermark | Same |
| Exhibits bar (cascade, tile, "close all exhibits", Show Correct Answer as an exhibit link) | Same |
| Exhibit windows | Open at (1005,115), 820 px wide, as tall as the content up to 700 px. Cascade steps 35 px. Reopening resets to the default spot in both. |
| Highlighting in exhibits | Select text, right-click, **Highlight / Remove Highlight**, yellow `#ff0` in both |
| Option list dialog ("Select an option below", RESET / CANCEL / ACCEPT) | Same size and position: x = 228, 542 px wide, centered over the task column. Accepting writes the choice into the cell. |
| Numeric entry popover (input, FORMATTED RESPONSE, RESET / CANCEL / ACCEPT) | Same 220×120 box, centered vertically on the cell. Enter accepts. Escape and clicking outside do **not** close it in either. Rounds to whole dollars, shows negatives in parentheses, limits input to 15 characters. |
| Document review | Panel below the passage with "Choose an option below", radio buttons `[Original text]` and `[Delete Text]`, plus the alternatives. ACCEPT is disabled until a choice is made. RESET is enabled after a choice. |
| Journal entry | "No Entry Required" checkbox. Account Name / Debit / Credit columns of 480 / 210 / 210 px, rows 37 px tall, 6 rows. The account picker uses the option-list dialog. |
| Overview dialog | Same box (467,20, 987 px wide). Escape doesn't close it in either. |
| Submit dialog | "You have skipped one or more questions in this testlet.", Navigate to …, RETURN TO TESTLET / SUBMIT TESTLET. A partly answered simulation counts as answered in both. |
| Response cell icons (list, 123) | Same 19×18 size |

### Differences

| # | Behavior | Sample | App | Suggestion |
|---|---|---|---|---|
| T1 | **Side the numeric popover opens on** | Always to the **left** of the cell (class `popover left`) | To the **right** | Open it on the left (`NumericPopover.tsx` / `simulation.css`) |
| T2 | **Integer digits allowed in numeric entry** | At most 9; `1234567890` shows `123,456,789` and `999999999.6` shows `999,999,999` | Unlimited: `1234567890123` shows `$1,234,567,890,123` | Cap the integer part at 9 digits (`simulation/format.ts`, `parseEntry`) |
| T3 | Numeric entry with no valid number (`abc`, `--5`) | Shows `0` | `abc` shows blank; `--5` shows `($5)` | Match the sample: invalid input gives 0 |
| T4 | `$` in numeric cells | The sample's numeric cells show plain numbers (`1,235`, `(1,235)`) | The app's sample data uses currency style (`$1,235`) even where the column heading already says "($)" | Use plain style where the heading has the unit. This is a content choice. |
| T5 | **Tile Exhibit Windows** with 3 windows | 2×2 grid filled row by row. A window with an empty cell **below** it stretches down. 1: (1005,115,454×478), 2: (1459,115,454×**955**), 3: (1005,593,454×478) | The **last row** stretches across. 3: (1005,593,**908**×478) | Change `tileRects` in `simulation/layout.ts` to stretch windows down |
| T6 | Second step of Reset | Button reads **CONFIRM RESET** with tooltip "Click to confirm reset." | Reads **Confirm** and has no tooltip | Change the label and add the tooltip (`ControlActions.tsx`) |
| T7 | Dragging exhibit windows off-screen | Allowed | Kept inside the viewport | Keep the app's version |
| T8 | Spacing between MCQ choices | ~53 px | ~37 px | Make every choice as tall as the tallest one, as the sample does (the cause of the 53 px) |
| T9 | Mark on submitted testlet tabs | Plain ✓ | Check mark in a circle | Cosmetic |
| T10 | Break screen between testlets | Optional Break (TAKE A BREAK / CONTINUE EXAM / QUIT EXAM) | None. The app removed it on purpose. | None |

---

## 4. Prioritized fix list

**P1: could change an answer or build the wrong habit**

1. **Shift+click in formula point mode should extend the range** (S1). The fix belongs in `Grid.tsx:997`: when `event.shiftKey` is set during point mode, keep the anchor of the range already picked.
2. **Add scrollbars to the grid** (S5). Candidates with a trackpad, or without one, rely on them.
3. **Add `VDB`**, then the finance and statistics functions listed in §2 (`PRICE`, `YIELD`, `NORM.*`, `T.*`, `CONFIDENCE.*`, `TREND`, `XMATCH`, `FILTER`/`SORT`/`UNIQUE`, `D*` functions, and so on).
4. **Numeric entry rules** (T2, T3): at most 9 integer digits, invalid input becomes 0.
5. **Typed fractions** (`1/2`, `1 1/2`) stay text, as in the sample. This is a fidelity choice over Excel's behavior; decide once and note it in the README.
6. **Status bar sums use the cells' number format** (S6).

**P2: visible differences**

7. Numeric popover opens on the left (T1).
8. Tile layout for an odd number of windows (T5).
9. "CONFIRM RESET" label and tooltip (T6).
10. Ribbon number-format box shows the right format (S7).
11. Calculator: key tooltips (C1); reset the position on reopen (C2).
12. Marching-ants border for the picked range and a blue border for the cell being edited (S2, S3); description in the autocomplete list (S4).
13. MCQ choice spacing (T8).

**P3: cosmetic, or better to leave as is**

14. `# ?/?` leading space; 8 vs 7 `#` characters; 15-digit precision.
15. Calculator paste and copy quirks (C3, C4), and keeping windows on screen (C5, T7): keep the app's behavior. (Later decision: follow the sample; done.)
16. Missing ribbon items S9–S12: hide them with [§5](#5-spreadsheet-features-to-hide) rather than build them, and correct the README. (Later decision: follow the sample. Fill › Series… and the themed cell styles were built; see "Update: fixes made".)

---

## 5. Spreadsheet features to hide

### What the exam spreadsheet is for

- The AICPA describes it as a tool that "can be used to calculate responses and organize data provided". Its FAQ calls it similar but not identical to Excel. ([AICPA: The Uniform CPA Examination](https://www.aicpa-cima.com/resources/download/the-uniform-cpa-examination-the-exam), [AICPA CPA Exam FAQ](https://www.aicpa-cima.com/becomeacpa/cpaexam/forcandidates/faq.html))
- Review courses and state boards describe it as used for formulas (SUM, AVERAGE, COUNT, IF and so on), sorting, filtering, and copying and pasting into response cells and the calculator. ([UWorld](https://accounting.uworld.com/blog/cpa-review/how-microsoft-excel-will-function-cpa-exam/), [Gleim](https://www.gleim.com/cpa-review/cpa-task-based-simulations/), [Texas State Board test tips](https://www.tsbpa.texas.gov/pdffiles/testtips.pdf), [New Jersey Board test tips](https://njconsumeraffairs.gov/accold/Pages/Test-Tips-for-CPA-Canidates.aspx), [Becker: Introduction to SpreadJS for the CPA Exam](https://www.becker.com/cpe/catalog/introduction-to-spreadjs-the-excel-alternate-for-the-cpa-exam))
- The AICPA's own configuration already removes the file menu, charts, pictures, shapes, sparklines, pivot tables, page layout, data binding, the Settings tab, side panels, and cut/copy/paste in the context menu. That shows the exam only needs calculation and light data handling.

I couldn't retrieve the AICPA's "CPA Exam Spreadsheet FAQ.pdf". The list below is my judgment from the sources above and from what an exam task can actually ask for: no task asks for a styled, protected or validated workbook.

**Approach:** hide the commands, but leave the engine able to read and display these features, so nothing breaks. Consider a "Show all commands" switch for users who want the full sample-test ribbon.

### Hide: almost never useful in an exam

| Where (app UI) | Commands | Why |
|---|---|---|
| HOME › Styles › **Cell Editors** | Cell Type (Button, CheckBox, ComboBox, Checkbox List, Radiobutton List, Button List), Clear CellType | Form controls for app builders. No exam use. |
| HOME › Styles › **Cell Styles** | The whole gallery (Good/Bad/Neutral, Data and Model, Titles and Headings, Number Format) | Decoration. The number-format styles repeat the Numbers group. |
| HOME › Styles › **Conditional Format** | Data Bars, Color Scales, Icon Sets, New Rule…, Manage Rules… | Visual analysis isn't graded. Keep **Highlight Cells Rules** and **Clear Rules** at most. |
| HOME › Styles › **Format Table**, INSERT › **Table**, the **TABLE DESIGN** tab | Everything (INSERT then has nothing left; remove the tab) | Sorting and filtering work without tables, and tables add structured references and banding that confuse. |
| HOME › Alignment | Orientation (text angle), Increase/Decrease Indent | Presentation only |
| HOME › Fonts | Double Underline, Increase/Decrease Font Size | Presentation only. Keep the Font Size box. |
| HOME › Cells › Format | Headers…, Protect Sheet…/Unprotect, Lock/Unlock Cells, Default Height…/Default Width… | Authoring and protection features |
| HOME › Editing › Find | Go To Special… | Rare. Keep Find, Replace and Go To. |
| HOME › Editing › Clear | Clear Comments (along with comments) | — |
| FORMULAS › Names | Name Manager, and **Define Name…** in the context menu | Rarely worth the time in a timed task. Cell references are enough. |
| DATA › Data Tools | Text to Columns, Data Validation | Data arrives already in cells; validation is an authoring feature. *Remove Duplicates* is borderline: keep it if you want light data-analytics practice. |
| DATA › **Outline** | Group, Ungroup, Subtotal, Show Detail, Hide Detail, outline settings | Rare, and easy to lose rows with |
| VIEW › Show/Hide | Row Header, Column Header, Vertical/Horizontal Gridline, **TabStrip**, **NewTab** | Turning these off only causes trouble, such as losing the sheet tabs |
| VIEW › Zoom | Zoom to Selection | Keep Zoom… and 100% |
| VIEW › **Pane** | Selection Pane | Only for shapes, and the exam has none |
| Cell context menu | Rich text…, Tag…, Headers…, Format Comment…, Show/Hide Comments | SpreadJS developer features |
| Sheet tab context menu | Tag…, SheetTab Position, Protect Sheet…, Tab Color | — |
| Format Cells dialog | **Padding** and **Protection** tabs | Not needed for answers |

### Keep: what candidates actually use

Typing and editing; formulas, including picking ranges, Insert Function, AutoSum and the full function list (function names add no visual clutter); fill handle and Fill Down/Right; cut, copy and paste by keyboard, into response cells and the calculator; undo and redo; Number / Currency / Accounting / Percent / Comma / decimal buttons and Format Cells Number, Alignment, Font, Border and Fill; bold, italic, underline, borders, fill and font colors; alignment, wrap, merge; inserting and deleting rows, columns and sheets; row height and column width with AutoFit; hiding and unhiding rows and columns; sort and filter; Find, Replace and Go To; Freeze Panes; Zoom; several sheets with rename and move; Show Formulas; the status bar sums; comments (optional, for notes to self).

Hiding everything in the table above takes away a large share of the ribbon and menu commands, including most of the SpreadJS-specific ones discussed in §6.

---

## 6. Differentiating the spreadsheet design

> Not legal advice. Have counsel review the final design. What follows only lists where the app's look follows SpreadJS most closely, and design changes that would reduce that.

### Where the app copies SpreadJS most closely

Put side by side, the two windows show the app reproducing the **SpreadJS Designer's look**, not just its features:

- **Layout:** the same tab names and order, the same group names and order (Fonts, Alignment, Numbers, Styles, Cells, Editing), the same big and small button arrangement, the dialog-launcher corners, and the ribbon collapse arrow.
- **Icons:** redrawn to look nearly the same as SpreadJS's, for example the multicolored Conditional Format, Format Table and Cell Styles icons.
- **Galleries:** the same contents and names (Light 1–21 / Medium 1–28 table styles; Good, Bad and Neutral cell styles; Heading 1–4; Accent styles).
- **Terms specific to SpreadJS:** *TabStrip*, *NewTab*, *Cell Editors*, *Clear CellType*, *Checkbox List*, *Button List*, *SheetTab Position*, *Tag…*, *Rich text…*, *Headers…*, and a *Padding* tab in Format Cells.
- **Colors:** the green status bar with a zoom slider, green selection and green header highlight. These come from Excel through SpreadJS.

Behavior is a different matter. Cell references, Excel-compatible function names, number-format codes, keyboard shortcuts and the fill handle are industry conventions that every spreadsheet shares. The risk sits in the *visual expression*: icons, the exact arrangement, gallery artwork and wording.

### Suggestions, from biggest to smallest effect

1. **Replace the ribbon with a compact toolbar of your own.** One row with about 20 exam-critical commands, plus a few short menus (for example *Edit · Format · Data · View*). This changes the look the most, and it follows from the hide list in §5. It also leaves more of the 750×680 window for the grid.
2. **Use an original or open-license icon set**, for example [Lucide](https://lucide.dev) (ISC), [Tabler Icons](https://tabler.io/icons) (MIT) or [Material Symbols](https://fonts.google.com/icons) (Apache 2.0). Use one line weight and the app's own colors, and stop redrawing SpreadJS's multicolored icons. Record where each icon comes from in a `LICENSES`/attribution file.
3. **Use the app's own palette for the spreadsheet chrome.** Use the exam's teal (`#043a4e`) or a neutral gray for the status bar instead of Excel/SpreadJS green. Color the selection and header highlight in teal. Give headers and gridlines a slightly different shade, without hurting readability.
4. **Rename the SpreadJS-specific terms or remove them.** For example: TabStrip → "Sheet tabs", NewTab → "New-sheet button", Conditional Format → "Highlight rules". Cell Editors, Tag, Rich text, Headers… and SheetTab Position go away with §5. Write your own tooltips and dialog text.
5. **Redesign the dialogs.** For example, make Format Cells one panel with collapsible sections (Number, Alignment, Font, Border, Fill) instead of seven tabs in SpreadJS's order, and make Sort and Find/Replace simple panels docked in the window.
6. **Drop the built-in style galleries**, or replace them with three or four styles designed for the app (for example "Input", "Total", "Header"), named and colored differently from Excel and SpreadJS.
7. **Restyle the formula bar and status bar.** For example, an "=" or "Formula" label instead of the `fx` button group, a different look for the name box, and sums shown as small chips. Keep the information; change how it looks.
8. **Keep the behavior the same.** Keyboard shortcuts, typing formulas, picking ranges, the fill handle, sort and filter, and number formats should still act like the exam. Candidates practice habits, not pixels. A different-looking toolbar with the same keys and results keeps almost all of the practice value.

**Related point.** The exam shell, calculator and TBS screens deliberately reproduce the AICPA Driver interface to the pixel. For example, the calculator's pixel difference against the sample is only anti-aliasing. That is a separate question about AICPA's own look and copyright, outside SpreadJS. Ask counsel about it too. A middle ground: keep the layout and behavior candidates need to practice, but use the app's own name, logo and accent colors, and redraw the toolbar icons.

---

## Sources

- AICPA sample test (AUD): [exams.aicpa.org/driver.web.v13/#/sample/AUD/](https://exams.aicpa.org/driver.web.v13/#/sample/AUD/)
- AICPA, The Uniform CPA Examination (spreadsheet description and FAQ download): [aicpa-cima.com](https://www.aicpa-cima.com/resources/download/the-uniform-cpa-examination-the-exam)
- AICPA, CPA Exam FAQ: [aicpa-cima.com/becomeacpa/cpaexam/forcandidates/faq.html](https://www.aicpa-cima.com/becomeacpa/cpaexam/forcandidates/faq.html)
- UWorld, How Microsoft Excel Will Function on the CPA Exam: [accounting.uworld.com](https://accounting.uworld.com/blog/cpa-review/how-microsoft-excel-will-function-cpa-exam/)
- Gleim, CPA task-based simulations: [gleim.com](https://www.gleim.com/cpa-review/cpa-task-based-simulations/)
- Becker, Introduction to SpreadJS: The Excel Alternate for the CPA Exam: [becker.com](https://www.becker.com/cpe/catalog/introduction-to-spreadjs-the-excel-alternate-for-the-cpa-exam)
- Texas State Board of Public Accountancy, test tips: [tsbpa.texas.gov](https://www.tsbpa.texas.gov/pdffiles/testtips.pdf)
- New Jersey State Board of Accountancy, test tips: [njconsumeraffairs.gov](https://njconsumeraffairs.gov/accold/Pages/Test-Tips-for-CPA-Canidates.aspx)
- MESCIUS SpreadJS function reference: [developer.mescius.com](https://developer.mescius.com/spreadjs/demos/features/calculation/basic-functions)
