/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Home, BookOpen, History, Users, MessageCircle } from "lucide-react";
import { AppLanguage, Tab } from "../types";
import { t } from "../localization";

interface BottomNavProps {
  currentTab: Tab;
  language: AppLanguage;
  onTabChange: (tab: Tab) => void;
}

export default function BottomNav({ currentTab, language, onTabChange }: BottomNavProps) {
  const tabs: { id: Tab; labelKey: string; icon: typeof Home }[] = [
    { id: "home", labelKey: "home", icon: Home },
    { id: "guidance", labelKey: "guidance", icon: BookOpen },
    { id: "history", labelKey: "history", icon: History },
    { id: "squad", labelKey: "squad", icon: Users },
    { id: "chat", labelKey: "chat", icon: MessageCircle },
  ];

  return (
    <nav
      className="fixed bottom-0 left-0 w-full z-40 border-t px-2 py-2.5 flex justify-around items-center backdrop-blur-md"
      style={{
        backgroundColor: "var(--bg-card)",
        borderColor: "var(--border-subtle)",
      }}
    >
      {tabs.map((item) => {
        const Icon = item.icon;
        const active = currentTab === item.id;
        return (
          <button
            key={item.id}
            id={`nav-${item.id}`}
            onClick={() => onTabChange(item.id)}
            className="flex flex-col items-center justify-center px-3.5 py-1.5 rounded-full transition-all cursor-pointer active:scale-95"
            style={
              active
                ? {
                    backgroundColor: "var(--accent-soft)",
                    color: "var(--accent-soft-fg)",
                  }
                : { color: "var(--text-secondary)" }
            }
          >
            <Icon className="w-5 h-5 mb-0.5" />
            <span className="text-[11px] font-semibold">{t(item.labelKey, language)}</span>
          </button>
        );
      })}
    </nav>
  );
}
