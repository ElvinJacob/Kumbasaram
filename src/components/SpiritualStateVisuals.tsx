/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { SpiritualState } from "../types";

interface SpiritualStateVisualsProps {
  state: SpiritualState;
}

export default function SpiritualStateVisuals({ state }: SpiritualStateVisualsProps) {
  if (state === "GODS_CHILD") {
    return (
      <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
        {/* Soft radiant glow */}
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.75, 0.45] }}
          transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-2 rounded-full bg-amber-300/40 blur-xl"
        />
        {/* Bobbing halo + star */}
        <motion.div
          animate={{ y: [-4, 4, -4] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex flex-col items-center justify-center"
        >
          <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-label="God's Child">
            <ellipse
              cx="48"
              cy="20"
              rx="22"
              ry="6"
              stroke="#F59E0B"
              strokeWidth="4"
              fill="rgba(253, 224, 71, 0.2)"
            />
            <circle cx="48" cy="54" r="24" fill="#FEF08A" stroke="#F59E0B" strokeWidth="3" />
            <path
              d="M48 39L51.8 47.4L61 48.5L54.2 54.8L56 63.8L48 59.3L40 63.8L41.8 54.8L35 48.5L44.2 47.4L48 39Z"
              fill="#D97706"
            />
          </svg>
        </motion.div>
      </div>
    );
  }

  if (state === "DRIFTING") {
    return (
      <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
        <motion.div
          animate={{ opacity: [0.3, 0.65, 0.3] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-3 rounded-full bg-amber-400/20 blur-xl"
        />
        <motion.div
          animate={{ x: [-5, 5, -5] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          className="relative"
        >
          <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-label="Drifting">
            <path
              d="M28 66H68C75.7 66 82 59.7 82 52C82 44.8 76.5 38.9 69.5 38.1C67.3 28.4 58.6 21 48 21C35.8 21 26 30.8 26 43C26 43.7 26 44.3 26.1 45C20.4 46.4 16 51.6 16 57.8C16 62.3 21.4 66 28 66Z"
              fill="#475569"
              stroke="#94A3B8"
              strokeWidth="2.5"
            />
            <circle cx="48" cy="48" r="7" fill="#E9C349" opacity="0.85" />
          </svg>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
      {/* Pulsing crimson aura */}
      <motion.div
        animate={{ scale: [1, 1.22, 1], opacity: [0.5, 0.85, 0.5] }}
        transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-2 rounded-full bg-red-600/35 blur-xl"
      />
      {/* Floating embers */}
      <motion.span
        animate={{ y: [0, -18, -28], opacity: [0, 1, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: 0 }}
        className="absolute left-6 bottom-6 w-2 h-2 rounded-full bg-orange-400"
      />
      <motion.span
        animate={{ y: [0, -22, -32], opacity: [0, 1, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, delay: 0.7 }}
        className="absolute right-6 bottom-8 w-1.5 h-1.5 rounded-full bg-red-400"
      />
      <motion.div
        animate={{ scale: [1, 1.07, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <svg width="96" height="96" viewBox="0 0 96 96" fill="none" aria-label="Devil's Child">
          {/* Horns */}
          <path d="M28 36C24 22 30 16 35 20L38 32Z" fill="#DC2626" />
          <path d="M68 36C72 22 66 16 61 20L58 32Z" fill="#DC2626" />
          {/* Head */}
          <circle cx="48" cy="52" r="24" fill="#7F1D1D" stroke="#EF4444" strokeWidth="3" />
          {/* Eyes */}
          <path d="M36 46L44 50L37 53Z" fill="#FCA5A5" />
          <path d="M60 46L52 50L59 53Z" fill="#FCA5A5" />
          {/* Grimace */}
          <path
            d="M38 62C42 58 54 58 58 62"
            stroke="#FCA5A5"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}
