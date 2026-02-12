"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { GlassPanel } from "@/components/ui/glass-panel";
import { Button } from "@/components/ui/button";
import {
  MotionStagger,
  MotionStaggerItem,
} from "@/components/animations/motion-primitives";
import { MOTION } from "@/lib/constants";
import { animationSpeedOptions, previewItems } from "@/lib/lab-data";

export function MotionLab() {
  const [speedIndex, setSpeedIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [replayKey, setReplayKey] = useState(0);

  // ── Detect system prefers-reduced-motion ──
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  const isReduced = prefersReduced || reducedMotion;
  const multiplier = animationSpeedOptions[speedIndex].multiplier;
  const staggerDelay = isReduced ? 0 : MOTION.stagger.normal * multiplier;

  const replay = useCallback(() => {
    setReplayKey((k) => k + 1);
  }, []);

  const cycleSpeed = useCallback(() => {
    setSpeedIndex((i) => (i + 1) % animationSpeedOptions.length);
    replay();
  }, [replay]);

  const toggleReduced = useCallback(() => {
    setReducedMotion((v) => !v);
    replay();
  }, [replay]);

  const speedLabel = useMemo(
    () => animationSpeedOptions[speedIndex].label,
    [speedIndex]
  );

  return (
    <GlassPanel className="p-8">
      <h3 className="mb-2 font-mono text-xs uppercase tracking-wider text-primary">
        Motion System
      </h3>
      <p className="mb-6 text-sm text-muted-foreground">
        Stagger orchestration with speed and reduced-motion controls.
      </p>

      {/* ── Controls ── */}
      <div className="mb-8 flex flex-wrap gap-4">
        <Button
          variant={speedIndex === 0 ? "outline" : "default"}
          size="sm"
          onClick={cycleSpeed}
          aria-pressed={speedIndex > 0}
        >
          Speed: {speedLabel}
        </Button>
        <Button
          variant={isReduced ? "default" : "outline"}
          size="sm"
          onClick={toggleReduced}
          aria-pressed={reducedMotion}
        >
          Reduced Motion: {isReduced ? "On" : "Off"}
        </Button>
        <Button variant="ghost" size="sm" onClick={replay}>
          Replay ↻
        </Button>
      </div>

      {/* ── Status ── */}
      <div className="mb-8 flex gap-8 font-mono text-xs text-muted-foreground">
        <span>Stagger: {staggerDelay.toFixed(2)}s</span>
        <span>System: {prefersReduced ? "reduced" : "normal"}</span>
      </div>

      {/* ── Preview Grid ── */}
      <MotionStagger key={replayKey} staggerDelay={staggerDelay} className="grid grid-cols-2 gap-4 md:grid-cols-3">
        {previewItems.map((item) => (
          <MotionStaggerItem key={item.id}>
            <div className="flex items-center justify-center rounded-lg border border-border bg-muted/30 p-6">
              <span className="font-mono text-xs text-foreground/80">
                {item.label}
              </span>
            </div>
          </MotionStaggerItem>
        ))}
      </MotionStagger>
    </GlassPanel>
  );
}
