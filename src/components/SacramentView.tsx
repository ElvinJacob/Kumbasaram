/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { BookOpen, Church, Heart, ChevronRight, ChevronLeft, Check, Sparkles } from "lucide-react";
import { TextSize } from "../types";
import { DEV_CHURCH_HERO_IMAGE, PRAYER_STEPS } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface SacramentViewProps {
  textSize: TextSize;
}

export default function SacramentView({ textSize }: SacramentViewProps) {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [showCelebration, setShowCelebration] = useState<boolean>(false);
  const totalSteps = 3;

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setShowCelebration(true);
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleGoToStep = (id: number) => {
    setCurrentStep(id);
  };

  const getStepProgressWidth = () => {
    return `${(currentStep / totalSteps) * 100}%`;
  };

  // Font modifiers
  const getBodyTextClass = () => {
    switch (textSize) {
      case "large":
        return "text-xl md:text-2xl leading-relaxed";
      case "extra-large":
        return "text-2xl md:text-3xl leading-relaxed font-semibold";
      default:
        return "text-lg md:text-xl leading-relaxed";
    }
  };

  const getTipTextClass = () => {
    switch (textSize) {
      case "large":
        return "text-sm";
      case "extra-large":
        return "text-base";
      default:
        return "text-[12px]";
    }
  };

  // Find active step configuration
  const activeStepObj = PRAYER_STEPS.find((s) => s.id === currentStep)!;

  return (
    <div className="space-y-6 pb-28 animate-in fade-in duration-300">
      {/* Hero Visual Section exactly matching image in prompt */}
      <div className="relative w-full h-48 rounded-xl overflow-hidden shadow-md">
        <img
          alt="Traditional sacred Catholic sanctuary"
          className="w-full h-full object-cover"
          src={DEV_CHURCH_HERO_IMAGE}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1f1b15]/75 via-[#1f1b15]/20 to-transparent"></div>
        <div className="absolute bottom-4 left-4 text-white text-left">
          <p className="text-[12px] uppercase tracking-wider font-bold text-secondary-fixed opacity-90">
            ശുദ്ധീകരണത്തിന്റെ വഴി
          </p>
          <h2 className="font-serif text-2xl font-bold tracking-tight">
            കുമ്പസാരക്രമം
          </h2>
        </div>
      </div>

      {/* Stepper Layout */}
      <div className="flex items-center justify-between mb-8 px-4 relative">
        {/* Horizontal progress bar background */}
        <div className="absolute top-5 left-0 w-full h-1 bg-surface-container -translate-y-1/2 z-0 rounded-full">
          <div
            className="h-full bg-secondary-container transition-all duration-500 rounded-full"
            id="progress-bar"
            style={{ width: getStepProgressWidth() }}
          ></div>
        </div>

        {/* Dynamic Step Circle 1 */}
        <button
          onClick={() => handleGoToStep(1)}
          className="relative z-10 flex flex-col items-center gap-2 focus:outline-none cursor-pointer group"
          id="step-indicator-1"
        >
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-all duration-300 group-hover:scale-110 ${
              currentStep === 1
                ? "bg-secondary-container text-on-secondary-container border-on-secondary-container scale-105 active-pulse-ring"
                : currentStep > 1
                ? "bg-primary text-on-primary border-primary"
                : "bg-surface-container text-on-surface-variant border-transparent"
            }`}
          >
            {currentStep > 1 ? <Check className="w-4 h-4 stroke-[3px]" /> : "1"}
          </div>
          <span
            className={`text-xs font-bold transition-colors group-hover:text-primary ${
              currentStep === 1 ? "text-primary" : "text-outline"
            }`}
          >
            പ്രാരംഭം
          </span>
        </button>

        {/* Dynamic Step Circle 2 */}
        <button
          onClick={() => handleGoToStep(2)}
          className="relative z-10 flex flex-col items-center gap-2 focus:outline-none cursor-pointer group"
          id="step-indicator-2"
        >
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-all duration-300 group-hover:scale-110 ${
              currentStep === 2
                ? "bg-secondary-container text-on-secondary-container border-on-secondary-container scale-105 active-pulse-ring"
                : currentStep > 2
                ? "bg-primary text-on-primary border-primary"
                : "bg-surface-container text-on-surface-variant border-transparent"
            }`}
          >
            {currentStep > 2 ? <Check className="w-4 h-4 stroke-[3px]" /> : "2"}
          </div>
          <span
            className={`text-xs font-bold transition-colors group-hover:text-primary ${
              currentStep === 2 ? "text-primary" : "text-outline"
            }`}
          >
            കുമ്പസാരം
          </span>
        </button>

        {/* Dynamic Step Circle 3 */}
        <button
          onClick={() => handleGoToStep(3)}
          className="relative z-10 flex flex-col items-center gap-2 focus:outline-none cursor-pointer group"
          id="step-indicator-3"
        >
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold border-2 transition-all duration-300 group-hover:scale-110 ${
              currentStep === 3
                ? "bg-secondary-container text-on-secondary-container border-on-secondary-container scale-105 active-pulse-ring"
                : "bg-surface-container text-on-surface-variant border-transparent"
            }`}
          >
            3
          </div>
          <span
            className={`text-xs font-bold transition-colors group-hover:text-primary ${
              currentStep === 3 ? "text-primary" : "text-outline"
            }`}
          >
            അനുതാപം
          </span>
        </button>
      </div>

      {/* Prayer Content Card precisely styled as mockup card */}
      <div id="prayer-content-wrapper">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="bg-surface-container-lowest p-6 rounded-2xl shadow-[0_4px_12px_rgba(93,58,155,0.05)] border border-outline-variant/30 text-left"
            id={`step-${currentStep}`}
          >
            {/* Header of Content card */}
            <div className="flex items-center gap-2.5 mb-4 text-tertiary">
              {currentStep === 1 && <BookOpen className="w-6 h-6 text-tertiary" />}
              {currentStep === 2 && <Church className="w-6 h-6 text-tertiary" />}
              {currentStep === 3 && <Heart className="w-6 h-6 text-tertiary fill-current" />}
              <h3 className="font-serif text-xl font-bold">{activeStepObj.title}</h3>
            </div>

            {/* Instruction container matching CSS styles list */}
            <div className="bg-surface-container-low p-4 rounded-xl mb-6 border-l-4 border-secondary shadow-sm">
              <p className="text-xs font-bold text-on-secondary-fixed-variant italic">
                {currentStep === 1
                  ? "നിങ്ങൾക്കായി ഒരു ചെറിയ കുറിപ്പ്:"
                  : currentStep === 2
                  ? "വൈദികനോട് ഇങ്ങനെ പറയുക:"
                  : "ഈശോയോട് പശ്ചാത്തപിക്കുക:"}
              </p>
              <p className="text-xs text-on-surface-variant mt-0.5 leading-relaxed">
                {activeStepObj.note}
              </p>
            </div>

            {/* Liturgical Malayalam text sections */}
            <div className="space-y-6 text-on-surface font-serif">
              {activeStepObj.sections.map((section, idx) => (
                <p key={idx} className={`${getBodyTextClass()} leading-loose tracking-wide`}>
                  {section}
                </p>
              ))}

              {/* Step 2 supplementary private guidance */}
              {activeStepObj.instructionType === "confession_note" && (
                <div className="mt-4 p-5 border-2 border-dashed border-outline-variant/80 rounded-xl bg-surface-container-lowest text-center text-outline italic font-sans text-xs">
                  നിങ്ങളുടെ പാപങ്ങൾ ഓരോന്നായി ഭക്തിപൂർവ്വം ഏറ്റുപറയുക. (Confess all parameters with a humble, quiet presence)
                </div>
              )}
            </div>

            {/* Tips/Suggestions footer in Steps */}
            {activeStepObj.tips && (
              <div className="mt-6 pt-4 border-t border-surface-container space-y-1.5">
                <span className="text-[10px] font-bold text-outline uppercase tracking-wider block">
                  ഭക്തർക്കായുള്ള നിർദ്ദേശങ്ങൾ
                </span>
                <ul className="list-disc pl-4 space-y-1 text-on-surface-variant leading-relaxed">
                  {activeStepObj.tips.map((tip, idx) => (
                    <li key={idx} className={`${getTipTextClass()}`}>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation Actions perfectly styled */}
      <div className="mt-6 flex gap-3">
        {currentStep > 1 && (
          <button
            id="prev-btn"
            onClick={handlePrev}
            className="flex-1 py-4 px-5 rounded-full border-2 border-primary text-primary font-bold text-xs bg-transparent transition-all flex items-center justify-center gap-1 cursor-pointer tactile-button"
          >
            <ChevronLeft className="w-4 h-4" />
            മുന്നോട്ട് (Back)
          </button>
        )}

        <button
          id="next-btn"
          onClick={handleNext}
          className={`py-4 px-6 rounded-full font-bold text-xs shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer tactile-button ${
            currentStep > 1 ? "flex-[2]" : "w-full"
          } ${
            currentStep === totalSteps
              ? "bg-[#005765] text-[#82ccde]"
              : "bg-primary-container text-on-primary-container"
          }`}
        >
          {currentStep === totalSteps ? "അവസാനിച്ചു" : "അടുത്ത ഘട്ടം"}
          {currentStep !== totalSteps && <ChevronRight className="w-4 h-4" />}
        </button>
      </div>

      {/* Inside custom beautiful Celebration modal instead of raw window alert */}
      <AnimatePresence>
        {showCelebration && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-300">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 10 }}
              className="w-full max-w-sm bg-surface rounded-2xl p-6 border border-outline-variant shadow-2xl text-center space-y-4"
            >
              <div className="w-16 h-16 bg-[#ebdcff] rounded-full flex items-center justify-center mx-auto text-3xl animate-bounce">
                🕊️
              </div>
              
              <div className="space-y-1">
                <h3 className="font-serif text-xl font-bold text-primary">
                  അനുഗ്രഹീതമായി പൂർത്തിയായി!
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  നിങ്ങൾ കുമ്പസാരക്രമം വിജയകരമായി പൂർത്തിയാക്കി. ദൈവം നിങ്ങളെ സമൃദ്ധമായി അനുഗ്രഹിക്കട്ടെ! ഹൃദയത്തിൽ സമാധാനം ഉണ്ടാകട്ടെ.
                </p>
              </div>

              <div className="bg-[#ffe088]/30 border border-[#fed65b]/40 rounded-xl p-3 text-[11px] text-[#745c00] text-left leading-relaxed">
                <strong>കുറിപ്പ് (Tip):</strong> അച്ചൻ പറഞ്ഞ കുമ്പസാര പ്രായശ്ചിത്തം (Penance) പള്ളിയിൽ ഇരുന്നു ഭക്തിപൂർവ്വം ചൊല്ലി പൂർത്തിയാക്കുക.
              </div>

              <button
                onClick={() => {
                  setShowCelebration(false);
                  setCurrentStep(1); // reset step
                }}
                className="w-full py-3 px-6 bg-[#005765] text-[#82ccde] rounded-full font-bold text-xs cursor-pointer tactile-button shadow-sm"
              >
                ഈശോയ്ക്ക് നന്ദി (Thank Jesus)
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
