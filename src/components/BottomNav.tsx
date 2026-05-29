/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Home, BookOpen, Church, Smile } from "lucide-react";
import { AppTab } from "../types";

interface BottomNavProps {
  currentTab: AppTab;
  onTabChange: (tab: AppTab) => void;
}

export default function BottomNav({ currentTab, onTabChange }: BottomNavProps) {
  const tabs = [
    {
      id: "home" as AppTab,
      label: "ഹോം",
      icon: Home,
    },
    {
      id: "reflect" as AppTab,
      label: "ചിന്ത",
      icon: BookOpen,
    },
    {
      id: "sacrament" as AppTab,
      label: "കൂദാശ",
      icon: Church,
    },
    {
      id: "kids" as AppTab,
      label: "കുട്ടികൾ",
      icon: Smile,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pb-5 pt-2 border-t border-surface-container bg-surface-container-low shadow-lg rounded-t-2xl">
      {tabs.map((tab) => {
        const IconComponent = tab.icon;
        const isActive = currentTab === tab.id;

        return (
          <button
            key={tab.id}
            id={`nav-${tab.id}`}
            onClick={() => onTabChange(tab.id)}
            className={`flex flex-col items-center justify-center py-2 px-5 rounded-full transition-all duration-300 relative nav-tab-interactive cursor-pointer group ${
              isActive
                ? "bg-secondary-container text-on-secondary-container scale-105 shadow-sm font-semibold"
                : "text-on-surface-variant hover:bg-surface-container-high/60 hover:text-on-surface"
            }`}
          >
            {/* Soft ripple background on tap */}
            <IconComponent
              className={`w-5 h-5 mb-0.5 transition-transform duration-300 nav-icon group-hover:scale-110 ${
                isActive ? "scale-110 drop-shadow-[0_1px_2px_rgba(116,92,0,0.2)]" : ""
              }`}
            />
            <span className="text-[12px] font-medium tracking-wide group-hover:scale-102 transition-transform duration-300">
              {tab.label}
            </span>
            {isActive && (
              <span className="absolute -top-1 w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
            )}
          </button>
        );
      })}
    </nav>
  );
}
