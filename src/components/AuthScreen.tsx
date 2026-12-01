/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";
import { Languages, Sparkles } from "lucide-react";
import { AppLanguage } from "../types";
import { t } from "../localization";
import { getFirebaseAuth, isFirebaseConfigured } from "../firebase";
import {
  AVATAR_OPTIONS,
  getSavedAvatar,
  getSavedRoomCode,
  getSavedUserName,
  saveAvatar,
  saveRoomCode,
  saveUserName,
} from "../squadService";

interface AuthScreenProps {
  language: AppLanguage;
  onToggleLanguage: () => void;
  onDemoContinue: (name: string, avatar: string, roomCode: string) => void;
}

export default function AuthScreen({
  language,
  onToggleLanguage,
  onDemoContinue,
}: AuthScreenProps) {
  const [isSignUp, setIsSignUp] = useState(true);
  const [name, setName] = useState(() => getSavedUserName());
  const [avatar, setAvatar] = useState(() => getSavedAvatar());
  const [roomCode, setRoomCode] = useState(() => getSavedRoomCode());
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const auth = getFirebaseAuth();
    if (!isFirebaseConfigured || !auth) {
      saveUserName(name);
      saveAvatar(avatar);
      const code = saveRoomCode(roomCode);
      onDemoContinue(name.trim() || "Friend", avatar, code);
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        const cleanName = name.trim() || "Friend";
        saveUserName(cleanName);
        saveAvatar(avatar);
        saveRoomCode(roomCode);

        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(cred.user, { displayName: cleanName });
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Authentication failed";
      if (msg.includes("auth/operation-not-allowed")) {
        setError(
          "Enable Email/Password sign-in in Firebase Console → Authentication → Sign-in method."
        );
      } else if (msg.includes("auth/email-already-in-use")) {
        setError("That email is already registered. Try logging in instead.");
      } else if (msg.includes("auth/invalid-credential") || msg.includes("auth/wrong-password")) {
        setError("Invalid email or password.");
      } else if (msg.includes("auth/weak-password")) {
        setError("Password must be at least 6 characters.");
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div data-state="GODS_CHILD" className="app-shell min-h-screen flex flex-col justify-center px-5 py-10">
      <div className="max-w-md w-full mx-auto space-y-5">
        {/* Top language switch */}
        <div className="flex justify-end">
          <button
            onClick={onToggleLanguage}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent-soft-fg)",
            }}
          >
            <Languages className="w-4 h-4" />
            <span>{t("language_toggle", language)}</span>
          </button>
        </div>

        <div className="themed-card rounded-3xl border p-6 shadow-md space-y-5">
          <div className="text-center space-y-1.5">
            <div
              className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center"
              style={{
                backgroundColor: "var(--accent-soft)",
                color: "var(--accent-soft-fg)",
              }}
            >
              <Sparkles className="w-6 h-6" />
            </div>
            <h1 className="font-serif text-2xl font-bold">{t("app_name", language)}</h1>
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {t("auth_welcome", language)}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {isSignUp && (
              <>
                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label
                      className="block text-[11px] font-semibold mb-1"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {t("your_name", language)}
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={20}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl border text-xs font-semibold bg-transparent"
                      style={{ borderColor: "var(--border-subtle)" }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-[11px] font-semibold mb-1"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {t("room_code", language)}
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={16}
                      value={roomCode}
                      onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                      className="w-full px-3 py-2.5 rounded-xl border text-xs font-mono font-bold bg-transparent"
                      style={{ borderColor: "var(--border-subtle)" }}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-[11px] font-semibold mb-1.5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {t("auth_pick_avatar", language)}
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {AVATAR_OPTIONS.map((emoji) => (
                      <button
                        type="button"
                        key={emoji}
                        onClick={() => setAvatar(emoji)}
                        className="w-9 h-9 rounded-full text-lg flex items-center justify-center border cursor-pointer"
                        style={
                          avatar === emoji
                            ? {
                                backgroundColor: "var(--accent-soft)",
                                borderColor: "var(--accent)",
                              }
                            : { borderColor: "var(--border-subtle)" }
                        }
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}

            <div>
              <label
                className="block text-[11px] font-semibold mb-1"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("auth_email", language)}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-transparent"
                style={{ borderColor: "var(--border-subtle)" }}
              />
            </div>

            <div>
              <label
                className="block text-[11px] font-semibold mb-1"
                style={{ color: "var(--text-secondary)" }}
              >
                {t("auth_password", language)}
              </label>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="w-full px-3.5 py-2.5 rounded-xl border text-sm bg-transparent"
                style={{ borderColor: "var(--border-subtle)" }}
              />
            </div>

            {error && (
              <p
                className="text-xs font-semibold p-2.5 rounded-xl"
                style={{
                  backgroundColor: "var(--danger-soft)",
                  color: "var(--danger)",
                }}
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-full text-sm font-bold cursor-pointer transition-transform active:scale-98 disabled:opacity-60"
              style={{
                backgroundColor: "var(--accent)",
                color: "var(--accent-fg)",
              }}
            >
              {loading
                ? "..."
                : isSignUp
                ? t("auth_signup", language)
                : t("auth_login", language)}
            </button>
          </form>

          {!isFirebaseConfigured && (
            <button
              type="button"
              onClick={() => {
                saveUserName(name);
                saveAvatar(avatar);
                const code = saveRoomCode(roomCode);
                onDemoContinue(name.trim() || "Friend", avatar, code);
              }}
              className="w-full py-2.5 rounded-full text-xs font-bold border cursor-pointer"
              style={{
                borderColor: "var(--accent)",
                color: "var(--accent)",
              }}
            >
              {t("auth_demo_continue", language)}
            </button>
          )}

          <div className="text-center pt-1">
            <button
              type="button"
              onClick={() => {
                setIsSignUp((v) => !v);
                setError("");
              }}
              className="text-xs font-semibold underline cursor-pointer"
              style={{ color: "var(--accent)" }}
            >
              {isSignUp ? t("auth_have_account", language) : t("auth_no_account", language)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
