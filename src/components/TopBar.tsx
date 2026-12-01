/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Languages } from "lucide-react";
import { AppLanguage } from "../types";
import { t } from "../localization";
import AvatarBadge from "./AvatarBadge";

interface TopBarProps {
  language: AppLanguage;
  onToggleLanguage: () => void;
  myAvatar: string;
  myPhoto: string;
  isProfileActive: boolean;
  onOpenProfile: () => void;
}

export default function TopBar({
  language,
  onToggleLanguage,
  myAvatar,
  myPhoto,
  isProfileActive,
  onOpenProfile,
}: TopBarProps) {
  return (
    <header className="fixed top-3 left-0 right-0 z-40 px-4 pointer-events-none">
      <div className="glass-floating-bar pointer-events-auto max-w-xl mx-auto h-14 px-4 rounded-full border flex items-center justify-between">
        <h1 className="font-serif text-lg font-bold tracking-tight pl-1">
          {t("app_name", language)}
        </h1>

        <div className="flex items-center gap-2">
          <button
            id="language-toggle-btn"
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-transform active:scale-95"
            style={{
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent-soft-fg)",
            }}
          >
            <Languages className="w-3.5 h-3.5" />
            <span>{t("language_toggle", language)}</span>
          </button>

          <button
            id="profile-btn"
            onClick={onOpenProfile}
            className="rounded-full p-0.5 cursor-pointer transition-transform active:scale-90 border-2"
            style={{
              borderColor: isProfileActive ? "var(--accent)" : "transparent",
            }}
            aria-label={t("profile_title", language)}
          >
            <AvatarBadge
              photoDataUrl={myPhoto}
              emoji={myAvatar}
              sizeClass="w-8 h-8"
              textSizeClass="text-base"
            />
          </button>
        </div>
      </div>
    </header>
  );
}
