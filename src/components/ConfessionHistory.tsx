/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Trash2, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AppLanguage } from "../types";
import { formatRelativeDays, t } from "../localization";
import { daysBetweenToday, formatDisplayDate } from "../repository";

interface ConfessionHistoryProps {
  confessions: string[];
  language: AppLanguage;
  onDelete: (isoDate: string) => void;
}

export default function ConfessionHistory({
  confessions,
  language,
  onDelete,
}: ConfessionHistoryProps) {
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);

  return (
    <div className="space-y-4">
      <h2 className="font-serif text-xl font-bold">{t("history", language)}</h2>

      {confessions.length === 0 ? (
        <div className="themed-card rounded-2xl border p-8 text-center">
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            {t("never_confessed", language)}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {confessions.map((dateStr) => {
            const relDays = daysBetweenToday(dateStr);
            return (
              <div
                key={dateStr}
                className="themed-card rounded-2xl border p-4 flex items-center justify-between shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="p-2.5 rounded-xl"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent-soft-fg)",
                    }}
                  >
                    <Calendar className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{formatDisplayDate(dateStr, language)}</p>
                    <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
                      {formatRelativeDays(relDays, language)}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setPendingDelete(dateStr)}
                  className="p-2 rounded-full cursor-pointer transition-transform active:scale-90"
                  style={{ color: "var(--danger)" }}
                  aria-label={t("delete_confession", language)}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      <AnimatePresence>
        {pendingDelete && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="themed-card w-full max-w-sm rounded-2xl border p-6 shadow-2xl space-y-4"
            >
              <h3 className="font-serif text-lg font-bold">{t("delete_confession", language)}</h3>
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                {t("confirm_delete", language)}
              </p>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setPendingDelete(null)}
                  className="px-4 py-2 rounded-full text-xs font-semibold cursor-pointer"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {t("cancel", language)}
                </button>
                <button
                  onClick={() => {
                    onDelete(pendingDelete);
                    setPendingDelete(null);
                  }}
                  className="px-5 py-2 rounded-full text-xs font-bold cursor-pointer"
                  style={{
                    backgroundColor: "var(--danger)",
                    color: "#ffffff",
                  }}
                >
                  {t("delete", language)}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
