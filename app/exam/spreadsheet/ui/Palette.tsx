import { useRef, useState } from "react";
import type { FormEvent } from "react";

import { Buttons, Dialog } from "./dialogs";
import { Menu } from "./Menu";
import type { MenuPlace } from "./Menu";

export const THEME = [
  "#ffffff",
  "#000000",
  "#e7e6e6",
  "#44546a",
  "#5b9bd5",
  "#ed7d31",
  "#a5a5a5",
  "#ffc000",
  "#4472c4",
  "#70ad47",
];
export const STANDARD = [
  "#c00000",
  "#ff0000",
  "#ffc000",
  "#ffff00",
  "#92d050",
  "#00b050",
  "#00b0f0",
  "#0070c0",
  "#002060",
  "#7030a0",
];

function mix(color: string, toward: number, amount: number): string {
  const channel = (at: number) => {
    const value = parseInt(color.slice(at, at + 2), 16);
    return Math.round(value + (toward - value) * amount)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${channel(1)}${channel(3)}${channel(5)}`;
}

/** Five tints and shades of a theme color, lightest first. */
function shades(color: string): string[] {
  if (color === "#ffffff") return [0.05, 0.15, 0.25, 0.35, 0.5].map((by) => mix(color, 0, by));
  if (color === "#000000") return [0.5, 0.35, 0.25, 0.15, 0.05].map((by) => mix(color, 255, by));
  return [
    mix(color, 255, 0.8),
    mix(color, 255, 0.6),
    mix(color, 255, 0.4),
    mix(color, 0, 0.25),
    mix(color, 0, 0.5),
  ];
}

/** The grid of colors a color button opens: theme colors and their shades, standard colors, none, more. */
export function Palette(props: { none: string; onPick: (color: string | undefined) => void; onMore?: () => void }) {
  const swatch = (color: string, key: string) => (
    <button
      key={key}
      type="button"
      className="ss-swatch"
      title={color}
      aria-label={color}
      style={{ background: color }}
      onClick={() => props.onPick(color)}
    />
  );
  return (
    <div className="ss-palette">
      <div className="ss-menu__heading">Theme Colors</div>
      <div className="ss-palette__row ss-palette__row--apart">
        {THEME.map((color) => swatch(color, color))}
      </div>
      {[0, 1, 2, 3, 4].map((row) => (
        <div key={row} className="ss-palette__row">
          {THEME.map((color) => swatch(shades(color)[row], color))}
        </div>
      ))}
      <div className="ss-menu__heading">Standard Colors</div>
      <div className="ss-palette__row ss-palette__row--apart">
        {STANDARD.map((color) => swatch(color, color))}
      </div>
      <button type="button" className="ss-menu__item ss-palette__none" onClick={() => props.onPick(undefined)}>
        <span className="ss-menu__icon">
          <i className="ss-swatch ss-swatch--none" />
        </span>
        {props.none}
      </button>
      {props.onMore && (
        <button type="button" className="ss-menu__item ss-palette__none" onClick={props.onMore}>
          <span className="ss-menu__icon">
            <i className="ss-swatch ss-swatch--more" />
          </span>
          More Colors...
        </button>
      )}
    </div>
  );
}

/** A button showing a color; pressing it opens the palette to choose another. */
export function ColorField(props: { label: string; value: string | undefined; none: string; onPick: (color: string | undefined) => void }) {
  const [place, setPlace] = useState<MenuPlace | null>(null);
  const [more, setMore] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  return (
    <>
      <button
        ref={button}
        type="button"
        className="ss-colorfield"
        aria-label={props.label}
        aria-haspopup="menu"
        onClick={() => {
          const box = button.current!.getBoundingClientRect();
          setPlace({ x: box.left, y: box.bottom, flipY: box.top });
        }}
      >
        <i style={{ background: props.value ?? "transparent" }} className={props.value ? undefined : "ss-colorfield__none"} />
        <span className="ss-rb__caret" aria-hidden="true" />
      </button>
      {place && (
        <Menu
          label={props.label}
          className="ss-menu--plain"
          place={place}
          onClose={() => setPlace(null)}
          items={[
            {
              kind: "custom",
              render: (close) => (
                <Palette
                  none={props.none}
                  onPick={(color) => {
                    close();
                    props.onPick(color);
                  }}
                  onMore={() => {
                    close();
                    setMore(true);
                  }}
                />
              ),
            },
          ]}
        />
      )}
      {more && <ColorsDialog color={props.value} onPick={props.onPick} onClose={() => setMore(false)} />}
    </>
  );
}

function hsl(hue: number, saturation: number, light: number): string {
  const chroma = (1 - Math.abs(2 * light - 1)) * saturation;
  const second = chroma * (1 - Math.abs(((hue / 60) % 2) - 1));
  const base = light - chroma / 2;
  const [red, green, blue] =
    hue < 60 ? [chroma, second, 0] : hue < 120 ? [second, chroma, 0] : hue < 180 ? [0, chroma, second] : hue < 240 ? [0, second, chroma] : hue < 300 ? [second, 0, chroma] : [chroma, 0, second];
  return `#${[red, green, blue].map((each) => Math.round((each + base) * 255).toString(16).padStart(2, "0")).join("")}`;
}

const HUES = Array.from({ length: 12 }, (_, index) => index * 30);
const LIGHTS = [0.9, 0.8, 0.7, 0.6, 0.5, 0.4, 0.3, 0.2];
const GRAYS = Array.from({ length: 12 }, (_, index) => hsl(0, 0, 1 - index / 11));

/** More Colors: a wider choice of colors, or one typed as a hex code. */
export function ColorsDialog(props: { color: string | undefined; onPick: (color: string) => void; onClose: () => void }) {
  const [color, setColor] = useState((props.color ?? "#ffffff").toLowerCase());
  const valid = /^#[0-9a-f]{6}$/i.test(color);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    event.stopPropagation();
    if (!valid) return;
    props.onClose();
    props.onPick(color.toLowerCase());
  };
  const cell = (each: string) => (
    <button
      key={each}
      type="button"
      title={each}
      aria-label={each}
      className={`ss-colors__cell${each === color ? " ss-colors__cell--on" : ""}`}
      style={{ background: each }}
      onClick={() => setColor(each)}
      onDoubleClick={submit}
    />
  );
  return (
    <Dialog title="Colors" className="ss-dialog--colors" onClose={props.onClose}>
      <form className="ss-dialog__body ss-form" onSubmit={submit}>
        <div className="ss-colors">
          {LIGHTS.map((light) => HUES.map((hue) => cell(hsl(hue, 0.85, light))))}
          {GRAYS.map(cell)}
        </div>
        <div className="ss-colors__row">
          <label>
            <span>Hex:</span>
            <input aria-label="Hex color" value={color} onChange={(event) => setColor(event.target.value.trim())} />
          </label>
          <span className="ss-colors__sample">
            <i style={{ background: valid ? color : "#fff" }} title="New" />
            <i style={{ background: props.color ?? "#fff" }} title="Current" />
          </span>
        </div>
        <Buttons>
          <button type="submit" className="ss-button ss-button--primary" disabled={!valid}>
            OK
          </button>
          <button type="button" className="ss-button" onClick={props.onClose}>
            Cancel
          </button>
        </Buttons>
      </form>
    </Dialog>
  );
}
