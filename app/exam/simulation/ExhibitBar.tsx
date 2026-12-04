import { CascadeIcon, ExhibitIcon, TileIcon } from "./icons";

interface ExhibitBarProps {
  /** Every document that can be opened, in the order of their links. */
  links: { id: string; title: string }[];
  /** The ids of the ones that are open. */
  open: string[];
  onOpen: (id: string) => void;
  onCascade: () => void;
  onTile: () => void;
  onCloseAll: () => void;
}

/** The strip above a task: its exhibits, and ways to arrange their windows. */
export function ExhibitBar({
  links,
  open,
  onOpen,
  onCascade,
  onTile,
  onCloseAll,
}: ExhibitBarProps) {
  return (
    <section className="exam-exhibits" aria-label="Exhibits">
      <h2 className="exam-exhibits__title">Exhibits</h2>
      <div className="exam-exhibits__tools">
        <button
          type="button"
          className="exam-exhibits__tool"
          aria-label="Cascade exhibits"
          title="Cascade"
          disabled={open.length < 2}
          onClick={onCascade}
        >
          <CascadeIcon />
        </button>
        <button
          type="button"
          className="exam-exhibits__tool exam-exhibits__tool--tile"
          aria-label="Tile exhibits"
          title="Tile"
          disabled={open.length < 2}
          onClick={onTile}
        >
          <TileIcon />
        </button>
        <button
          type="button"
          className="exam-exhibits__tool exam-exhibits__tool--close"
          disabled={open.length === 0}
          onClick={onCloseAll}
        >
          close all exhibits
        </button>
      </div>
      <ul className="exam-exhibits__links">
        {links.map((link) => {
          const isOpen = open.includes(link.id);
          return (
            <li key={link.id}>
              <button
                type="button"
                className={`exam-exhibits__link${isOpen ? " exam-exhibits__link--open" : ""}`}
                aria-expanded={isOpen}
                onClick={() => onOpen(link.id)}
              >
                <ExhibitIcon />
                <span>{link.title}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
