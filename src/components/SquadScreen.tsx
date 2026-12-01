/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Church, Droplets, Flame, HeartHandshake, ShieldCheck, Users } from "lucide-react";
import { AppLanguage, ChurchStatus, FriendProfile, SpiritualState } from "../types";
import { formatDaysElapsed, t } from "../localization";
import { daysBetweenToday, getSpiritualState } from "../repository";
import { AVATAR_OPTIONS } from "../squadService";
import { isFirebaseConfigured } from "../firebase";
import AvatarBadge from "./AvatarBadge";

interface SquadScreenProps {
  language: AppLanguage;
  members: FriendProfile[];
  myId: string;
  myName: string;
  myAvatar: string;
  myPhoto: string;
  roomCode: string;
  churchStatus: ChurchStatus;
  syncError?: string;
  onUpdateProfile: (name: string, avatar: string, roomCode: string) => void;
  onUpdateChurchStatus: (status: ChurchStatus) => void;
  onSendNudge: (targetId: string, type: "pray" | "holy_water") => void;
}

function getFunnyRankLabel(
  state: SpiritualState,
  days: number | null,
  language: AppLanguage
): string {
  if (state === "GODS_CHILD") {
    if (days !== null && days <= 3) return t("funny_fresh_saint", language);
    return t("funny_saint", language);
  }
  if (state === "DRIFTING") return t("funny_drifting", language);
  return t("funny_devil", language);
}

