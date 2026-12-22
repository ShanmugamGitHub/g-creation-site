import { useId } from "react";
import { cx } from "@/lib/utils";

export type ApproachPhaseId = "understand" | "create" | "grow";

type StageNode = {
  index: number;
  code: string;
  label: string;
  phase: ApproachPhaseId;
  x: number;
  y: number;
};

const STAGE_NODES: StageNode[] = [
  { index: 0, code: "01", label: "Discover", phase: "understand", x: 132, y: 128 },
  { index: 1, code: "02", label: "Strategize", phase: "understand", x: 246, y: 78 },
  { index: 2, code: "03", label: "Create", phase: "create", x: 394, y: 78 },
  { index: 3, code: "04", label: "Launch", phase: "create", x: 508, y: 128 },
  { index: 4, code: "05", label: "Optimize", phase: "grow", x: 320, y: 322 },
];

export function ApproachVisual({
  activeIndex,
  activePhase,
  className,
}: {
  activeIndex: number;
  activePhase: ApproachPhaseId;
  className?: string;
}) {
  const uid = useId().replace(/:/g, "");
  const beamId = `${uid}-approach-beam`;

  const isUnderstand = activePhase === "understand";
  const isCreate = activePhase === "create";
  const isGrow = activePhase === "grow";

  return (
    <div
      className={cx(
        "relative aspect-[16/10] max-h-[240px] w-full overflow-hidden rounded-media border border-silver/15 bg-ink-elevated",
        className
      )}
    >
      {/* Subtle architectural cobalt radial illumination */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 74% 68% at 50% 48%, rgba(40, 107, 238, 0.2), rgba(8, 26, 43, 0.35) 58%, transparent 86%)",
        }}
      />

      <svg
        viewBox="0 0 640 400"
        preserveAspectRatio="xMidYMid meet"
        fill="none"
        aria-hidden="true"
        className="relative h-full w-full"
      >
        <defs>
          <linearGradient id={beamId} x1="96" y1="78" x2="544" y2="322" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#6EA8FF" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#286BEE" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#F5F2EC" stopOpacity="0.2" />
          </linearGradient>
        </defs>

        {/* Calibrated architectural datum axes */}
        <line x1="56" y1="200" x2="584" y2="200" stroke="rgba(217,224,232,0.08)" strokeWidth="1" />
        <line x1="320" y1="46" x2="320" y2="354" stroke="rgba(217,224,232,0.08)" strokeWidth="1" />

        {/* Continuous key-loop base circuit */}
        <rect
          x="96"
          y="78"
          width="448"
          height="244"
          rx="122"
          stroke="rgba(217,224,232,0.16)"
          strokeWidth="2"
        />

        {/* Phase I arc: Understand (left curve -> top-left straightaway) */}
        <path
          d="M 96 200 A 122 122 0 0 1 218 78 H 302"
          stroke={isUnderstand ? "#6EA8FF" : "rgba(217,224,232,0.16)"}
          strokeWidth={isUnderstand ? "3" : "1.5"}
          strokeLinecap="round"
          className="transition-colors duration-300 motion-reduce:transition-none"
        />

        {/* Phase II arc: Create (top-right straightaway -> right-upper curve) */}
        <path
          d="M 338 78 H 422 A 122 122 0 0 1 544 200"
          stroke={isCreate ? "#6EA8FF" : "rgba(217,224,232,0.16)"}
          strokeWidth={isCreate ? "3" : "1.5"}
          strokeLinecap="round"
          className="transition-colors duration-300 motion-reduce:transition-none"
        />

        {/* Phase III arc: Grow & feedback return (right lower -> Optimize -> left lower -> Discover) */}
        <path
          d="M 544 200 A 122 122 0 0 1 422 322 H 218 A 122 122 0 0 1 96 200"
          stroke={isGrow ? "#6EA8FF" : "rgba(217,224,232,0.16)"}
          strokeWidth={isGrow ? "3" : "1.5"}
          strokeLinecap="round"
          className="transition-colors duration-300 motion-reduce:transition-none"
        />

        {/* Directional feedback chevron returning from Optimize into Understand */}
        <path
          d="M 88 214 L 96 198 L 105 213"
          stroke={isGrow || isUnderstand ? "#F5F2EC" : "rgba(217,224,232,0.45)"}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-colors duration-300 motion-reduce:transition-none"
        />

        {/* Central key-tooth architectural core */}
        <circle
          cx="320"
          cy="200"
          r="54"
          fill="#081A2B"
          stroke={`url(#${beamId})`}
          strokeWidth="1.25"
        />
        <circle
          cx="320"
          cy="200"
          r="38"
          fill="#0F2740"
          stroke="rgba(217,224,232,0.18)"
          strokeWidth="1"
        />
        {/* Minimalist geometric key-tooth motif inside core */}
        <path
          d="M 304 200 H 336 M 326 200 V 210 M 334 200 V 207"
          stroke="#F5F2EC"
          strokeOpacity="0.82"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle
          cx="302"
          cy="200"
          r="7"
          fill="#081A2B"
          stroke="#6EA8FF"
          strokeWidth="1.5"
        />

        {/* Phase sector micro-labels */}
        <text
          x="96"
          y="36"
          fill={isUnderstand ? "#6EA8FF" : "#B6C2D0"}
          fontSize="12"
          fontWeight="500"
          letterSpacing="0.14em"
          className="font-mono uppercase transition-colors duration-300 motion-reduce:transition-none"
        >
          I · UNDERSTAND
        </text>
        <text
          x="544"
          y="36"
          textAnchor="end"
          fill={isCreate ? "#6EA8FF" : "#B6C2D0"}
          fontSize="12"
          fontWeight="500"
          letterSpacing="0.14em"
          className="font-mono uppercase transition-colors duration-300 motion-reduce:transition-none"
        >
          II · CREATE
        </text>
        <text
          x="320"
          y="378"
          textAnchor="middle"
          fill={isGrow ? "#6EA8FF" : "#B6C2D0"}
          fontSize="12"
          fontWeight="500"
          letterSpacing="0.14em"
          className="font-mono uppercase transition-colors duration-300 motion-reduce:transition-none"
        >
          III · GROW — FEEDBACK LOOP
        </text>

        {/* Five numbered stage nodes */}
        {STAGE_NODES.map((node) => {
          const isActiveNode = node.index === activeIndex;
          const isActivePhaseNode = node.phase === activePhase;
          const boxW = 114;
          const boxH = 42;
          const left = node.x - boxW / 2;
          const top = node.y - boxH / 2;

          return (
            <g key={node.code}>
              <rect
                x={left}
                y={top}
                width={boxW}
                height={boxH}
                rx="10"
                fill={
                  isActiveNode
                    ? "#286BEE"
                    : isActivePhaseNode
                      ? "#143252"
                      : "#081A2B"
                }
                stroke={
                  isActiveNode
                    ? "#F5F2EC"
                    : isActivePhaseNode
                      ? "#6EA8FF"
                      : "rgba(217,224,232,0.22)"
                }
                strokeWidth={isActiveNode ? "1.75" : "1.1"}
                className="transition-colors duration-300 motion-reduce:transition-none"
              />
              {/* Warm ivory specular top edge on active node */}
              {isActiveNode && (
                <line
                  x1={left + 10}
                  y1={top}
                  x2={left + boxW - 10}
                  y2={top}
                  stroke="#F5F2EC"
                  strokeWidth="1.5"
                />
              )}
              <text
                x={left + 14}
                y={node.y + 4.5}
                fill={isActiveNode ? "#FFFFFF" : isActivePhaseNode ? "#6EA8FF" : "#B6C2D0"}
                fontSize="12"
                fontWeight="500"
                className="font-mono transition-colors duration-300 motion-reduce:transition-none"
              >
                {node.code}
              </text>
              <text
                x={left + 38}
                y={node.y + 5}
                fill={isActiveNode || isActivePhaseNode ? "#FFFFFF" : "#B6C2D0"}
                fontSize="13"
                fontWeight="500"
                className="font-display transition-colors duration-300 motion-reduce:transition-none"
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
