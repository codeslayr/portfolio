"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck, Sparkles, Terminal } from "lucide-react";
import type { WorkbenchScenario } from "@/types/portfolio";
import { SpotlightSurface } from "@/components/primitives/SpotlightSurface";
import { crispEase } from "@/lib/motion";

interface SystemWorkbenchProps {
  scenarios: WorkbenchScenario[];
}

export function SystemWorkbench({ scenarios }: SystemWorkbenchProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [activeStageIndex, setActiveStageIndex] = useState<number>(2);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  function selectTab(nextIndex: number, moveFocus = false) {
    setSelectedIndex(nextIndex);
    setActiveStageIndex(2);
    if (moveFocus) {
      const btn = tabRefs.current[nextIndex];
      btn?.focus();
      btn?.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
  }

  function handleTabKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = scenarios.length;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      selectTab((index + 1) % count, true);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      selectTab((index - 1 + count) % count, true);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectTab(0, true);
    } else if (e.key === "End") {
      e.preventDefault();
      selectTab(count - 1, true);
    }
  }

  return (
    <SpotlightSurface className="mt-14 shadow-lg shadow-black/[0.06]">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)]/65 px-5 pt-3 sm:flex-row sm:items-center sm:px-7">
        <div
          role="tablist"
          aria-label="Interactive system architecture traces"
          className="flex overflow-x-auto"
        >
          {scenarios.map((scenario, index) => {
            const isSelected = index === selectedIndex;
            return (
              <button
                key={scenario.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`wb-tab-${scenario.id}`}
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => selectTab(index)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className="min-h-12 shrink-0 cursor-pointer px-4 pb-3 text-[length:var(--text-sm)] font-medium whitespace-nowrap text-[var(--text-muted)] transition-[color] duration-150 ease-out hover:text-[var(--text-primary)]"
              >
                {scenario.tabLabel}
              </button>
            );
          })}
        </div>

        <p className="hidden pb-3 tabular-nums text-[length:var(--text-sm)] text-[var(--accent)] lg:block">
          {scenarios[selectedIndex]?.totalLatency}
        </p>
      </div>

      {scenarios.map((scenario, sIdx) => {
        const isSelected = sIdx === selectedIndex;
        const inspectedStage =
          scenario.stages[activeStageIndex] ?? scenario.stages[0];

        return (
          <div
            key={scenario.id}
            role="tabpanel"
            id={`wb-panel-${scenario.id}`}
            aria-labelledby={`wb-tab-${scenario.id}`}
            hidden={!isSelected}
          >
            {isSelected && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={scenario.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={crispEase}
                  className="space-y-7 p-5 sm:p-8"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-[length:var(--text-sm)] text-[var(--text-muted)]">
                      <Terminal
                        aria-hidden="true"
                        className="h-4 w-4 text-[var(--accent)]"
                      />
                      <span>{scenario.systemName}</span>
                    </div>
                    <span className="tabular-nums text-[length:var(--text-sm)] font-medium text-[var(--accent-secondary)] lg:hidden">
                      {scenario.totalLatency}
                    </span>
                  </div>

                  {/* Interactive Node Pipeline */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4">
                    {scenario.stages.map((stage, stageIdx) => {
                      const isFocusedStage = stageIdx === activeStageIndex;
                      return (
                        <button
                          key={stage.id}
                          type="button"
                          onMouseEnter={() => setActiveStageIndex(stageIdx)}
                          onFocus={() => setActiveStageIndex(stageIdx)}
                          onClick={() => setActiveStageIndex(stageIdx)}
                          aria-pressed={isFocusedStage}
                          className={`group flex min-h-12 cursor-pointer flex-col justify-between rounded-xl border p-4 text-left transition-[border-color,background-color,transform] duration-150 ease-out active:scale-[0.99] ${
                            isFocusedStage
                              ? "border-[var(--accent)] bg-[var(--bg-surface-elevated)]"
                              : "border-[var(--border-subtle)] bg-[var(--bg-canvas)]/55 hover:border-[var(--border-strong)]"
                          }`}
                        >
                          <div className="flex w-full items-start justify-between gap-2">
                            <span className="text-[length:var(--text-sm)] leading-[1.35] font-semibold text-[var(--text-primary)]">
                              {stage.node}
                            </span>
                            <span className="shrink-0 whitespace-nowrap tabular-nums text-[length:var(--text-sm)] leading-[1.35] text-[var(--accent)]">
                              {stage.metric}
                            </span>
                          </div>
                          <p className="mt-2.5 text-[length:var(--text-sm)] leading-[1.45] text-[var(--text-muted)]">
                            {stage.detail}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {/* Request -> Grounded Output Trace */}
                  <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-subtle)] pt-6 md:grid-cols-12 md:gap-6">
                    <div className="space-y-1.5 md:col-span-5">
                      <p className="flex items-center gap-1.5 text-[length:var(--text-sm)] font-medium text-[var(--text-primary)]">
                        <Sparkles
                          aria-hidden="true"
                          className="h-3.5 w-3.5 text-[var(--accent)]"
                        />
                        <span>Incoming payload · {inspectedStage.node}</span>
                      </p>
                      <p className="text-[length:var(--text-sm)] leading-[1.6] text-[var(--text-muted)]">
                        &ldquo;{scenario.queryPrompt}&rdquo;
                      </p>
                    </div>

                    <div className="space-y-1.5 md:col-span-7 md:border-l md:border-[var(--border-subtle)] md:pl-6">
                      <p className="flex items-center gap-1.5 text-[length:var(--text-sm)] font-medium text-[var(--text-primary)]">
                        <ShieldCheck
                          aria-hidden="true"
                          className="h-4 w-4 text-[var(--accent-secondary)]"
                        />
                        <span>Deterministic verified response</span>
                      </p>
                      <p className="text-[length:var(--text-sm)] leading-[1.6] text-[var(--text-muted)]">
                        {scenario.verifiedOutput}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </div>
        );
      })}
    </SpotlightSurface>
  );
}
