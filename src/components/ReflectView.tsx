/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Check, Trash2, Shield, Lock, Unlock, Eye, HelpCircle, ClipboardCheck, Sparkles } from "lucide-react";
import { ExaminationCategory, TextSize } from "../types";
import { EXAMINATION_CATEGORIES } from "../data";
import { motion, AnimatePresence } from "motion/react";

interface ReflectViewProps {
  textSize: TextSize;
  pinEnabled: boolean;
  pinCode: string;
  isLocked: boolean;
  onSetLockedState: (locked: boolean) => void;
}

export default function ReflectView({
  textSize,
  pinEnabled,
  pinCode,
  isLocked,
  onSetLockedState,
}: ReflectViewProps) {
  // Store ticked questions and private shorthand notes in local storage
  const [checkedIds, setCheckedIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("kumbasaram_checked_ids");
    return saved ? JSON.parse(saved) : [];
  });

  const [notes, setNotes] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem("kumbasaram_private_notes");
    return saved ? JSON.parse(saved) : {};
  });

  const [activeCategory, setActiveCategory] = useState<string>("god");
  const [enteredPin, setEnteredPin] = useState<string>("");
  const [pinError, setPinError] = useState<boolean>(false);
  const [showWipeConfirmation, setShowWipeConfirmation] = useState<boolean>(false);

  // Sync state with local storage
  useEffect(() => {
    localStorage.setItem("kumbasaram_checked_ids", JSON.stringify(checkedIds));
  }, [checkedIds]);

  useEffect(() => {
    localStorage.setItem("kumbasaram_private_notes", JSON.stringify(notes));
  }, [notes]);

  const handleToggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleNoteChange = (id: string, text: string) => {
    setNotes((prev) => ({
      ...prev,
      [id]: text,
    }));
  };

  const handleWipeAll = () => {
    setShowWipeConfirmation(true);
  };

  const handleWipeConfirm = () => {
    setCheckedIds([]);
    setNotes({});
    localStorage.removeItem("kumbasaram_checked_ids");
    localStorage.removeItem("kumbasaram_private_notes");
    setShowWipeConfirmation(false);
  };

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (enteredPin === pinCode) {
      onSetLockedState(false);
      setPinError(false);
      setEnteredPin("");
    } else {
      setPinError(true);
    }
  };

  // Calculate stats
  const totalQuestions = EXAMINATION_CATEGORIES.reduce(
    (acc, cat) => acc + cat.questions.length,
    0
  );
  const totalChecked = EXAMINATION_CATEGORIES.reduce((acc, cat) => {
    const catChecked = cat.questions.filter((q) => checkedIds.includes(q.id)).length;
    return acc + catChecked;
  }, 0);
  const completionPercentage = Math.round((totalChecked / totalQuestions) * 100) || 0;

  // Font modifiers
  const getQuestionTextClass = () => {
    switch (textSize) {
      case "large":
        return "text-lg font-medium";
      case "extra-large":
        return "text-xl font-bold";
      default:
        return "text-base font-medium";
    }
  };

  // Secure PIN screen render if locked
  if (pinEnabled && isLocked) {
    return (
      <div className="max-w-md mx-auto my-12 bg-surface-container-lowest border border-outline-variant/30 rounded-2xl shadow-xl p-6 text-center animate-in fade-in duration-300">
        <div className="w-16 h-16 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center mx-auto mb-4-scale-110">
          <Lock className="w-8 h-8 text-primary" />
        </div>
        <h3 className="font-serif text-xl font-bold text-primary mb-1">
          സുരക്ഷാ കോഡ് ആവശ്യമാണ്
        </h3>
        <p className="text-xs text-on-surface-variant leading-relaxed mb-6">
          നിങ്ങളുടെ മനഃപരിശോധനാ ചിന്തകൾ രഹസ്യമായി സൂക്ഷിക്കാൻ ഇത് പൂട്ടപ്പെട്ടിരിക്കുന്നു. ദയവായി നിങ്ങളുടെ 4 അക്ക കോഡ് നൽകുക.
        </p>

        <form onSubmit={handleUnlockSubmit} className="space-y-4">
          <input
            id="pin-unlock-input"
            type="password"
            maxLength={4}
            pattern="[0-9]*"
            inputMode="numeric"
            placeholder="• • • •"
            value={enteredPin}
            onChange={(e) => {
              setEnteredPin(e.target.value);
              setPinError(false);
            }}
            className="w-32 text-center text-2xl font-bold tracking-widest px-3 py-2 border-2 border-outline rounded-xl bg-surface-container focus:border-secondary focus:ring-1 focus:ring-secondary focus:outline-none"
          />

          {pinError && (
            <p className="text-xs text-error font-semibold animate-shake">
              തെറ്റായ പിൻ! ദയവായി വീണ്ടും ശ്രമിക്കുക.
            </p>
          )}

          <button
            id="pin-submit-btn"
            type="submit"
            disabled={enteredPin.length < 4}
            className="w-full py-3 px-5 rounded-full bg-primary-container text-on-primary-container hover:bg-primary font-semibold transition-all disabled:opacity-50 disabled:scale-100 active:scale-95 text-sm cursor-pointer"
          >
            തുറക്കുക (Unlock)
          </button>
        </form>
      </div>
    );
  }

  const selectedCategoryObj = EXAMINATION_CATEGORIES.find((c) => c.id === activeCategory)!;

  return (
    <div className="space-y-6 pb-28 animate-in fade-in duration-300">
      {/* Dynamic Progress Meter */}
      <div className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/30 shadow-[0_4px_12px_rgba(93,58,155,0.03)]">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-1.5 text-primary">
            <ClipboardCheck className="w-5 h-5 text-secondary" />
            <h3 className="font-serif text-base font-bold">മനഃപരിശോധനാ പുരോഗതി</h3>
          </div>
          <span className="text-xs bg-secondary-container text-on-secondary-container px-2.5 py-0.5 rounded-full font-bold">
            {totalChecked} / {totalQuestions} പൂർത്തിയായി
          </span>
        </div>

        <div className="w-full h-2.5 bg-surface-container rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-tertiary-container rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${completionPercentage}%` }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          ></motion.div>
        </div>

        <div className="flex justify-between items-center mt-2.5">
          <p className="text-[11px] text-outline leading-tight">
            പ്രാർത്ഥനാമുറിയിൽ പോകുന്നതിനു മുൻപ് സ്വയമൊരുങ്ങാൻ ഈ ഗൈഡ് ഉപയോഗിക്കാം.
          </p>
          <span className="text-xs font-bold text-tertiary shrink-0">
            {completionPercentage}%
          </span>
        </div>
      </div>

      {/* Tabs navigation in Conscience Checklist */}
      <div className="flex gap-1.5 p-1 bg-surface-container rounded-xl">
        {EXAMINATION_CATEGORIES.map((cat) => {
          const isActive = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              id={`cat-tab-${cat.id}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-1 py-2.5 px-2 rounded-lg text-xs font-bold transition-all text-center ${
                isActive
                  ? "bg-primary text-on-primary shadow-md"
                  : "text-on-surface-variant hover:bg-surface-container-low"
              }`}
            >
              {cat.id === "god" ? "ദൈവത്തോടു്" : cat.id === "others" ? "മറ്റുള്ളവരോട്" : "സ്വയം"}
            </button>
          );
        })}
      </div>

      {/* Category description */}
      <div className="bg-primary/5 p-4 rounded-xl border border-primary/15 text-left flex gap-2.5 items-start">
        <div className="text-primary shrink-0 pt-0.5">
          <HelpCircle className="w-4 h-4" />
        </div>
        <div>
          <p className="text-xs font-bold text-primary">
            {selectedCategoryObj.name}
          </p>
          <p className="text-[11px] text-on-surface-variant mt-0.5">
            {selectedCategoryObj.description}
          </p>
        </div>
      </div>

      {/* Questions list */}
      <div className="space-y-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-3"
          >
            {selectedCategoryObj.questions.map((q) => {
              const isChecked = checkedIds.includes(q.id);
              return (
                <div
                  key={q.id}
                  className={`p-4 rounded-xl border flex flex-col gap-3 checklist-item-transition cursor-pointer select-none ${
                    isChecked
                      ? "bg-surface-container border-secondary-container shadow-xs"
                      : "bg-surface-container-lowest border-outline-variant/30"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {/* Tick box button */}
                    <button
                      id={`check-box-${q.id}`}
                      onClick={() => handleToggleCheck(q.id)}
                      className={`w-6 h-6 rounded-md border flex items-center justify-center shrink-0 mt-0.5 active:scale-90 custom-checkbox-transition cursor-pointer ${
                        isChecked
                          ? "bg-secondary-container border-on-secondary-container text-on-secondary-container"
                          : "border-outline text-transparent bg-transparent hover:border-primary"
                      }`}
                    >
                      <Check className="w-4 h-4 stroke-[3px]" />
                    </button>

                    {/* Question text */}
                    <span
                      onClick={() => handleToggleCheck(q.id)}
                      className={`cursor-pointer leading-relaxed text-left text-on-surface transition-all duration-200 ${getQuestionTextClass()} ${
                        isChecked ? "opacity-75 line-through text-outline" : ""
                      }`}
                    >
                      {q.text}
                    </span>
                  </div>

                  {/* Private shorthand note field */}
                  {isChecked && (
                    <div className="pl-9 animate-in slide-in-from-top-1 duration-200">
                      <label className="block text-[11px] font-bold text-outline uppercase tracking-wider mb-1">
                        കുറിപ്പ് (കുമ്പസാരക്കൂട്ടിൽ ഓർക്കാൻ മാത്രം ഉദാ: എത്ര തവണ):
                      </label>
                      <input
                        id={`note-input-${q.id}`}
                        type="text"
                        placeholder="മറന്നുപോകാതിരിക്കാൻ ചെറിയ ചിന്തകൾ ഇവിടെ ടൈപ്പ് ചെയ്യുക..."
                        value={notes[q.id] || ""}
                        onChange={(e) => handleNoteChange(q.id, e.target.value)}
                        className="w-full text-xs px-3 py-2 bg-surface-container-lowest border border-outline-variant rounded-lg focus:outline-none focus:border-tertiary focus:ring-1 focus:ring-tertiary"
                      />
                    </div>
                  )}
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Safety Shield Info and Secrecy Wipe buttons */}
      <div className="pt-2">
        <div className="bg-surface-container-low p-4 rounded-xl border border-dashed border-outline-variant flex items-start gap-2.5 mb-4">
          <Shield className="w-5 h-5 text-tertiary shrink-0 mt-0.5" />
          <div className="text-left text-[11px] text-on-surface-variant leading-relaxed">
            <strong>പൂർണ്ണ ഗോപ്യത ഉറപ്പ് തരുന്നു:</strong> നിങ്ങളുടെ കുറിപ്പുകൾ ഈ ഫോണിൽ മാത്രമാണ് സൂക്ഷിക്കുന്നത്; സെർവറുകളിലേക്ക് പോകുന്നില്ല. ഭയം കൂടാതെ എഴുതാം. താഴെയുള്ള വലിപ്പമേറിയ ചുവന്ന വിപ്പ് ബട്ടൺ ഉപയോഗിച്ച് കഴിഞ്ഞാൽ ഇത് പൂർണ്ണമായി ഡിലീറ്റ് ചെയ്യാം.
          </div>
        </div>

        {/* Clear everything button */}
        {(totalChecked > 0 || Object.keys(notes).length > 0) && (
          <button
            id="wipe-all-btn"
            onClick={handleWipeAll}
            className="w-full py-3.5 px-6 rounded-full bg-[#ffdad6] text-[#93000a] border border-red-200 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-sm tactile-button"
          >
            <Trash2 className="w-4 h-4" />
            രഹസ്യ കുറിപ്പുകൾ തുടച്ചുമാറ്റുക (Wipe Clean)
          </button>
        )}
      </div>

      {/* Wipe Confirmation Premium overlay modal instead of window.confirm */}
      <AnimatePresence>
        {showWipeConfirmation && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-300">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 5 }}
              className="w-full max-w-sm bg-surface rounded-2xl p-6 border border-outline-variant shadow-2xl text-center space-y-4"
            >
              <div className="w-16 h-16 bg-[#ffdad6] text-[#93000a] rounded-full flex items-center justify-center mx-auto text-3xl">
                ⚠️
              </div>
              
              <div className="space-y-1">
                <h3 className="font-serif text-lg font-bold text-primary">
                  മനഃപരിശോധന ഡിലീറ്റ് ചെയ്യുക?
                </h3>
                <p className="text-xs text-on-surface-variant leading-relaxed">
                  നിങ്ങളുടെ മനഃപരിശോധനാ വിവരങ്ങളും കുറിപ്പുകളും പൂർണ്ണമായി ഇവിടെത്തന്നെ ഡിലീറ്റ് ചെയ്യുകയാണോ? ഇത് കഴിഞ്ഞാൽ പിന്നീട് എടുക്കാൻ കഴിയില്ല.
                </p>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => setShowWipeConfirmation(false)}
                  className="flex-1 py-3 px-4 bg-surface-container text-on-surface font-semibold text-xs rounded-full hover:bg-surface-container-high transition-all cursor-pointer tactile-button"
                >
                  വേണ്ട (Cancel)
                </button>
                <button
                  onClick={handleWipeConfirm}
                  className="flex-1 py-3 px-4 bg-[#ba1a1a] text-white font-bold text-xs rounded-full hover:bg-red-700 transition-all cursor-pointer tactile-button"
                >
                  അതെ, കളയുക (Yes, Clear)
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
