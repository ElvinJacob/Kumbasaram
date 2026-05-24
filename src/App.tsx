/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import BottomNav from "./components/BottomNav";
import HomeView from "./components/HomeView";
import ReflectView from "./components/ReflectView";
import SacramentView from "./components/SacramentView";
import KidsView from "./components/KidsView";
import { AppTab, TextSize } from "./types";
import { KeyRound, ShieldCheck, LockOpen } from "lucide-react";

export default function App() {
  const [tab, setTab] = useState<AppTab>(() => {
    const saved = localStorage.getItem("kumbasaram_active_tab");
    return (saved as AppTab) || "home";
  });

  const [textSize, setTextSize] = useState<TextSize>(() => {
    return (localStorage.getItem("kumbasaram_text_size") as TextSize) || "normal";
  });

  // PIN security states
  const [pinEnabled, setPinEnabled] = useState<boolean>(() => {
    return localStorage.getItem("kumbasaram_pin_enabled") === "true";
  });

  const [pinCode, setPinCode] = useState<string>(() => {
    return localStorage.getItem("kumbasaram_pin_code") || "1234";
  });

  const [isLocked, setIsLocked] = useState<boolean>(() => {
    return localStorage.getItem("kumbasaram_pin_enabled") === "true";
  });

  // Modal to customize PIN code when toggling on
  const [showPinSetup, setShowPinSetup] = useState<boolean>(false);
  const [newPin, setNewPin] = useState<string>("");
  const [newPinConfirm, setNewPinConfirm] = useState<string>("");
  const [pinSetupError, setPinSetupError] = useState<string>("");

  useEffect(() => {
    localStorage.setItem("kumbasaram_active_tab", tab);
    // Auto-lock reflection view when leaving it
    if (tab !== "reflect" && pinEnabled) {
      setIsLocked(true);
    }
  }, [tab, pinEnabled]);

  useEffect(() => {
    localStorage.setItem("kumbasaram_text_size", textSize);
  }, [textSize]);

  const handleTogglePin = () => {
    if (pinEnabled) {
      // Prompt configuration to disable
      const confirmed = window.confirm("സുരക്ഷാ ലോക്ക് പിൻ ഒഴിവാക്കണമേ? ഇത് നിങ്ങളുടെ ഫയലുകൾ പരസ്യമാക്കിയേക്കാം.");
      if (confirmed) {
        setPinEnabled(false);
        setIsLocked(false);
        localStorage.setItem("kumbasaram_pin_enabled", "false");
      }
    } else {
      // Toggle setup modal
      setNewPin("");
      setNewPinConfirm("");
      setPinSetupError("");
      setShowPinSetup(true);
    }
  };

  const handleSavePin = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPin.length !== 4 || !/^\d+$/.test(newPin)) {
      setPinSetupError("ദയവായി കൃത്യമായി നാല് അക്കങ്ങൾ (0-9) നൽകുക.");
      return;
    }
    if (newPin !== newPinConfirm) {
      setPinSetupError("രണ്ട് കോഡുകളും ഒരുപോലെയല്ല! വീണ്ടും പരിശോധിക്കുക.");
      return;
    }

    setPinCode(newPin);
    setPinEnabled(true);
    setIsLocked(true);
    localStorage.setItem("kumbasaram_pin_enabled", "true");
    localStorage.setItem("kumbasaram_pin_code", newPin);
    setShowPinSetup(false);
    alert("വിജയകരമായി പൂർത്തിയാക്കി! സുരക്ഷാ പിൻ വിജയകരമായി നിർമ്മിച്ചു. ഇനി ചിന്ത (Reflect) പേജ് തുറക്കാൻ ഈ കോഡ് ആവശ്യമാണ്. ⭐");
  };

  const handleLockScreen = () => {
    if (pinEnabled) {
      setIsLocked(true);
      setTab("reflect"); // Move to reflect to show lock screen directly
    }
  };

  return (
    <div className="bg-surface font-sans text-on-background min-h-screen pb-32 w-full transition-colors duration-300">
      {/* Universal branding, customization header */}
      <Header
        currentTab={tab}
        onBackToHome={() => setTab("home")}
        textSize={textSize}
        onTextSizeChange={setTextSize}
        pinEnabled={pinEnabled}
        onTogglePin={handleTogglePin}
        isLocked={isLocked}
        onLockScreen={handleLockScreen}
      />

      {/* Main viewport centering with responsive reading containers */}
      <main className="pt-20 px-5 max-w-2xl mx-auto w-full">
        {tab === "home" && <HomeView onTabChange={setTab} textSize={textSize} />}

        {tab === "reflect" && (
          <ReflectView
            textSize={textSize}
            pinEnabled={pinEnabled}
            pinCode={pinCode}
            isLocked={isLocked}
            onSetLockedState={setIsLocked}
          />
        )}

        {tab === "sacrament" && <SacramentView textSize={textSize} />}

        {tab === "kids" && <KidsView textSize={textSize} />}
      </main>

      {/* Primary bottom navigator matching active states */}
      <BottomNav currentTab={tab} onTabChange={setTab} />

      {/* Sizing and setup overlays (PIN code config modal) */}
      {showPinSetup && (
        <div className="fixed inset-0 bg-[#343029]/60 backdrop-blur-md z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest max-w-md w-full border border-outline-variant/40 rounded-2xl p-6 shadow-2xl animate-in scale-in-95 duration-150 text-left">
            <div className="flex items-center gap-2.5 text-primary mb-3.5 pb-2 border-b border-surface-container">
              <KeyRound className="w-6 h-6 text-secondary" />
              <h3 className="font-serif text-lg font-bold">രഹസ്യ പിൻ സജ്ജീകരിക്കാം</h3>
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed mb-4">
              നിങ്ങൾ എഴുതിവെക്കുന്ന വ്യക്തിപരമായ പാപങ്ങളും കുറിപ്പുകളും മറ്റുള്ളവർ കാണാതിരിക്കാൻ ഈ ഫോണിനായി ഒരു പാസ്‌കോഡ് സ്വന്തമായി നിർമ്മിക്കാവുന്നതാണ്.
            </p>

            <form onSubmit={handleSavePin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-outline-variant text-on-surface mb-1.5">
                  നാലക്ക നമ്പർ നൽകുക (4-Digit Code):
                </label>
                <input
                  type="password"
                  maxLength={4}
                  pattern="[0-9]*"
                  inputMode="numeric"
                  placeholder="ഉദാ: 1234"
                  value={newPin}
                  onChange={(e) => {
                    setNewPin(e.target.value);
                    setPinSetupError("");
                  }}
                  className="w-full text-center tracking-widest text-lg font-bold px-4 py-2 bg-surface-container rounded-lg border border-outline focus:outline-none focus:border-secondary"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-outline-variant text-on-surface mb-1.5">
                  കോഡ് വീണ്ടും ടൈപ്പ് ചെയ്യുക (Confirm Code):
                </label>
                <input
                  type="password"
                  maxLength={4}
                  pattern="[0-9]*"
                  inputMode="numeric"
                  placeholder="ഉദാ: 1234"
                  value={newPinConfirm}
                  onChange={(e) => {
                    setNewPinConfirm(e.target.value);
                    setPinSetupError("");
                  }}
                  className="w-full text-center tracking-widest text-lg font-bold px-4 py-2 bg-surface-container rounded-lg border border-outline focus:outline-none focus:border-secondary"
                  required
                />
              </div>

              {pinSetupError && (
                <p className="text-xs text-error font-semibold leading-relaxed animate-pulse">
                  ⚠️ {pinSetupError}
                </p>
              )}

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPinSetup(false)}
                  className="flex-1 py-3 bg-surface-container text-on-surface-variant text-xs font-bold rounded-full hover:bg-surface-container-high transition-all active:scale-95 cursor-pointer text-center"
                >
                  റദ്ദാക്കുക (Cancel)
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 bg-primary-container text-on-primary-container text-xs font-bold rounded-full hover:bg-primary transition-all active:scale-95 cursor-pointer text-center shadow-sm"
                >
                  സേവ് ചെയ്യുക
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
