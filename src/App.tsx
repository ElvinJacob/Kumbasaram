/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import TopBar from "./components/TopBar";
import BottomNav from "./components/BottomNav";
import HomeScreen from "./components/HomeScreen";
import ConfessionGuidance from "./components/ConfessionGuidance";
import ConfessionHistory from "./components/ConfessionHistory";
import { AppLanguage, Tab } from "./types";
import {
  daysBetweenToday,
  getSpiritualState,
  loadConfessionDates,
  saveConfessionDates,
} from "./repository";

export default function App() {
  const [currentTab, setCurrentTab] = useState<Tab>("home");

  const [language, setLanguage] = useState<AppLanguage>(() => {
    const saved = localStorage.getItem("confession_language");
    return saved === "ml" ? "ml" : "en";
  });

  const [confessions, setConfessions] = useState<string[]>(() => loadConfessionDates());

  useEffect(() => {
    localStorage.setItem("confession_language", language);
  }, [language]);

  const lastConfessionDate = confessions.length > 0 ? confessions[0] : null;
  const daysElapsed = lastConfessionDate ? daysBetweenToday(lastConfessionDate) : null;
  const spiritualState = getSpiritualState(daysElapsed);

  const handleToggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ml" : "en"));
  };

  const handleRecordConfession = (isoDate: string) => {
    setConfessions((prev) => saveConfessionDates([...prev, isoDate]));
  };

  const handleDeleteConfession = (isoDate: string) => {
    setConfessions((prev) => saveConfessionDates(prev.filter((d) => d !== isoDate)));
  };

  return (
    <div data-state={spiritualState} className="app-shell min-h-screen pb-24 w-full">
      <TopBar language={language} onToggleLanguage={handleToggleLanguage} />

      <main className="pt-20 px-4 max-w-xl mx-auto w-full">
        {currentTab === "home" && (
          <HomeScreen
            spiritualState={spiritualState}
            daysElapsed={daysElapsed}
            lastConfessionDate={lastConfessionDate}
            language={language}
            onRecordConfession={handleRecordConfession}
          />
        )}

        {currentTab === "guidance" && <ConfessionGuidance language={language} />}

        {currentTab === "history" && (
          <ConfessionHistory
            confessions={confessions}
            language={language}
            onDelete={handleDeleteConfession}
          />
        )}
      </main>

      <BottomNav currentTab={currentTab} language={language} onTabChange={setCurrentTab} />
    </div>
  );
}
