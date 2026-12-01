/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Home, BookOpen, History, Users, MessageCircle } from "lucide-react";
import { motion } from "motion/react";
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
    <div className="fixed bottom-4 left-0 right-0 z-40 px-4 pointer-events-none">
      <nav className="glass-floating-bar pointer-events-auto max-w-md mx-auto rounded-full border p-1.5 flex justify-between items-center">
        {tabs.map((item) => {
          const Icon = item.icon;
          const active = currentTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => onTabChange(item.id)}
              className="relative flex-1 flex flex-col items-center justify-center py-2 px-1 rounded-full cursor-pointer transition-transform active:scale-90"
              style={{
                color: active ? "var(--accent-soft-fg)" : "var(--text-secondary)",
              }}
            >
              {active && (
                <motion.span
                  layoutId="activeNavPill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  className="absolute inset-0 rounded-full border"
                  style={{
                    backgroundColor: "var(--accent-soft)",
                    borderColor: "var(--border-inner)",
                  }}
                />
              )}
              <span className="relative z-10 flex flex-col items-center">
                <Icon className={`w-4 h-4 mb-0.5 transition-transform ${active ? "scale-110" : ""}`} />
                <span className="text-[10px] font-bold tracking-tight">
                  {t(item.labelKey, language)}
                </span>
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
