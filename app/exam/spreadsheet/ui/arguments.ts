/**
 * The boxes of the Function Arguments dialog: one for each argument a
 * function's syntax line names, and, for a function that takes any number of
 * them, one more each time the last is filled in.
 */

export interface ArgumentBox {
  /** The argument's name, as the syntax line gives it, without brackets. */
  name: string;
  required: boolean;
}

/** The arguments named inside a syntax line's brackets, "..." included. */
function namesIn(syntax: string): string[] {
  const inside = syntax.slice(syntax.indexOf("(") + 1, syntax.lastIndexOf(")")).trim();
  return inside === "" ? [] : inside.split(",").map((name) => name.trim());
}

/** The same argument one round further on: number2 becomes number3. */
function nextOf(name: string, step: number): string {
  return name.replace(/\d+$/, (digits) => String(Number(digits) + step));
}

/**
 * The boxes to show for a function, given what has been typed in them so
 * far. SUM(number1, [number2], ...) shows number1 and number2, then number3
 * once number2 holds something, and so on; SUMIFS repeats its last pair.
 */
export function argumentBoxes(syntax: string, values: readonly string[]): ArgumentBox[] {
  const names = namesIn(syntax);
  const open = names[names.length - 1] === "...";
  const boxes = names
    .filter((name) => name !== "...")
    .map((name) => ({ name: name.replace(/^\[|\]$/g, ""), required: !name.startsWith("[") }));
  if (!open || boxes.length === 0) return boxes;
  // What repeats: the arguments at the end that carry the last round's number.
  const roundOf = (box: ArgumentBox) => /(\d+)$/.exec(box.name)?.[1];
  const round = roundOf(boxes[boxes.length - 1]);
  if (round === undefined) return boxes;
  let size = 0;
  while (size < boxes.length && roundOf(boxes[boxes.length - 1 - size]) === round) size += 1;
  const unit = boxes.slice(boxes.length - size);
  const filled = (from: number) => values.slice(from, from + size).some((value) => value.trim() !== "");
  for (let step = 1; boxes.length < 255 && filled(boxes.length - size); step += 1) {
    boxes.push(...unit.map((box) => ({ name: nextOf(box.name, step), required: false })));
  }
  return boxes;
}

/**
 * The formula the boxes make, without its "=": empty boxes at the end are
 * left out, and empty ones before a filled one stay as empty arguments, as
 * in PMT(0.05,10,1000,,1).
 */
export function formulaOf(name: string, values: readonly string[]): string {
  const kept = values.map((value) => value.trim());
  while (kept.length > 0 && kept[kept.length - 1] === "") kept.pop();
  return `${name}(${kept.join(",")})`;
}
