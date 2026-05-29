/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { BookOpen, Sparkles, Heart, Church, Flame, RefreshCcw, Smile } from "lucide-react";
import { AppTab, TextSize } from "../types";
import { DEV_CHURCH_HERO_IMAGE, REFLECTION_BIBLE_VERSES } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface HomeViewProps {
  onTabChange: (tab: AppTab) => void;
  textSize: TextSize;
}

export default function HomeView({ onTabChange, textSize }: HomeViewProps) {
  const [verseIndex, setVerseIndex] = useState(0);

  // Auto cycle scripture verses
  useEffect(() => {
    const interval = setInterval(() => {
      setVerseIndex((prev) => (prev + 1) % REFLECTION_BIBLE_VERSES.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  const getTextClass = () => {
    switch (textSize) {
      case "large":
        return "text-xl";
      case "extra-large":
        return "text-2xl";
      default:
        return "text-lg";
    }
  };

  const getSubClass = () => {
    switch (textSize) {
      case "large":
        return "text-base";
      case "extra-large":
        return "text-lg";
      default:
        return "text-sm";
    }
  };

  return (
    <div className="space-y-6 pb-28 animate-in fade-in duration-300">
      {/* Hero Visual Banner Section */}
      <div className="relative w-full h-56 rounded-2xl overflow-hidden shadow-md">
        <img
          alt="Serene Church Altar decoration"
          className="w-full h-full object-cover transition-transform duration-10000 hover:scale-110"
          src={DEV_CHURCH_HERO_IMAGE}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1f1b15]/90 via-[#1f1b15]/30 to-transparent"></div>
        <div className="absolute bottom-5 left-5 right-5 text-white">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-secondary-container/90 text-on-secondary-container rounded-full text-[12px] font-bold mb-2 shadow-sm">
            <Flame className="w-3.5 h-3.5 fill-current animate-pulse" />
            ശുദ്ധീകരണത്തിന്റെ വഴി
          </span>
          <p className="font-serif text-xs font-semibold opacity-90 tracking-wide">
            ദൈവിക കാരുണ്യത്തിന്റെ കൂദാശ
          </p>
          <h2 className="font-serif text-2xl md:text-3xl font-extrabold mt-0.5 tracking-tight drop-shadow-sm">
            കുമ്പസാരക്രമം
          </h2>
        </div>
      </div>

      {/* Scripture Verse Card with animation */}
      <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 shadow-[0_4px_12px_rgba(93,58,155,0.04)] relative overflow-hidden">
        <div className="absolute -right-6 -bottom-6 w-16 h-16 rounded-full bg-primary-fixed/20 blur-xl"></div>
        <div className="flex items-center gap-2 mb-2 text-primary font-serif font-bold text-sm">
          <Sparkles className="w-4 h-4 text-secondary" />
          <span>അന്നത്തെ വചനം (Inspirational Verse)</span>
        </div>

        <div className="min-h-[96px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={verseIndex}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.4 }}
              className="text-on-surface font-serif italic text-base md:text-lg leading-relaxed pt-1"
            >
              " {REFLECTION_BIBLE_VERSES[verseIndex].verse} "
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-between items-center mt-3 border-t border-surface-container pt-2">
            <p className="text-xs text-outline font-semibold">
              {REFLECTION_BIBLE_VERSES[verseIndex].reference}
            </p>
            <button
              onClick={() =>
                setVerseIndex((prev) => (prev + 1) % REFLECTION_BIBLE_VERSES.length)
              }
              className="text-primary hover:text-primary-container p-1 rounded-full hover:bg-surface-container transition-all"
              aria-label="Refresh scripture"
            >
              <RefreshCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Core Intro Card */}
      <div className="bg-surface-container-lowest p-6 rounded-2xl border border-outline-variant/30 shadow-[0_4px_12px_rgba(93,58,155,0.04)]">
        <h3 className="font-serif text-lg font-bold text-primary mb-2.5 flex items-center gap-1.5">
          <Heart className="w-5 h-5 text-error fill-current" />
          പ്രിയപ്പെട്ടവരെ ദൈവത്തിലേക്ക് നയിക്കുന്നു...
        </h3>
        <p className={`text-on-surface-variant ${getSubClass()} leading-relaxed mb-4`}>
          കുമ്പസാരം വെറുമൊരു നിയമമല്ല; അത് നമ്മുടെ ഹൃദയത്തെ ഈശോയുടെ അളവറ്റ സ്നേഹത്തിനു തുറന്നുകൊടുക്കലാണ്. ഇവിടെ പ്രാർത്ഥനകൾ വളരെ ഈസിയായി മലയാളത്തിൽ നൽകിയിരിക്കുന്നു. നിങ്ങൾ നിങ്ങളുടെ സൗകര്യപൂർവ്വം പ്രാർത്ഥിക്കുക, മനസ്സമാധാനം അനുഭവിക്കുക.
        </p>

        <div className="bg-surface-container p-4 rounded-xl border-l-4 border-secondary flex gap-3">
          <div className="text-secondary shrink-0 pt-0.5">
            <Church className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-on-surface">എങ്ങനെ ഒരുക്കം തുടങ്ങണം?</h4>
            <p className="text-[12px] text-on-surface-variant mt-0.5 leading-relaxed">
              ആദ്യമായി <strong>ചിന്ത (Reflection)</strong> ലേക്ക് പോയി നമ്മുടെ ഹൃദയം പരിശോധിക്കുക. തുടർന്ന് ബട്ടൺ പ്രസ്സ് ചെയ്ത് <strong>കൂദാശ (Sacrament)</strong> പൂർണ്ണ കൃത്യതയോടെ ചൊല്ലുക. കുട്ടികൾക്കായി പ്രത്യേകമായി തയ്യാറാക്കിയ <strong>കുട്ടികൾ</strong> ബട്ടൺ അമർത്തുക.
            </p>
          </div>
        </div>
      </div>

      {/* Shortcut Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Sacrament card */}
        <button
          onClick={() => onTabChange("sacrament")}
          className="bg-surface-container-low border border-outline-variant/20 p-5 rounded-2xl text-left group flex items-start gap-4 cursor-pointer interactive-card shadow-sm"
        >
          <div className="p-3 rounded-xl bg-primary-fixed text-primary group-hover:scale-115 transition-all duration-300 shrink-0 shadow-sm">
            <Church className="w-6 h-6 group-hover:rotate-6 transition-transform duration-300" />
          </div>
          <div>
            <h4 className="font-serif text-base font-bold text-primary group-hover:text-primary-container transition-colors duration-300">
              കുമ്പസാരക്രമം
            </h4>
            <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
              പ്രാരംഭം മുതൽ അനുതാപം വരെയുള്ള പൂർണ്ണമായ 3 പ്രധാന ഘട്ടങ്ങൾ.
            </p>
            <span className="text-[11px] font-bold text-primary inline-flex items-center gap-1 mt-2 group-hover:translate-x-1.5 transition-transform duration-300">
              പ്രാർത്ഥിക്കാം &rarr;
            </span>
          </div>
        </button>

        {/* Reflection card */}
        <button
          onClick={() => onTabChange("reflect")}
          className="bg-surface-container-low border border-outline-variant/20 p-5 rounded-2xl text-left group flex items-start gap-4 cursor-pointer interactive-card shadow-sm"
        >
          <div className="p-3 rounded-xl bg-[#a9edff]/40 text-tertiary group-hover:scale-115 transition-all duration-300 shrink-0 shadow-sm">
            <BookOpen className="w-6 h-6 group-hover:-rotate-3 transition-transform duration-300" />
          </div>
          <div>
            <h4 className="font-serif text-base font-bold text-primary group-hover:text-primary-container transition-colors duration-300">
              മനഃപരിശോധന
            </h4>
            <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
              തെറ്റുകൾ ഓർത്തു കാണാൻ രഹസ്യമായി പ്രൈവറ്റായി ടിക്ക് ഇടാം.
            </p>
            <span className="text-[11px] font-bold text-primary inline-flex items-center gap-1 mt-2 group-hover:translate-x-1.5 transition-transform duration-300">
              തുടങ്ങാം &rarr;
            </span>
          </div>
        </button>

        {/* Kids Card */}
        <button
          onClick={() => onTabChange("kids")}
          className="bg-surface-container-low border border-outline-variant/20 p-5 rounded-2xl text-left group flex items-start gap-4 cursor-pointer interactive-card shadow-sm"
        >
          <div className="p-3 rounded-xl bg-secondary-container/60 text-secondary-fixed-dim bg-[#ffe088] group-hover:scale-115 transition-all duration-300 shrink-0 shadow-sm">
            <Smile className="w-6 h-6 text-on-secondary-container group-hover:scale-110 transition-transform duration-300" />
          </div>
          <div>
            <h4 className="font-serif text-base font-bold text-primary group-hover:text-primary-container transition-colors duration-300">
              കുട്ടികൾക്കായി
            </h4>
            <p className="text-xs text-on-surface-variant mt-1 leading-relaxed">
              കുഞ്ഞുങ്ങൾക്കായി ലളിതമായി എഴുതിയ സ്വർഗ്ഗീയ കഥകൾ വഴികൾ.
            </p>
            <span className="text-[11px] font-bold text-primary inline-flex items-center gap-1 mt-2 group-hover:translate-x-1.5 transition-transform duration-300">
              കളിക്കൂ &rarr;
            </span>
          </div>
        </button>
      </div>
    </div>
  );
}
