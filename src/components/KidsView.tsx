/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Smile, Sparkles, Star, Award, Heart, ShieldAlert, Play, Pause, RotateCcw } from "lucide-react";
import { TextSize } from "../types";
import { KID_PRAYER_STEPS } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface KidsViewProps {
  textSize: TextSize;
}

export default function KidsView({ textSize }: KidsViewProps) {
  const [activeKidStep, setActiveKidStep] = useState<number>(1);
  const [starCount, setStarCount] = useState<number>(0);
  const [focusTimer, setFocusTimer] = useState<number>(0);
  const [isFocusing, setIsFocusing] = useState<boolean>(false);
  
  // Custom dialog message state to avoid blocking raw alert
  const [kidModalMessage, setKidModalMessage] = useState<{
    title: string;
    text: string;
    btn: string;
    type: "star" | "complete";
  } | null>(null);

  // Focus Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isFocusing) {
      interval = setInterval(() => {
        setFocusTimer((prev) => {
          if (prev >= 60) {
            setIsFocusing(false);
            setStarCount((sc) => sc + 1);
            setKidModalMessage({
              title: "മിടുക്കൻ/മിടുക്കി! 👼⭐",
              text: "നിങ്ങൾ വിജയകരമായി 1 മിനിറ്റ് മനസ്സ് ശാന്തമാക്കി പ്രാർത്ഥിച്ചു. നിങ്ങൾക്ക് ഒരു സ്വർണ്ണ നക്ഷത്രം ലഭിച്ചു!",
              btn: "ഈശോയ്ക്ക് നന്ദി!",
              type: "star"
            });
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      if (interval) clearInterval(interval);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isFocusing]);

  const handleNextKidStep = () => {
    if (activeKidStep < KID_PRAYER_STEPS.length) {
      setActiveKidStep((prev) => prev + 1);
    } else {
      setStarCount((prev) => prev + 2);
      setKidModalMessage({
        title: "സൂപ്പർ ഈശോ കുട്ടിയായി! 🌟🧸",
        text: "നിങ്ങൾ കുട്ടി കുമ്പസാര ഗൈഡ് വിജയകരമായി പൂർത്തിയാക്കി. അച്ചൻ പറഞ്ഞ പ്രായശ്ചിത്തം ചൊല്ലി ഈശോയുടെ നല്ല കുട്ടിയായി ജീവിക്കുക! ഒപ്പം 2 നക്ഷത്രങ്ങൾ കൂടി സമ്മാനമായി നേടുന്നു!",
        btn: "ഞാൻ നല്ല കുട്ടിയാകാം!",
        type: "complete"
      });
      setActiveKidStep(1);
    }
  };

  const handlePrevKidStep = () => {
    if (activeKidStep > 1) {
      setActiveKidStep((prev) => prev - 1);
    }
  };

  const formatTimer = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  // Font class
  const getKidsBodyClass = () => {
    switch (textSize) {
      case "large":
        return "text-xl leading-relaxed";
      case "extra-large":
        return "text-2xl leading-relaxed font-bold";
      default:
        return "text-base md:text-lg leading-relaxed";
    }
  };

  return (
    <div className="space-y-6 pb-28 animate-in fade-in duration-300">
      {/* Playful greeting card */}
      <div className="bg-gradient-to-r from-[#ffe088] via-[#fed65b]/50 to-[#ffdeb4] p-5 rounded-2xl border border-[#fed65b]/30 shadow-md flex items-center gap-4 text-left">
        <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-3xl shrink-0 shadow-sm animate-bounce">
          🧸
        </div>
        <div>
          <span className="text-[10px] font-extrabold uppercase bg-secondary-container text-on-secondary-container px-2.5 py-0.5 rounded-full shadow-sm">
            ഈശോയുടെ സ്വന്തം കുഞ്ഞുങ്ങൾക്കായി
          </span>
          <h3 className="font-serif text-lg font-bold text-secondary-fixed-dim text-[#745c00] mt-1">
            കുട്ടി കുമ്പസാര ഗൈഡ്
          </h3>
          <p className="text-xs text-on-secondary-container leading-relaxed mt-0.5">
            വളരെ ലളിതമായി കളിച്ചു ചിരിച്ച് പ്രാർത്ഥിക്കാൻ പഠിക്കാം. കുഞ്ഞുങ്ങൾക്ക് പേടിയില്ലാതെ ഈശോയോട് കൂട്ടുകൂടാം!
          </p>
        </div>
      </div>

      {/* Star Rewards status */}
      <div className="bg-surface-container-lowest border border-outline-variant/30 p-4 rounded-xl shadow-sm flex justify-between items-center text-left">
        <div className="flex items-center gap-2">
          <Award className="w-5 h-5 text-secondary" />
          <div>
            <h4 className="text-xs font-bold text-on-surface">എന്റെ സ്വർണ്ണ നക്ഷത്രങ്ങൾ</h4>
            <p className="text-[10px] text-on-surface-variant">
              പ്രാർത്ഥിക്കുമ്പോഴും ഗൈഡ് പൂത്തിയാക്കുമ്പോഴും നക്ഷത്രങ്ങൾ നേടാം!
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 bg-yellow-50 px-3.5 py-1.5 rounded-full border border-yellow-200">
          <Star className="w-4 h-4 text-secondary fill-[#fed65b] animate-pulse" />
          <span className="font-serif text-sm font-bold text-[#745c00]">
            {starCount} നക്ഷത്രങ്ങൾ
          </span>
        </div>
      </div>

      {/* Interactive step content */}
      <div className="bg-white rounded-2xl p-6 border border-outline-variant/30 shadow-[0_4px_12px_rgba(93,58,155,0.03)] text-left space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-surface-container">
          <div className="flex items-center gap-2">
            <span className="text-2xl" role="img" aria-label="Step emoji">
              {KID_PRAYER_STEPS[activeKidStep - 1].emoji}
            </span>
            <span className="text-xs font-extrabold text-outline uppercase tracking-wider">
              ഘട്ടം (Step) {activeKidStep} / 4
            </span>
          </div>

          <div className="flex gap-1">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  step === activeKidStep
                    ? "bg-secondary w-5"
                    : step < activeKidStep
                    ? "bg-primary"
                    : "bg-surface-container"
                }`}
              />
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-serif text-lg font-bold text-primary mb-1">
            {KID_PRAYER_STEPS[activeKidStep - 1].title}
          </h4>
          <p className="text-xs text-on-surface-variant italic font-medium leading-relaxed">
            {KID_PRAYER_STEPS[activeKidStep - 1].instruction}
          </p>
        </div>

        {/* Text Area */}
        <div className="bg-surface-container-low p-5 rounded-xl border border-outline-variant/20 relative">
          <p className={`${getKidsBodyClass()} text-on-surface leading-loose font-serif whitespace-pre-line`}>
            {KID_PRAYER_STEPS[activeKidStep - 1].subText}
          </p>
        </div>

        {/* Arrow navigators inside card */}
        <div className="flex justify-between items-center pt-2">
          {activeKidStep > 1 ? (
            <button
              onClick={handlePrevKidStep}
              className="py-2.5 px-4 rounded-xl border border-primary/20 text-primary text-xs font-bold hover:bg-primary/5 active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
            >
              തിരികെ പോകാം
            </button>
          ) : (
            <div />
          )}

          <button
            onClick={handleNextKidStep}
            className="py-2.5 px-5 rounded-xl bg-secondary-container text-on-secondary-container border border-on-secondary-container text-xs font-bold hover:bg-yellow-200 active:scale-95 transition-all flex items-center gap-1.5 cursor-pointer ml-auto shadow-sm"
          >
            {activeKidStep === 4 ? "പൂർത്തിയായി!" : "അടുത്തതിലേക്ക്"} &rarr;
          </button>
        </div>
      </div>

      {/* Focus Timer Exercise - child-friendly mindfulness card */}
      <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 text-left">
        <div className="flex items-center gap-2 mb-2 text-primary font-serif font-bold text-sm">
          <Sparkles className="w-4 h-4 text-secondary" />
          <span>കുഞ്ഞു മനസ്സമാധാനം (Silent Focus & Calm Exercise)</span>
        </div>
        <p className="text-xs text-on-surface-variant leading-relaxed">
          കുമ്പസാരക്കൂട്ടിൽ പേടിയില്ലാതെ ശാന്തമായി ഈശോയോട് പ്രാർത്ഥിച്ചുകൊണ്ട് നിലകൊള്ളാൻ നമുക്ക് 1 മിനിറ്റ് കണ്ണടച്ച് പ്രാർത്ഥിക്കാം.
        </p>

        {/* Animated breathing dot */}
        <div className="my-6 flex flex-col items-center">
          <motion.div
            animate={
              isFocusing
                ? { scale: [1, 1.4, 1], rotate: [0, 90, 180, 270, 360] }
                : { scale: 1 }
            }
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl shadow-md ${
              isFocusing
                ? "bg-[#a9edff] text-tertiary"
                : "bg-surface-container text-[#7b7482]"
            }`}
          >
            👼
          </motion.div>
          <span className="font-mono text-2xl font-bold text-on-surface mt-3">
            {formatTimer(focusTimer)}
          </span>
          <span className="text-[10px] text-outline font-medium mt-1">
            {isFocusing ? "മനസ്സ് ശാന്തമാക്കി പ്രാർത്ഥിക്കുക..." : "പൂൾ ചെയ്യാൻ താഴെയുള്ള പ്ലേ അമർത്തുക"}
          </span>
        </div>

        {/* Play control buttons */}
        <div className="flex justify-center gap-2">
          {!isFocusing ? (
            <button
              onClick={() => setIsFocusing(true)}
              className="py-2.5 px-5 rounded-lg bg-primary text-white font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer tactile-button"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              തുടങ്ങുക (Start)
            </button>
          ) : (
            <button
              onClick={() => setIsFocusing(false)}
              className="py-2.5 px-5 rounded-lg bg-red-100 text-[#ba1a1a] border border-red-200 text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer tactile-button"
            >
              <Pause className="w-3.5 h-3.5 fill-current" />
              নিർത്തുക (Pause)
            </button>
          )}

          <button
            onClick={() => {
              setIsFocusing(false);
              setFocusTimer(0);
            }}
            className="py-2.5 px-4 rounded-lg bg-surface-container hover:bg-surface-container-high text-xs font-bold text-on-surface-variant flex items-center gap-1 transition-all cursor-pointer tactile-button"
            aria-label="Reset exercise"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            റീസെറ്റ്
          </button>
        </div>
      </div>

      {/* Inside custom beautifully animated modal dialogues instead of raw alert boxes */}
      <AnimatePresence>
        {kidModalMessage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-300">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 5 }}
              className="w-full max-w-sm bg-surface rounded-2xl p-6 border border-outline-variant shadow-2xl text-center space-y-4"
            >
              <div className="w-16 h-16 bg-[#fed65b]/20 text-[#745c00] rounded-full flex items-center justify-center mx-auto text-3xl animate-bounce">
                {kidModalMessage.type === "star" ? "⭐" : "🧸"}
              </div>
              
              <div className="space-y-1">
                <h3 className="font-serif text-lg font-bold text-primary">
                  {kidModalMessage.title}
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  {kidModalMessage.text}
                </p>
              </div>

              <button
                onClick={() => setKidModalMessage(null)}
                className="w-full py-3 px-6 bg-secondary-container text-on-secondary-container border border-on-secondary-container rounded-full font-bold text-xs cursor-pointer tactile-button shadow-sm"
              >
                {kidModalMessage.btn}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
