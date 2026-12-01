/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Calendar, CheckCircle2, AlertTriangle, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AppLanguage, SpiritualState } from "../types";
import { formatDaysElapsed, t } from "../localization";
import { formatDisplayDate, getTodayIsoDate } from "../repository";
import SpiritualStateVisuals from "./SpiritualStateVisuals";

interface HomeScreenProps {
  spiritualState: SpiritualState;
  daysElapsed: number | null;
  lastConfessionDate: string | null;
  language: AppLanguage;
  onRecordConfession: (isoDate: string) => void;
}

export default function HomeScreen({
  spiritualState,
  daysElapsed,
  lastConfessionDate,
  language,
  onRecordConfession,
}: HomeScreenProps) {
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [customDate, setCustomDate] = useState(getTodayIsoDate());

  const stateTitleKey =
    spiritualState === "GODS_CHILD"
      ? "gods_child_title"
      : spiritualState === "DRIFTING"
      ? "drifting_title"
      : "devils_child_title";

  const stateDescKey =
    spiritualState === "GODS_CHILD"
      ? "gods_child_desc"
      : spiritualState === "DRIFTING"
      ? "drifting_desc"
      : "devils_child_desc";

  const renderCountdownText = () => {
    if (daysElapsed === null) return null;

    if (spiritualState === "GODS_CHILD") {
      const remaining = Math.max(0, 15 - daysElapsed);
      return language === "en"
        ? `${remaining} days remaining until you begin drifting to the dark side.`
        : `ഇരുളിലേക്ക് നീങ്ങാൻ ${remaining} ദിവസങ്ങൾ ബാക്കിയുണ്ട്.`;
    }

    if (spiritualState === "DRIFTING") {
      const remaining = Math.max(0, 31 - daysElapsed);
      return language === "en"
        ? `${remaining} days remaining until you become a Devil's Child.`
        : `സാത്താന്റെ പൈതൽ ആയി മാറാൻ ${remaining} ദിവസങ്ങൾ ബാക്കിയുണ്ട്.`;
    }

    return language === "en"
      ? "Warning: Alert! Go to confession immediately!"
      : "മുന്നറിയിപ്പ്: അടിയന്തിരമായി കുമ്പസരിക്കുക!";
  };

  const countdownText = renderCountdownText();

  return (
    <div className="space-y-5">
      {/* Main Spiritual State Card */}
      <div className="themed-card rounded-2xl border p-6 shadow-sm text-center space-y-4">
        <SpiritualStateVisuals state={spiritualState} />

        <div className="space-y-1.5">
          <h2 className="font-serif text-2xl font-bold">{t(stateTitleKey, language)}</h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
            {t(stateDescKey, language)}
          </p>
        </div>

        {/* Last Confession & Days Elapsed */}
        <div className="themed-card-alt rounded-xl border p-4 grid grid-cols-2 gap-3 text-left">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
              {t("last_confession", language)}
            </p>
            <p className="text-sm font-bold mt-1">
              {lastConfessionDate
                ? formatDisplayDate(lastConfessionDate, language)
                : t("never_confessed", language)}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
              {t("days_elapsed", language)}
            </p>
            <p className="text-sm font-bold mt-1">
              {daysElapsed !== null ? formatDaysElapsed(daysElapsed, language) : "—"}
            </p>
          </div>
        </div>
      </div>

      {/* Countdown / Alert Banner */}
      {countdownText && (
        <div
          className="rounded-xl border p-4 flex items-center gap-3 text-sm font-medium"
          style={{
            backgroundColor:
              spiritualState === "DEVILS_CHILD" ? "var(--danger-soft)" : "var(--badge-bg)",
            color: spiritualState === "DEVILS_CHILD" ? "var(--danger)" : "var(--badge-fg)",
            borderColor: "var(--border-subtle)",
          }}
        >
          {spiritualState === "DEVILS_CHILD" ? (
            <AlertTriangle className="w-5 h-5 shrink-0" />
          ) : (
            <Clock className="w-5 h-5 shrink-0" />
          )}
          <span>{countdownText}</span>
        </div>
      )}

      {/* Record Confession Actions */}
      <div className="space-y-3">
        <button
          id="confessed-today-btn"
          onClick={() => onRecordConfession(getTodayIsoDate())}
          className="w-full py-3.5 px-5 rounded-full font-bold text-sm flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-98 shadow-sm"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-fg)",
          }}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{t("confessed_today", language)}</span>
        </button>

        <button
          id="record-custom-date-btn"
          onClick={() => {
            setCustomDate(getTodayIsoDate());
            setShowDatePicker(true);
          }}
          className="w-full py-3.5 px-5 rounded-full font-bold text-sm border flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-98"
          style={{
            borderColor: "var(--accent)",
            color: "var(--accent)",
            backgroundColor: "transparent",
          }}
        >
          <Calendar className="w-4 h-4" />
          <span>{t("record_custom_date", language)}</span>
        </button>
      </div>

      {/* Date Picker Modal */}
      <AnimatePresence>
        {showDatePicker && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="themed-card w-full max-w-sm rounded-2xl border p-6 shadow-2xl space-y-4"
            >
              <h3 className="font-serif text-lg font-bold">{t("select_date", language)}</h3>
              <input
                type="date"
                max={getTodayIsoDate()}
                value={customDate}
                onChange={(e) => setCustomDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm font-medium bg-transparent"
                style={{ borderColor: "var(--border-subtle)", color: "var(--text-primary)" }}
              />
              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setShowDatePicker(false)}
                  className="px-4 py-2 rounded-full text-xs font-semibold cursor-pointer"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {t("cancel", language)}
                </button>
                <button
                  onClick={() => {
                    if (customDate) {
                      onRecordConfession(customDate);
                    }
                    setShowDatePicker(false);
                  }}
                  className="px-5 py-2 rounded-full text-xs font-bold cursor-pointer"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-fg)",
                  }}
                >
                  {t("ok", language)}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