export default function SquadScreen({
  language,
  members,
  myId,
  myName,
  myAvatar,
  myPhoto,
  roomCode,
  churchStatus,
  syncError,
  onUpdateProfile,
  onUpdateChurchStatus,
  onSendNudge,
}: SquadScreenProps) {
  const [nameInput, setNameInput] = useState(myName);
  const [avatarInput, setAvatarInput] = useState(myAvatar);
  const [roomInput, setRoomInput] = useState(roomCode);
  const [editingProfile, setEditingProfile] = useState(false);

  // Sort from purest (fewest days elapsed) to most overdue
  const sortedMembers = [...members].sort((a, b) => {
    const da = a.lastConfessionDate ? daysBetweenToday(a.lastConfessionDate) : 9999;
    const db = b.lastConfessionDate ? daysBetweenToday(b.lastConfessionDate) : 9999;
    return da - db;
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(nameInput, avatarInput, roomInput);
    setEditingProfile(false);
  };

  const statusButtons: { id: ChurchStatus; labelKey: string; emoji: string }[] = [
    { id: "IDLE", labelKey: "status_idle", emoji: "🏠" },
    { id: "HEADING_TO_CHURCH", labelKey: "status_heading", emoji: "🚗" },
    { id: "IN_CONFESSIONAL", labelKey: "status_confessing", emoji: "🙏" },
  ];

  return (
    <div className="space-y-5">
      {/* Header & Sync Badge */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-serif text-xl font-bold flex items-center gap-2">
            <Users className="w-5 h-5" style={{ color: "var(--accent)" }} />
            <span>{t("squad_title", language)}</span>
          </h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>
            {t("squad_subtitle", language)}
          </p>
        </div>
        <span
          className="text-[10px] font-bold px-2.5 py-1 rounded-full shrink-0"
          style={{
            backgroundColor: isFirebaseConfigured ? "var(--accent-soft)" : "var(--badge-bg)",
            color: isFirebaseConfigured ? "var(--accent-soft-fg)" : "var(--badge-fg)",
          }}
        >
          {isFirebaseConfigured ? t("live_sync_badge", language) : "Demo"}
        </span>
      </div>

      {/* Firestore Sync Error Banner */}
      {syncError && (
        <div
          className="rounded-xl border p-3.5 text-xs font-semibold"
          style={{
            backgroundColor: "var(--danger-soft)",
            color: "var(--danger)",
            borderColor: "var(--border-subtle)",
          }}
        >
          Sync error: {syncError}
        </div>
      )}

      {/* Firebase Demo Info Banner (shown only when Firebase env vars are not set) */}
      {!isFirebaseConfigured && (
        <div
          className="rounded-xl border p-3.5 text-xs space-y-1"
          style={{
            backgroundColor: "var(--badge-bg)",
            color: "var(--badge-fg)",
            borderColor: "var(--border-subtle)",
          }}
        >
          <p className="font-bold">{t("demo_mode_title", language)}</p>
          <p className="opacity-90 leading-relaxed">{t("demo_mode_desc", language)}</p>
        </div>
      )}

      {/* My Profile & Live Church Status Card */}
      <div className="themed-card rounded-2xl border p-4 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <AvatarBadge photoDataUrl={myPhoto} emoji={myAvatar} sizeClass="w-10 h-10" textSizeClass="text-xl" />
            <div>
              <p className="text-sm font-bold">{myName}</p>
              <p className="text-[11px]" style={{ color: "var(--text-secondary)" }}>
                {t("room_code", language)}: <span className="font-mono font-bold">{roomCode}</span>
              </p>
            </div>
          </div>

          <button
            onClick={() => setEditingProfile((v) => !v)}
            className="text-xs font-bold px-3 py-1.5 rounded-full cursor-pointer"
            style={{
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent-soft-fg)",
            }}
          >
            {editingProfile ? t("cancel", language) : "Edit"}
          </button>
        </div>

        {editingProfile && (
          <form onSubmit={handleSaveProfile} className="space-y-3 pt-2 border-t" style={{ borderColor: "var(--border-subtle)" }}>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: "var(--text-secondary)" }}>
                  {t("your_name", language)}
                </label>
                <input
                  type="text"
                  maxLength={20}
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border text-xs font-semibold bg-transparent"
                  style={{ borderColor: "var(--border-subtle)" }}
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold mb-1" style={{ color: "var(--text-secondary)" }}>
                  {t("room_code", language)}
                </label>
                <input
                  type="text"
                  maxLength={16}
                  value={roomInput}
                  onChange={(e) => setRoomInput(e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 rounded-xl border text-xs font-mono font-bold bg-transparent"
                  style={{ borderColor: "var(--border-subtle)" }}
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {AVATAR_OPTIONS.map((emoji) => (
                <button
                  type="button"
                  key={emoji}
                  onClick={() => setAvatarInput(emoji)}
                  className="w-9 h-9 rounded-full text-lg flex items-center justify-center border cursor-pointer"
                  style={
                    avatarInput === emoji
                      ? { backgroundColor: "var(--accent-soft)", borderColor: "var(--accent)" }
                      : { borderColor: "var(--border-subtle)" }
                  }
                >
                  {emoji}
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-full text-xs font-bold cursor-pointer"
              style={{ backgroundColor: "var(--accent)", color: "var(--accent-fg)" }}
            >
              {t("join_room", language)}
            </button>
          </form>
        )}

        {/* Live Church Status Selector */}
        <div className="space-y-1.5">
          <p className="text-[11px] font-bold uppercase tracking-wide" style={{ color: "var(--text-secondary)" }}>
            {t("my_church_status", language)}
          </p>
          <div className="grid grid-cols-3 gap-1.5">
            {statusButtons.map((btn) => {
              const active = churchStatus === btn.id;
              return (
                <button
                  key={btn.id}
                  onClick={() => onUpdateChurchStatus(btn.id)}
                  className="py-2 px-2 rounded-xl border text-[11px] font-bold flex flex-col items-center gap-0.5 cursor-pointer transition-all active:scale-95"
                  style={
                    active
                      ? {
                          backgroundColor: "var(--accent)",
                          color: "var(--accent-fg)",
                          borderColor: "var(--accent)",
                        }
                      : {
                          backgroundColor: "var(--bg-card-alt)",
                          color: "var(--text-secondary)",
                          borderColor: "var(--border-subtle)",
                        }
                  }
                >
                  <span className="text-sm">{btn.emoji}</span>
                  <span className="truncate max-w-full">{t(btn.labelKey, language)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Saints vs Sinners Leaderboard */}
      <div className="space-y-3">
        {sortedMembers.map((member, index) => {
          const days = member.lastConfessionDate
            ? daysBetweenToday(member.lastConfessionDate)
            : null;
          const state = getSpiritualState(days);
          const isMe = member.id === myId;
          const needsHolyWater = state === "DRIFTING" || state === "DEVILS_CHILD";

          return (
            <div
              key={member.id}
              className="themed-card rounded-2xl border p-4 shadow-xs space-y-3"
              style={isMe ? { borderColor: "var(--accent)" } : undefined}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <AvatarBadge
                      photoDataUrl={member.photoDataUrl}
                      emoji={member.avatarEmoji}
                      sizeClass="w-11 h-11"
                      textSizeClass="text-2xl"
                    />
                    <span
                      className="absolute -top-1 -left-1 w-5 h-5 rounded-full text-[10px] font-bold flex items-center justify-center"
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-fg)",
                      }}
                    >
                      #{index + 1}
                    </span>
                  </div>

                  <div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <p className="text-sm font-bold">
                        {member.name}
                        {isMe ? " (You)" : ""}
                      </p>
                      {member.churchStatus === "HEADING_TO_CHURCH" && (
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1"
                          style={{
                            backgroundColor: "var(--accent-soft)",
                            color: "var(--accent-soft-fg)",
                          }}
                        >
                          <Church className="w-3 h-3" />
                          {t("status_heading", language)}
                        </span>
                      )}
                      {member.churchStatus === "IN_CONFESSIONAL" && (
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1 animate-pulse"
                          style={{
                            backgroundColor: "var(--badge-bg)",
                            color: "var(--badge-fg)",
                          }}
                        >
                          🙏 {t("status_confessing", language)}
                        </span>
                      )}
                    </div>

                    <p className="text-xs font-semibold mt-0.5" style={{ color: "var(--text-secondary)" }}>
                      {getFunnyRankLabel(state, days, language)}
                    </p>
                    {member.bio && (
                      <p className="text-[11px] italic mt-0.5 opacity-85">
                        "{member.bio}"
                      </p>
                    )}
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span
                    className="inline-flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full"
                    style={
                      state === "DEVILS_CHILD"
                        ? { backgroundColor: "var(--danger-soft)", color: "var(--danger)" }
                        : { backgroundColor: "var(--badge-bg)", color: "var(--badge-fg)" }
                    }
                  >
                    {state === "DEVILS_CHILD" && <Flame className="w-3 h-3" />}
                    {days !== null ? formatDaysElapsed(days, language) : "—"}
                  </span>
                </div>
              </div>

              {/* Last Nudge + Counters + Action Buttons */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                <div className="text-[11px] flex items-center gap-3" style={{ color: "var(--text-secondary)" }}>
                  <span>🙏 {member.prayersReceived}</span>
                  <span>💧 {member.holyWaterCount}</span>
                  {member.lastNudge && (
                    <span className="truncate max-w-[140px] opacity-85">{member.lastNudge}</span>
                  )}
                </div>

                {!isMe && (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onSendNudge(member.id, "pray")}
                      className="px-2.5 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer active:scale-95"
                      style={{
                        backgroundColor: "var(--accent-soft)",
                        color: "var(--accent-soft-fg)",
                      }}
                    >
                      <HeartHandshake className="w-3 h-3" />
                      {t("pray_btn", language)}
                    </button>
                    <button
                      onClick={() => onSendNudge(member.id, "holy_water")}
                      className="px-2.5 py-1 rounded-full text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer active:scale-95"
                      style={
                        needsHolyWater
                          ? { backgroundColor: "var(--danger-soft)", color: "var(--danger)" }
                          : { backgroundColor: "var(--bg-card-alt)", color: "var(--text-secondary)" }
                      }
                    >
                      <Droplets className="w-3 h-3" />
                      {t("holy_water_btn", language)}
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Privacy Guarantee */}
      <div className="themed-card-alt rounded-xl border p-3.5 flex items-start gap-2.5 text-[11px]" style={{ color: "var(--text-secondary)" }}>
        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--accent)" }} />
        <p className="leading-relaxed">{t("privacy_note", language)}</p>
      </div>
    </div>
  );
}
