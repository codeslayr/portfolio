import type { ProjectVisualVariant } from "@/types/portfolio";

interface ProjectVisualProps {
  variant: ProjectVisualVariant;
}

export function ProjectVisual({ variant }: ProjectVisualProps) {
  if (variant === "caregraph") {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/75 p-4">
        <svg
          aria-hidden="true"
          viewBox="0 0 360 190"
          className="h-auto w-full"
        >
          <defs>
            <radialGradient id="cg-glow" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.24" />
              <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="185" cy="95" r="82" fill="url(#cg-glow)" />

          {/* Multi-hop Neo4j edges */}
          <path
            d="M 62 96 C 108 42, 145 42, 184 56"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.75"
            strokeDasharray="4 5"
            className="animate-dash-flow"
          />
          <path
            d="M 62 96 C 108 148, 145 148, 184 134"
            fill="none"
            stroke="var(--accent-secondary)"
            strokeWidth="1.75"
            strokeDasharray="4 5"
            className="animate-dash-flow"
          />
          <line
            x1="184"
            y1="56"
            x2="294"
            y2="96"
            stroke="#f87171"
            strokeWidth="1.75"
          />
          <line
            x1="184"
            y1="134"
            x2="294"
            y2="96"
            stroke="var(--accent-secondary)"
            strokeWidth="1.75"
          />

          {/* Query node */}
          <rect
            x="16"
            y="76"
            width="86"
            height="40"
            rx="8"
            fill="var(--bg-surface-elevated)"
            stroke="var(--border-strong)"
          />
          <text
            x="59"
            y="94"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="10.5"
            fontWeight="600"
          >
            Patient Query
          </text>
          <text
            x="59"
            y="107"
            textAnchor="middle"
            fill="var(--accent)"
            fontSize="9.5"
          >
            &lt;10 ms firewall
          </text>

          {/* Neo4j node */}
          <rect
            x="138"
            y="34"
            width="96"
            height="42"
            rx="8"
            fill="var(--bg-surface-elevated)"
            stroke="var(--accent)"
          />
          <text
            x="186"
            y="52"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="10.5"
            fontWeight="600"
          >
            Warfarin + NSAID
          </text>
          <text
            x="186"
            y="66"
            textAnchor="middle"
            fill="#f87171"
            fontSize="9.5"
          >
            Neo4j 2-hop block
          </text>

          {/* pgvector node */}
          <rect
            x="138"
            y="114"
            width="96"
            height="42"
            rx="8"
            fill="var(--bg-surface-elevated)"
            stroke="var(--accent-secondary)"
          />
          <text
            x="186"
            y="132"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="10.5"
            fontWeight="600"
          >
            Metoprolol 25 mg
          </text>
          <text
            x="186"
            y="146"
            textAnchor="middle"
            fill="var(--accent-secondary)"
            fontSize="9.5"
          >
            pgvector exact lock
          </text>

          {/* Verified output shield */}
          <rect
            x="258"
            y="74"
            width="86"
            height="44"
            rx="8"
            fill="var(--bg-surface-elevated)"
            stroke="var(--accent-secondary)"
            strokeWidth="1.5"
          />
          <text
            x="301"
            y="93"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="10.5"
            fontWeight="600"
          >
            100% Grounded
          </text>
          <text
            x="301"
            y="108"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9.5"
          >
            50/50 clinical evals
          </text>
        </svg>
      </div>
    );
  }

  if (variant === "nexus") {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/75 p-4">
        <svg
          aria-hidden="true"
          viewBox="0 0 360 190"
          className="h-auto w-full"
        >
          {/* HNSW Vector Plane */}
          <rect
            x="18"
            y="22"
            width="104"
            height="64"
            rx="8"
            fill="var(--bg-surface-elevated)"
            stroke="var(--border-strong)"
          />
          <circle cx="42" cy="48" r="4" fill="var(--accent)" />
          <circle cx="64" cy="40" r="3.5" fill="var(--accent)" opacity="0.7" />
          <circle cx="88" cy="54" r="4.5" fill="var(--accent)" />
          <circle cx="55" cy="64" r="3" fill="var(--text-muted)" />
          <text
            x="70"
            y="78"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9.5"
          >
            768-dim HNSW
          </text>

          {/* Knowledge Graph Plane */}
          <rect
            x="18"
            y="104"
            width="104"
            height="64"
            rx="8"
            fill="var(--bg-surface-elevated)"
            stroke="var(--border-strong)"
          />
          <line
            x1="44"
            y1="128"
            x2="74"
            y2="122"
            stroke="var(--accent-secondary)"
            strokeWidth="1.4"
          />
          <line
            x1="74"
            y1="122"
            x2="96"
            y2="140"
            stroke="var(--accent-secondary)"
            strokeWidth="1.4"
          />
          <line
            x1="44"
            y1="128"
            x2="66"
            y2="144"
            stroke="var(--accent-secondary)"
            strokeWidth="1.4"
          />
          <circle cx="44" cy="128" r="4.5" fill="var(--accent-secondary)" />
          <circle cx="74" cy="122" r="4.5" fill="var(--accent-secondary)" />
          <circle cx="96" cy="140" r="4.5" fill="var(--accent-secondary)" />
          <circle cx="66" cy="144" r="3.5" fill="var(--text-primary)" />
          <text
            x="70"
            y="160"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9.5"
          >
            Neo4j Cypher hops
          </text>

          {/* RRF Convergence lines */}
          <path
            d="M 122 54 C 148 54, 150 95, 174 95"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="1.75"
            strokeDasharray="4 5"
            className="animate-dash-flow"
          />
          <path
            d="M 122 136 C 148 136, 150 95, 174 95"
            fill="none"
            stroke="var(--accent-secondary)"
            strokeWidth="1.75"
            strokeDasharray="4 5"
            className="animate-dash-flow"
          />

          {/* RRF Engine */}
          <rect
            x="174"
            y="69"
            width="72"
            height="52"
            rx="10"
            fill="var(--bg-surface-elevated)"
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <text
            x="210"
            y="92"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="11"
            fontWeight="600"
          >
            RRF Fusion
          </text>
          <text
            x="210"
            y="107"
            textAnchor="middle"
            fill="var(--accent)"
            fontSize="9.5"
          >
            HyDE + rerank
          </text>

          <line
            x1="246"
            y1="95"
            x2="268"
            y2="95"
            stroke="var(--accent)"
            strokeWidth="1.75"
          />

          {/* SSE Stream output */}
          <rect
            x="268"
            y="50"
            width="76"
            height="90"
            rx="8"
            fill="var(--bg-surface-elevated)"
            stroke="var(--border-strong)"
          />
          <rect
            x="278"
            y="64"
            width="52"
            height="6"
            rx="3"
            fill="var(--text-primary)"
            opacity="0.85"
          />
          <rect
            x="278"
            y="77"
            width="42"
            height="6"
            rx="3"
            fill="var(--text-muted)"
            opacity="0.55"
          />
          <rect
            x="278"
            y="93"
            width="48"
            height="14"
            rx="4"
            fill="var(--accent)"
            opacity="0.22"
          />
          <text x="302" y="103" textAnchor="middle" fill="var(--accent)" fontSize="8.5">
            [Cite #1]
          </text>
          <text
            x="306"
            y="128"
            textAnchor="middle"
            fill="var(--accent-secondary)"
            fontSize="9"
          >
            SSE Stream
          </text>
        </svg>
      </div>
    );
  }

  if (variant === "elicitation") {
    return (
      <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/75 p-4">
        <svg
          aria-hidden="true"
          viewBox="0 0 360 190"
          className="h-auto w-full"
        >
          {/* SVM hyperplane */}
          <line
            x1="46"
            y1="156"
            x2="220"
            y2="34"
            stroke="var(--accent)"
            strokeWidth="1.75"
            strokeDasharray="5 5"
            className="animate-dash-flow"
          />
          <circle cx="76" cy="72" r="6" fill="var(--accent-secondary)" />
          <circle cx="104" cy="54" r="5" fill="var(--accent-secondary)" opacity="0.8" />
          <circle cx="64" cy="102" r="5" fill="var(--accent-secondary)" opacity="0.65" />

          {/* Conflicting requirement cluster */}
          <circle cx="166" cy="120" r="18" fill="#f87171" opacity="0.16" />
          <circle cx="166" cy="120" r="6" fill="#f87171" />
          <circle cx="192" cy="102" r="5" fill="#f87171" opacity="0.8" />

          <rect
            x="232"
            y="44"
            width="110"
            height="102"
            rx="8"
            fill="var(--bg-surface-elevated)"
            stroke="var(--border-strong)"
          />
          <text
            x="287"
            y="68"
            textAnchor="middle"
            fill="var(--text-primary)"
            fontSize="10.5"
            fontWeight="600"
          >
            SBERT + FAISS
          </text>
          <text
            x="287"
            y="88"
            textAnchor="middle"
            fill="#f87171"
            fontSize="9.5"
          >
            Conflict isolated
          </text>
          <text
            x="287"
            y="112"
            textAnchor="middle"
            fill="var(--accent)"
            fontSize="13"
            fontWeight="600"
          >
            25 Metrics
          </text>
          <text
            x="287"
            y="129"
            textAnchor="middle"
            fill="var(--text-muted)"
            fontSize="9"
          >
            Empirical benchmark
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/75 p-4">
      <svg aria-hidden="true" viewBox="0 0 360 190" className="h-auto w-full">
        {/* Molecular ring view */}
        <polygon
          points="76,56 106,73 106,108 76,125 46,108 46,73"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.75"
        />
        <circle cx="76" cy="56" r="4" fill="var(--accent)" />
        <circle cx="106" cy="108" r="4" fill="var(--accent)" />
        <circle cx="46" cy="108" r="4" fill="var(--accent)" />

        {/* Textual LLM embedding view */}
        <rect
          x="42"
          y="140"
          width="70"
          height="24"
          rx="5"
          fill="var(--bg-surface-elevated)"
          stroke="var(--accent-secondary)"
        />
        <text
          x="77"
          y="155"
          textAnchor="middle"
          fill="var(--accent-secondary)"
          fontSize="9.5"
        >
          LLM Embed
        </text>

        <path
          d="M 110 92 L 182 95"
          stroke="var(--accent)"
          strokeWidth="1.75"
          strokeDasharray="4 5"
          className="animate-dash-flow"
        />
        <path
          d="M 112 152 C 148 152, 152 104, 182 100"
          fill="none"
          stroke="var(--accent-secondary)"
          strokeWidth="1.75"
          strokeDasharray="4 5"
          className="animate-dash-flow"
        />

        <rect
          x="182"
          y="66"
          width="154"
          height="64"
          rx="10"
          fill="var(--bg-surface-elevated)"
          stroke="var(--border-strong)"
        />
        <text
          x="259"
          y="93"
          textAnchor="middle"
          fill="var(--text-primary)"
          fontSize="11"
          fontWeight="600"
        >
          Multi-View DDI Fusion
        </text>
        <text
          x="259"
          y="112"
          textAnchor="middle"
          fill="var(--text-muted)"
          fontSize="9.5"
        >
          Structure + Clinical Context
        </text>
      </svg>
    </div>
  );
}
