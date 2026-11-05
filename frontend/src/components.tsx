import { useEffect, useId, useRef, type ReactNode } from "react";
import { X, ArrowUpRight, ShieldCheck } from "lucide-react";
export function Badge({ children }: { children: ReactNode }) {
  const s = String(children).toLowerCase();
  const tone = /critical|reject|failed|unhealthy/.test(s)
    ? "red"
    : /healthy|passed|resolved|approved|current/.test(s)
      ? "green"
      : /investigat/.test(s)
        ? "purple"
        : /attention|high|medium|await|pending|stale|recovery/.test(s)
          ? "amber"
          : "teal";
  return (
    <span className={`badge ${tone}`}>
      <i />
      {children}
    </span>
  );
}
export function Panel({
  title,
  aside,
  children,
  className = "",
}: {
  title?: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`panel ${className}`}>
      {title && (
        <div className="panel-head">
          <h2>{title}</h2>
          {aside}
        </div>
      )}
      {children}
    </section>
  );
}
export function Metric({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <Panel className="metric">
      <div className="muted">
        {label}
        <ArrowUpRight size={16} />
      </div>
      <strong>{value}</strong>
      <span>{note}</span>
    </Panel>
  );
}
export function Empty({
  title = "No matching results",
  body = "Try a different filter or search term.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <div className="empty">
      <ShieldCheck size={30} />
      <h3>{title}</h3>
      <p>{body}</p>
    </div>
  );
}
export function Modal({
  title,
  children,
  close,
}: {
  title: string;
  children: ReactNode;
  close: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useEffect(() => {
    const d = ref.current;
    d?.showModal();
    return () => d?.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <div className="panel-head">
        <h2 id={titleId}>{title}</h2>
        <button
          aria-label="Close dialog"
          className="icon-button"
          onClick={close}
        >
          <X size={20} />
        </button>
      </div>
      {children}
    </dialog>
  );
}
export const chartValues = [
    34, 29, 37, 31, 38, 36, 29, 35, 33, 41, 34, 37, 31, 39, 32, 38, 34, 43, 38,
    54, 80, 65, 49, 39, 34, 32, 36, 30, 32, 31,
];
export const chartPoint = (value: number, index: number): [number, number] => [
  35 + (index * 650) / (chartValues.length - 1),
  155 - value * 1.2,
];
export function Chart({ compact = false }: { compact?: boolean }) {
  return (
    <div className="chart">
      <div className="chart-legend">
        <span>
          <i /> p95 response time
        </span>
        <span className="muted">Fixture data · milliseconds</span>
      </div>
      <svg
        viewBox="0 0 700 170"
        role="img"
        aria-label="Sample p95 response time, rising to 320 milliseconds at 09:20 then returning to 124 milliseconds at 09:56"
      >
        <defs>
          <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#13B8A6" stopOpacity=".18" />
            <stop offset="100%" stopColor="#13B8A6" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[35, 80, 125].map((y, i) => (
          <g key={y}>
            <line
              x1="35"
              x2="690"
              y1={y}
              y2={y}
              stroke="#263849"
              strokeDasharray="3 5"
            />
            <text x="0" y={y + 4} fill="#A7B6C5" fontSize="10">
              {[400, 250, 100][i]}
            </text>
          </g>
        ))}
        <path
          d={`M35,155 ${chartValues.map((v, i) => `L${chartPoint(v, i).join(",")}`).join(" ")} L685,155 Z`}
          fill="url(#fill)"
        />
        <polyline
          points={chartValues
            .map((v, i) => chartPoint(v, i).join(","))
            .join(" ")}
          fill="none"
          stroke="#13B8A6"
          strokeWidth="2.5"
        />
        {!compact && (
          <>
            <line
              x1="607"
              x2="607"
              y1="20"
              y2="155"
              stroke="#F59E0B"
              strokeDasharray="4 4"
            />
            <text x="530" y="15" fill="#F59E0B" fontSize="10">
              Incident recorded · 09:42
            </text>
          </>
        )}
      </svg>
      <div className="chart-axis">
        <span>08:00</span>
        <span>08:30</span>
        <span>09:00</span>
        <span>09:30</span>
        <span>09:56</span>
      </div>
      <details>
        <summary>View chart data</summary>
        <p>
          30 sample observations, four minutes apart. Values in ms:{" "}
          {chartValues.map((v) => v * 4).join(", ")}.
        </p>
      </details>
    </div>
  );
}
