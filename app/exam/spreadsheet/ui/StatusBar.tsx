interface StatusBarProps {
  mode: "Ready" | "Enter" | "Edit";
  totals: { count: number; average: string | null; sum: string | null } | null;
  zoom: number;
  onZoom: (zoom: number) => void;
}

export const MIN_ZOOM = 0.25;
export const MAX_ZOOM = 4;

/** The slider's middle is 100%, with finer steps below it than above. */
function sliderOf(zoom: number): number {
  return zoom <= 1 ? ((zoom - MIN_ZOOM) / (1 - MIN_ZOOM)) * 50 : 50 + ((zoom - 1) / (MAX_ZOOM - 1)) * 50;
}

function zoomOf(slider: number): number {
  const zoom = slider <= 50 ? MIN_ZOOM + (slider / 50) * (1 - MIN_ZOOM) : 1 + ((slider - 50) / 50) * (MAX_ZOOM - 1);
  return Math.round(zoom * 20) / 20;
}

export function clampZoom(zoom: number): number {
  return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, Math.round(zoom * 100) / 100));
}

/** The green strip along the bottom: totals for the selection, and the zoom. */
export function StatusBar({ mode, totals, zoom, onZoom }: StatusBarProps) {
  const step = (by: number) => onZoom(clampZoom(Math.round((zoom + by) * 10) / 10));
  return (
    <div className="ss-status">
      <span className="ss-status__mode">{mode}</span>
      <span className="ss-status__totals" aria-live="polite">
        {totals && (
          <>
            {totals.average !== null && <span>Average: {totals.average}</span>}
            <span>Count: {totals.count}</span>
            {totals.sum !== null && <span>Sum: {totals.sum}</span>}
          </>
        )}
      </span>
      <span className="ss-status__zoom" onMouseDown={(event) => {
        if (!(event.target as HTMLElement).closest("input")) event.preventDefault();
      }}>
        <button type="button" aria-label="Zoom out" disabled={zoom <= MIN_ZOOM} onClick={() => step(-0.1)}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M0 6h12" />
          </svg>
        </button>
        <input
          type="range"
          aria-label="Zoom"
          min={0}
          max={100}
          value={sliderOf(zoom)}
          onChange={(event) => onZoom(clampZoom(zoomOf(Number(event.currentTarget.value))))}
          onKeyDown={(event) => event.stopPropagation()}
        />
        <button type="button" aria-label="Zoom in" disabled={zoom >= MAX_ZOOM} onClick={() => step(0.1)}>
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M0 6h12M6 0v12" />
          </svg>
        </button>
        <span className="ss-status__percent">{Math.round(zoom * 100)}%</span>
      </span>
    </div>
  );
}
