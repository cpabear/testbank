import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

export type MenuItem =
  | {
      kind?: "item";
      label: string;
      icon?: ReactNode;
      checked?: boolean;
      disabled?: boolean;
      /** Shown at the right-hand edge, as a keyboard shortcut would be. */
      hint?: string;
      style?: CSSProperties;
      onPick?: () => void;
      submenu?: MenuItem[];
    }
  | { kind: "separator" }
  | { kind: "heading"; label: string }
  /** Anything else: a color palette, a grid of swatches. */
  | { kind: "custom"; render: (close: () => void) => ReactNode };

export interface MenuPlace {
  /** The corner the menu hangs from. */
  x: number;
  y: number;
  /** Where to put it instead when there is no room below: above this line. */
  flipY?: number;
  /** Where to put a submenu instead when there is no room to the right. */
  flipX?: number;
}

interface MenuProps {
  items: MenuItem[];
  place: MenuPlace;
  onClose: () => void;
  className?: string;
  /** Lists longer than the screen scroll; this caps them sooner. */
  maxHeight?: number;
  label: string;
}

/**
 * A drop-down or right-click menu. Pressing it never takes the focus, so the
 * cell that was being worked on stays the one being worked on.
 */
export function Menu(props: MenuProps) {
  const { place, onClose } = props;
  const box = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<{ index: number; place: MenuPlace } | null>(null);
  const [spot, setSpot] = useState<{ left: number; top: number } | null>(null);

  useLayoutEffect(() => {
    const element = box.current!;
    const wide = element.offsetWidth;
    const tall = element.offsetHeight;
    let left = place.x;
    let top = place.y;
    if (left + wide > window.innerWidth - 2) left = (place.flipX ?? window.innerWidth - 2) - wide;
    if (top + tall > window.innerHeight - 2) {
      top = place.flipY !== undefined && place.flipY - tall >= 0 ? place.flipY - tall : window.innerHeight - 2 - tall;
    }
    setSpot({ left: Math.max(2, left), top: Math.max(2, top) });
  }, [place.x, place.y, place.flipX, place.flipY, props.items.length]);

  useEffect(() => {
    const onDown = (event: PointerEvent) => {
      if (!(event.target as HTMLElement).closest?.(".ss-menu")) onClose();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("pointerdown", onDown, true);
    document.addEventListener("keydown", onKey, true);
    window.addEventListener("resize", onClose);
    return () => {
      document.removeEventListener("pointerdown", onDown, true);
      document.removeEventListener("keydown", onKey, true);
      window.removeEventListener("resize", onClose);
    };
  }, [onClose]);

  return (
    <div
      ref={box}
      role="menu"
      aria-label={props.label}
      className={`ss-menu ${props.className ?? ""}`}
      style={{ left: spot?.left ?? place.x, top: spot?.top ?? place.y, visibility: spot ? "visible" : "hidden", maxHeight: props.maxHeight }}
      onMouseDown={(event) => {
        if (!(event.target as HTMLElement).closest("input, select, textarea")) event.preventDefault();
      }}
      onContextMenu={(event) => event.preventDefault()}
    >
      {props.items.map((item, index) => {
        if (item.kind === "separator") return <div key={index} className="ss-menu__rule" role="separator" />;
        if (item.kind === "heading") {
          return (
            <div key={index} className="ss-menu__heading">
              {item.label}
            </div>
          );
        }
        if (item.kind === "custom") return <div key={index}>{item.render(onClose)}</div>;
        const openSub = (target: HTMLElement) => {
          const rect = target.getBoundingClientRect();
          setOpen({ index, place: { x: rect.right - 2, y: rect.top - 3, flipX: rect.left + 2 } });
        };
        return (
          <button
            key={index}
            type="button"
            role={item.checked === undefined ? "menuitem" : "menuitemcheckbox"}
            aria-checked={item.checked}
            aria-haspopup={item.submenu ? "menu" : undefined}
            className={`ss-menu__item${open?.index === index ? " ss-menu__item--open" : ""}`}
            disabled={item.disabled}
            onPointerEnter={(event) => {
              if (item.submenu && !item.disabled) openSub(event.currentTarget);
              else setOpen(null);
            }}
            onClick={(event) => {
              if (item.submenu) return openSub(event.currentTarget);
              onClose();
              item.onPick?.();
            }}
          >
            <span className="ss-menu__icon">{item.checked ? "✓" : item.icon}</span>
            <span className="ss-menu__label" style={item.style}>
              {item.label}
            </span>
            {item.hint && <span className="ss-menu__hint">{item.hint}</span>}
            {item.submenu && <span className="ss-menu__more">▸</span>}
          </button>
        );
      })}
      {open && (
        <Menu
          items={(props.items[open.index] as { submenu: MenuItem[] }).submenu}
          place={open.place}
          label="More"
          onClose={onClose}
        />
      )}
    </div>
  );
}
