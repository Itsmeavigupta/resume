"use client";

import { useReducer, useEffect, useRef, useMemo, useCallback } from "react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Status = "idle" | "loading" | "success" | "error";
type Action = { type: "START" } | { type: "SUCCESS" } | { type: "FAIL" } | { type: "RESET" };

interface State {
  status: Status;
  log: string[];
}

const INITIAL_STATE: State = { status: "idle", log: [] };
const MAX_LOG = 6;

function appendLog(log: string[], from: Status, to: Status): string[] {
  const next = [...log, `Transition: ${from} → ${to}`];
  return next.length > MAX_LOG ? next.slice(-MAX_LOG) : next;
}

function reducer(state: State, action: Action): State {
  const { status } = state;
  switch (action.type) {
    case "START":
      if (status !== "idle") return state;
      return { status: "loading", log: appendLog(state.log, "idle", "loading") };
    case "SUCCESS":
      if (status !== "loading") return state;
      return { status: "success", log: appendLog(state.log, "loading", "success") };
    case "FAIL":
      if (status !== "loading") return state;
      return { status: "error", log: appendLog(state.log, "loading", "error") };
    case "RESET":
      if (status !== "success" && status !== "error") return state;
      return { status: "idle", log: appendLog(state.log, status, "idle") };
    default:
      return state;
  }
}

const STATUS_CONFIG: Record<Status, { label: string; variant: "default" | "outline" | "accent" }> = {
  idle: { label: "IDLE", variant: "outline" },
  loading: { label: "LOADING", variant: "default" },
  success: { label: "SUCCESS", variant: "accent" },
  error: { label: "ERROR", variant: "outline" },
};

export function StateMachineLab() {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const isLoading = state.status === "loading";
  const canReset = useMemo(() => state.status === "success" || state.status === "error", [state.status]);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isLoading) return;
    clearTimer();
    timerRef.current = setTimeout(() => dispatch({ type: "SUCCESS" }), 1000);
    return clearTimer;
  }, [isLoading, clearTimer]);

  useEffect(() => clearTimer, [clearTimer]);

  const cfg = STATUS_CONFIG[state.status];

  return (
    <GlassPanel className="p-8">
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h3 className="font-mono text-xs uppercase tracking-wider text-primary">State Machine</h3>
          <Badge variant={cfg.variant}
            className={state.status === "error" ? "border-destructive text-destructive" : ""}>
            {cfg.label}
          </Badge>
        </div>

        <div className="rounded-lg border border-border bg-background/40 p-4">
          <p className="mb-2 font-mono text-xs text-muted-foreground">Transition Log</p>
          <div className="flex min-h-24 flex-col gap-2">
            {state.log.length === 0 ? (
              <p className="font-mono text-xs text-muted-foreground">No transitions yet.</p>
            ) : (
              state.log.map((entry, i) => (
                <p key={`${i}-${entry}`} className="font-mono text-xs text-foreground/80">{entry}</p>
              ))
            )}
          </div>
        </div>

        <div className="flex gap-4">
          <Button size="sm" onClick={() => dispatch({ type: "START" })}
            disabled={state.status !== "idle"}>
            Start
          </Button>
          <Button size="sm" variant="destructive" onClick={() => { clearTimer(); dispatch({ type: "FAIL" }); }}
            disabled={!isLoading}>
            Force Error
          </Button>
          <Button size="sm" variant="outline" onClick={() => dispatch({ type: "RESET" })}
            disabled={!canReset}>
            Reset
          </Button>
        </div>
      </div>
    </GlassPanel>
  );
}
