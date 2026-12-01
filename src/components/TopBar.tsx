/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Languages } from "lucide-react";
import { AppLanguage } from "../types";
import { t } from "../localization";

interface TopBarProps {
  language: AppLanguage;
  onToggleLanguage: () => void;
}

export default function TopBar({ language, onToggleLanguage }: TopBarProps) {
  return (
    <header
      className="fixed top-0 left-0 w-full z-40 h-16 px-5 flex items-center justify-between border-b backdrop-blur-md"
      style={{
        backgroundColor: "var(--bg-card)",
        borderColor: "var(--border-subtle)",
      }}
    >
      <h1 className="font-serif text-xl font-bold tracking-tight">
        {t("app_name", language)}
      </h1>

      <button
        id="language-toggle-btn"
        onClick={onToggleLanguage}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-transform active:scale-95"
        style={{
          backgroundColor: "var(--accent-soft)",
          color: "var(--accent-soft-fg)",
        }}
      >
        <Languages className="w-4 h-4" />
        <span>{t("language_toggle", language)}</span>
      </button>
    </header>
  );
}
