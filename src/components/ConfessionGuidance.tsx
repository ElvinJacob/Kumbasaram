/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ChevronDown, ChevronUp, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AppLanguage } from "../types";
import { EXAM_QUESTION_KEYS, GUIDANCE_STEPS, t } from "../localization";

interface ConfessionGuidanceProps {
  language: AppLanguage;
}

export default function ConfessionGuidance({ language }: ConfessionGuidanceProps) {
  const [showChecklist, setShowChecklist] = useState(false);
  const [showPrayer, setShowPrayer] = useState(false);
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});

  const checkedCount = EXAM_QUESTION_KEYS.filter((k) => checkedQuestions[k]).length;

  const toggleQuestion = (key: string) => {
    setCheckedQuestions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-4">
      <h2 className="font-serif text-xl font-bold">{t("guidance_title", language)}</h2>

      {GUIDANCE_STEPS.map((step) => (
        <div key={step.id} className="themed-card rounded-2xl border p-5 shadow-sm space-y-3">
          <div className="space-y-1">
            <h3 className="font-serif text-base font-bold">{t(step.titleKey, language)}</h3>
            <p className="text-sm leading-relaxed" style={{ color: "var(--text-secondary)" }}>
              {t(step.descKey, language)}
            </p>
          </div>

          {/* Step 1: Expandable 10-question Examination of Conscience Checklist */}
          {step.id === 1 && (
            <div className="space-y-3 pt-1">
              <button
                id="toggle-checklist-btn"
                onClick={() => setShowChecklist((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-transform active:scale-95"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-fg)",
                }}
              >
                <span>
                  {showChecklist ? t("hide_checklist", language) : t("show_checklist", language)}
                </span>
                {showChecklist ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              <AnimatePresence>
                {showChecklist && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden space-y-3"
                  >
                    <div className="flex items-center justify-between pt-2 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                      <span className="text-xs font-bold">{t("exam_conscience_title", language)}</span>
                      <span
                        className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                        style={{
                          backgroundColor: "var(--badge-bg)",
                          color: "var(--badge-fg)",
                        }}
                      >
                        {language === "en"
                          ? `Progress: ${checkedCount} / 10 Checked`
                          : `പുരോഗതി: ${checkedCount} / 10 പൂർത്തിയായി`}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {EXAM_QUESTION_KEYS.map((qKey) => {
                        const checked = !!checkedQuestions[qKey];
                        return (
                          <button
                            key={qKey}
                            onClick={() => toggleQuestion(qKey)}
                            className="themed-card-alt w-full text-left p-3 rounded-xl border flex items-start gap-3 cursor-pointer transition-opacity"
                          >
                            <span
                              className="w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5"
                              style={
                                checked
                                  ? {
                                      backgroundColor: "var(--accent)",
                                      borderColor: "var(--accent)",
                                      color: "var(--accent-fg)",
                                    }
                                  : { borderColor: "var(--text-secondary)" }
                              }
                            >
                              {checked && <Check className="w-3.5 h-3.5 stroke-[3px]" />}
                            </span>
                            <span
                              className={`text-xs leading-relaxed ${
                                checked ? "line-through opacity-70" : ""
                              }`}
                            >
                              {t(qKey, language)}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {/* Step 2: Expandable Act of Contrition Prayer */}
          {step.id === 2 && (
            <div className="space-y-3 pt-1">
              <button
                id="toggle-prayer-btn"
                onClick={() => setShowPrayer((v) => !v)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold cursor-pointer transition-transform active:scale-95"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-fg)",
                }}
              >
                <span>
                  {showPrayer ? t("hide_prayer", language) : t("show_prayer", language)}
                </span>
                {showPrayer ? (
                  <ChevronUp className="w-4 h-4" />
                ) : (
                  <ChevronDown className="w-4 h-4" />
                )}
              </button>

              <AnimatePresence>
                {showPrayer && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="themed-card-alt rounded-xl border p-4 space-y-1.5">
                      <h4 className="font-serif text-sm font-bold">
                        {t("act_of_contrition", language)}
                      </h4>
                      <p className="font-serif text-sm leading-relaxed italic">
                        "{t("contrition_prayer", language)}"
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
