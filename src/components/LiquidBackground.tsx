/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { SpiritualState } from "../types";

interface LiquidBackgroundProps {
  state: SpiritualState;
}

export default function LiquidBackground({ state }: LiquidBackgroundProps) {
  const palette =
    state === "GODS_CHILD"
      ? {
          orb1: "rgba(251, 191, 36, 0.34)",
          orb2: "rgba(139, 92, 246, 0.24)",
          orb3: "rgba(56, 189, 248, 0.2)",
        }
      : state === "DRIFTING"
      ? {
          orb1: "rgba(233, 195, 73, 0.2)",
          orb2: "rgba(59, 130, 246, 0.22)",
          orb3: "rgba(99, 102, 241, 0.22)",
        }
      : {
          orb1: "rgba(239, 68, 68, 0.3)",
          orb2: "rgba(249, 115, 22, 0.22)",
          orb3: "rgba(153, 27, 27, 0.35)",
        };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      <motion.div
        animate={{
          x: [0, 35, -20, 0],
          y: [0, -25, 20, 0],
          scale: [1, 1.12, 0.96, 1],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-20 w-80 h-80 rounded-full blur-3xl"
        style={{ background: palette.orb1 }}
      />
      <motion.div
        animate={{
          x: [0, -30, 25, 0],
          y: [0, 30, -20, 0],
          scale: [1, 0.94, 1.1, 1],
        }}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/3 -right-24 w-96 h-96 rounded-full blur-3xl"
        style={{ background: palette.orb2 }}
      />
      <motion.div
        animate={{
          x: [0, 25, -30, 0],
          y: [0, -20, 15, 0],
          scale: [1, 1.08, 0.95, 1],
        }}
        transition={{ duration: 19, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-24 left-1/4 w-80 h-80 rounded-full blur-3xl"
        style={{ background: palette.orb3 }}
      />
    </div>
  );
}
