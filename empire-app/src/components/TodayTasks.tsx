"use client";

import { useState, useTransition } from "react";

type Task = {
  id: string;
  title: string;
  meta: string;
  done: boolean;
};

const DEFAULT_TASKS: Task[] = [
  { id: "t1", title: "Lire le manifeste de L'Empire", meta: "10 min · Introduction", done: true },
  { id: "t2", title: "Module Mindset — Vidéo 1/3", meta: "38 min · School", done: false },
  { id: "t3", title: "Premier exercice WHY (journal)", meta: "25 min · Écrit", done: false },
];

export function TodayTasks({ initialTasks = DEFAULT_TASKS }: { initialTasks?: Task[] }) {
  const [tasks, setTasks] = useState(initialTasks);
  const [flashingId, setFlashingId] = useState<string | null>(null);
  const [, startTransition] = useTransition();

  function toggleTask(id: string) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;

    const wasBeingChecked = !task.done;

    // Optimistic UI update
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );

    // Flash animation only on check (not on uncheck)
    if (wasBeingChecked) {
      setFlashingId(id);
      setTimeout(() => setFlashingId(null), 700);
    }

    // TODO: persist via server action
    startTransition(async () => {
      // await toggleTaskAction(id, !task.done);
    });
  }

  const completedCount = tasks.filter((t) => t.done).length;

  return (
    <div>
      <div className="flex items-baseline justify-between mb-4">
        <h3 className="font-display text-xl text-[var(--color-bone)]">Tes 3 actions</h3>
        <span className="font-mono text-xs text-[var(--color-bone-mute)]">
          {completedCount}/{tasks.length}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {tasks.map((task) => {
          const isFlashing = flashingId === task.id;
          return (
            <button
              key={task.id}
              onClick={() => toggleTask(task.id)}
              className="flex items-start gap-3 py-3 border-b border-[var(--color-hairline)] text-left w-full group hover:bg-[rgba(200,164,76,0.02)] transition-colors relative overflow-hidden"
            >
              {/* Flash overlay */}
              {isFlashing && (
                <span
                  aria-hidden
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent, rgba(228, 201, 122, 0.25), transparent)",
                    animation: "flash 0.7s ease-out",
                  }}
                />
              )}

              <div
                className={`w-5 h-5 border flex-shrink-0 mt-0.5 grid place-items-center transition-all duration-300
                  ${task.done
                    ? "bg-[var(--color-gold)] border-[var(--color-gold)] scale-100"
                    : "border-[var(--color-hairline-strong)] group-hover:border-[var(--color-gold)] scale-90 group-hover:scale-100"
                  }
                `}
              >
                {task.done && (
                  <svg
                    className="text-[var(--color-ink)]"
                    width="12"
                    height="12"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div
                  className={`text-sm transition-colors ${
                    task.done
                      ? "text-[var(--color-bone-faint)] line-through"
                      : "text-[var(--color-bone-dim)] group-hover:text-[var(--color-bone)]"
                  }`}
                >
                  {task.title}
                </div>
                <div className="font-mono text-[0.6875rem] text-[var(--color-bone-mute)] tracking-[0.05em]">
                  {task.meta}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Celebration when all done */}
      {completedCount === tasks.length && (
        <div className="mt-4 p-3 border border-[var(--color-gold)] bg-[rgba(200,164,76,0.05)] text-center fade-up">
          <div className="font-display italic text-sm text-[var(--color-gold)]">
            ★ Jour validé. Demain, on remet ça.
          </div>
        </div>
      )}

      <style>{`
        @keyframes flash {
          0% { opacity: 0; transform: translateX(-100%); }
          50% { opacity: 1; }
          100% { opacity: 0; transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
}
