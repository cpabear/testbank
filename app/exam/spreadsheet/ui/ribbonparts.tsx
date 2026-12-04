import { useRef, useState } from "react";
import type { ReactNode } from "react";

import { Menu } from "./Menu";
import type { MenuItem, MenuPlace } from "./Menu";

// ---- Building blocks ----------------------------------------------------

interface DropProps {
  title: string;
  className: string;
  items: () => MenuItem[];
  children: ReactNode;
  menuClass?: string;
  maxHeight?: number;
}

/** A button that opens a menu under itself. */
export function Drop(props: DropProps) {
  const [place, setPlace] = useState<MenuPlace | null>(null);
  const button = useRef<HTMLButtonElement>(null);
  // A press on the button while its menu is open closes the menu first; that
  // same press must not then open it again.
  const pressedAt = useRef(-1);
  const closedAt = useRef(-1000);
  return (
    <>
      <button
        ref={button}
        type="button"
        title={props.title}
        aria-label={props.title}
        aria-haspopup="menu"
        aria-expanded={place !== null}
        className={`${props.className}${place ? " ss-rb--open" : ""}`}
        onPointerDown={() => {
          pressedAt.current = performance.now();
        }}
        onClick={() => {
          if (Math.abs(pressedAt.current - closedAt.current) < 30) return;
          const box = button.current!.getBoundingClientRect();
          setPlace({ x: box.left, y: box.bottom, flipY: box.top });
        }}
      >
        {props.children}
      </button>
      {place && (
        <Menu
          items={props.items()}
          place={place}
          label={props.title}
          className={props.menuClass}
          maxHeight={props.maxHeight}
          onClose={() => {
            closedAt.current = performance.now();
            setPlace(null);
          }}
        />
      )}
    </>
  );
}

export const caret = <span className="ss-rb__caret" aria-hidden="true" />;

interface IconButtonProps {
  title: string;
  pressed?: boolean;
  onClick: () => void;
  children: ReactNode;
}

export function IconButton(props: IconButtonProps) {
  return (
    <button
      type="button"
      title={props.title}
      aria-label={props.title}
      aria-pressed={props.pressed}
      className={`ss-rb ss-rb--icon${props.pressed ? " ss-rb--on" : ""}`}
      onClick={props.onClick}
    >
      {props.children}
    </button>
  );
}

interface BigProps {
  title: string;
  label: string;
  icon: ReactNode;
}

export function BigButton(props: BigProps & { pressed?: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      title={props.title}
      aria-pressed={props.pressed}
      className={`ss-rb ss-rb--big${props.pressed ? " ss-rb--on" : ""}`}
      onClick={props.onClick}
    >
      {props.icon}
      <span>{props.label}</span>
    </button>
  );
}

export function BigDrop(props: BigProps & { items: () => MenuItem[]; menuClass?: string; maxHeight?: number }) {
  return (
    <Drop
      title={props.title}
      className="ss-rb ss-rb--big"
      items={props.items}
      menuClass={props.menuClass}
      maxHeight={props.maxHeight}
    >
      {props.icon}
      <span>{props.label}</span>
      {caret}
    </Drop>
  );
}

/** A named cluster of commands; `onLaunch` adds the corner button that opens its dialog. */
export function Group({ label, children, onLaunch }: { label: string; children: ReactNode; onLaunch?: () => void }) {
  return (
    <div className="ss-group" role="group" aria-label={label}>
      <div className="ss-group__body">{children}</div>
      <div className="ss-group__label">
        {label}
        {onLaunch && (
          <button type="button" className="ss-group__launch" title={`${label} settings`} aria-label={`${label} settings`} onClick={onLaunch}>
            <svg viewBox="0 0 10 10" aria-hidden="true">
              <path d="M1 1h4M1 1v4M9 9H5.5M9 9V5.5M9 9L4 4" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
