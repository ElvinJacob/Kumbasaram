/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ArrowLeft, User, Type, Lock, Shield, Sparkles } from "lucide-react";
import { TextSize } from "../types";

interface HeaderProps {
  currentTab: string;
  onBackToHome: () => void;
  textSize: TextSize;
  onTextSizeChange: (size: TextSize) => void;
  pinEnabled: boolean;
  onTogglePin: () => void;
  isLocked: boolean;
  onLockScreen: () => void;
}

export default function Header({
  currentTab,
  onBackToHome,
  textSize,
  onTextSizeChange,
  pinEnabled,
  onTogglePin,
  isLocked,
  onLockScreen,
}: HeaderProps) {
  const [showSettings, setShowSettings] = useState(false);

  const getTextSizeLabel = (size: TextSize) => {
    switch (size) {
      case "normal":
        return "സാധാരണ (Normal)";
      case "large":
        return "വലുത് (Large)";
      case "extra-large":
        return "വളരെ വലുത് (XL)";
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-surface border-b border-surface-container shadow-sm">
      {/* Left Back Arrow, visible when not on home */}
      <div className="flex items-center gap-2">
        {currentTab !== "home" ? (
          <button
            id="back-btn"
            onClick={onBackToHome}
            className="hover:bg-surface-container rounded-full p-2 active:scale-90 transition-all text-primary cursor-pointer group"
            aria-label="Back to home"
          >
            <ArrowLeft className="w-6 h-6 group-hover:-translate-x-1 transition-transform duration-300" />
          </button>
        ) : (
          <div className="w-10 h-10 flex items-center justify-center text-primary-container">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
        )}
      </div>

      {/* Brand title precisely centered */}
      <div className="text-center">
        <h1 className="font-serif text-3xl font-extrabold tracking-tight text-primary select-none cursor-pointer hover:opacity-80 transition-opacity active:scale-98 duration-150" onClick={onBackToHome}>
          കൂദാശ
        </h1>
      </div>

      {/* Settings / Sizing menu */}
      <div className="relative flex items-center gap-2">
        <button
          id="settings-btn"
          onClick={() => setShowSettings(!showSettings)}
          className={`rounded-full p-2 active:scale-90 transition-all flex items-center justify-center cursor-pointer group ${
            showSettings ? "bg-primary-fixed text-primary" : "hover:bg-surface-container text-primary"
          }`}
          aria-label="Account and options"
        >
          <User className="w-6 h-6 group-hover:scale-110 duration-300" />
        </button>

        {showSettings && (
          <div className="absolute right-0 top-12 w-64 bg-surface-container-lowest border border-outline-variant/30 rounded-xl shadow-xl p-4 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="flex items-center gap-2 pb-2 mb-3 border-b border-surface-container text-primary">
              <Shield className="w-5 h-5" />
              <h4 className="font-semibold text-caption text-on-surface">ആപ്പ് ഓപ്ഷനുകൾ</h4>
            </div>

            {/* Text Sizing Section */}
            <div className="mb-4">
              <span className="text-xs text-on-surface-variant font-medium flex items-center gap-1.5 mb-1.5">
                <Type className="w-3.5 h-3.5" />
                അക്ഷരങ്ങളുടെ വലിപ്പം (Text Size)
              </span>
              <div className="grid grid-cols-3 gap-1 bg-surface-container-low p-1 rounded-lg">
                {(["normal", "large", "extra-large"] as TextSize[]).map((size) => (
                  <button
                    key={size}
                    onClick={() => {
                      onTextSizeChange(size);
                    }}
                    className={`text-xs py-1.5 px-1 rounded-md capitalize font-medium transition-all ${
                      textSize === size
                        ? "bg-primary text-on-primary shadow-sm"
                        : "text-on-surface-variant hover:bg-surface-container"
                    }`}
                  >
                    {size === "normal" ? "Normal" : size === "large" ? "Large" : "XL"}
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-outline mt-1 text-right">
                നിലവിൽ: {getTextSizeLabel(textSize)}
              </p>
            </div>

            {/* Privacy Shield PIN option */}
            <div className="pt-2 border-t border-surface-container">
              <div className="flex justify-between items-center">
                <span className="text-xs text-on-surface-variant font-medium flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5" />
                  രഹസ്യ കോഡ് (Privacy PIN)
                </span>
                <button
                  id="toggle-pin-btn"
                  onClick={onTogglePin}
                  className={`text-xs px-2.5 py-1 rounded-md font-semibold transition-all ${
                    pinEnabled
                      ? "bg-secondary-container text-on-secondary-container"
                      : "bg-surface-container-high text-on-surface-variant"
                  }`}
                >
                  {pinEnabled ? "ഓൺ (ON)" : "ഓഫ് (OFF)"}
                </button>
              </div>

              {pinEnabled && (
                <button
                  id="lock-now-btn"
                  onClick={() => {
                    onLockScreen();
                    setShowSettings(false);
                  }}
                  className="w-full mt-3 text-xs py-2 bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20 active:scale-95 transition-all rounded-lg font-bold flex items-center justify-center gap-1.5"
                >
                  <Lock className="w-3.5 h-3.5" />
                  രഹസ്യ വിവരങ്ങൾ ലോക്ക് ചെയ്യുക
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
