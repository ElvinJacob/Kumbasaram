/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Church, MessageCircle, Send, Sparkles, Users, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { AppLanguage, ChatMessage, ParishRoom } from "../types";
import { t } from "../localization";
import {
  ensureParishRoom,
  formatRoomCode,
  rsvpConfessionInvite,
  sendChatMessage,
  subscribeToMessages,
  subscribeToParishRooms,
} from "../squadService";

interface ParishChatScreenProps {
  language: AppLanguage;
  myId: string;
  myName: string;
  myAvatar: string;
  roomCode: string;
  onChangeRoom: (newRoomCode: string) => void;
}

export default function ParishChatScreen({
  language,
  myId,
  myName,
  myAvatar,
  roomCode,
  onChangeRoom,
}: ParishChatScreenProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [parishRooms, setParishRooms] = useState<ParishRoom[]>([]);
  const [chatError, setChatError] = useState<string>("");
  const [text, setText] = useState("");

  // Modals
  const [showParishModal, setShowParishModal] = useState(false);
  const [newParishName, setNewParishName] = useState("");
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [inviteChurch, setInviteChurch] = useState("");
  const [inviteTime, setInviteTime] = useState("");
  const [inviteNote, setInviteNote] = useState("");

  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    void ensureParishRoom(roomCode);
    const unsubMsgs = subscribeToMessages(roomCode, setMessages, setChatError);
    const unsubRooms = subscribeToParishRooms(setParishRooms, setChatError);
    return () => {
      unsubMsgs();
      unsubRooms();
    };
  }, [roomCode]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const activeParish = parishRooms.find((r) => r.id === roomCode);

  const handleSendText = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    setText("");
    try {
      await sendChatMessage(
        roomCode,
        {
          type: "chat",
          senderId: myId,
          senderName: myName,
          senderAvatar: myAvatar,
          text: clean,
        },
        setMessages
      );
    } catch (err: unknown) {
      setChatError(err instanceof Error ? err.message : "Failed to send message");
    }
  };

  const handleSendInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inviteChurch.trim() || !inviteTime.trim()) return;
    const churchName = inviteChurch.trim();
    const confessionTime = inviteTime.trim();
    const note = inviteNote.trim();
    setShowInviteModal(false);
    setInviteChurch("");
    setInviteTime("");
    setInviteNote("");

    try {
      await sendChatMessage(
        roomCode,
        {
          type: "invite",
          senderId: myId,
          senderName: myName,
          senderAvatar: myAvatar,
          text: note || `${myName} invited everyone for confession!`,
          churchName,
          confessionTime,
          joinedBy: [myName],
        },
        setMessages
      );
    } catch (err: unknown) {
      setChatError(err instanceof Error ? err.message : "Failed to send invite");
    }
  };

  const handleJoinOrCreateParish = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newParishName.trim();
    if (!cleanName) return;
    const code = formatRoomCode(cleanName);
    await ensureParishRoom(code, cleanName);
    onChangeRoom(code);
    setNewParishName("");
    setShowParishModal(false);
  };

  return (
    <div className="flex flex-col space-y-4">
      {/* Top Parish Room Bar */}
      <div className="themed-card rounded-2xl border p-4 shadow-sm flex items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <Church className="w-4 h-4 shrink-0" style={{ color: "var(--accent)" }} />
            <h2 className="font-serif text-base font-bold truncate">
              {activeParish?.parishName || roomCode}
            </h2>
          </div>
          <p className="text-[11px] font-mono" style={{ color: "var(--text-secondary)" }}>
            {t("room_code", language)}: {roomCode}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setShowParishModal(true)}
            className="px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer inline-flex items-center gap-1"
            style={{
              backgroundColor: "var(--accent-soft)",
              color: "var(--accent-soft-fg)",
            }}
          >
            <Users className="w-3.5 h-3.5" />
            <span>{t("switch_parish", language)}</span>
          </button>
        </div>
      </div>

      {/* Invite for Confession CTA */}
      <button
        id="invite-confession-btn"
        onClick={() => {
          setInviteChurch(activeParish?.parishName || "");
          setShowInviteModal(true);
        }}
        className="w-full py-3 px-4 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-98 shadow-sm"
        style={{
          backgroundColor: "var(--accent)",
          color: "var(--accent-fg)",
        }}
      >
        <Sparkles className="w-4 h-4" />
        <span>{t("invite_confession", language)}</span>
      </button>

      {chatError && (
        <div
          className="rounded-xl border p-3 text-xs font-semibold"
          style={{
            backgroundColor: "var(--danger-soft)",
            color: "var(--danger)",
            borderColor: "var(--border-subtle)",
          }}
        >
          {chatError}
        </div>
      )}

      {/* Messages Feed */}
      <div className="themed-card rounded-2xl border p-4 min-h-[300px] max-h-[52vh] overflow-y-auto space-y-3">
        {messages.length === 0 ? (
          <div className="h-56 flex flex-col items-center justify-center text-center gap-2">
            <MessageCircle className="w-8 h-8 opacity-40" />
            <p className="text-xs max-w-xs" style={{ color: "var(--text-secondary)" }}>
              {t("no_messages", language)}
            </p>
          </div>
        ) : (
          messages.map((msg) => {
            const isMe = msg.senderId === myId;
            const timeStr = new Date(msg.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            });

            if (msg.type === "invite") {
              const joined = msg.joinedBy || [];
              const alreadyJoined = joined.includes(myName);

              return (
                <div
                  key={msg.id}
                  className="rounded-2xl border p-4 space-y-2.5"
                  style={{
                    backgroundColor: "var(--badge-bg)",
                    color: "var(--badge-fg)",
                    borderColor: "var(--border-subtle)",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{msg.senderAvatar}</span>
                      <span className="text-xs font-bold">
                        {msg.senderName} • ⛪ {t("invite_confession", language)}
                      </span>
                    </div>
                    <span className="text-[10px] opacity-75">{timeStr}</span>
                  </div>

                  <div className="space-y-1">
                    <p className="font-serif text-sm font-bold">
                      {msg.churchName} — {msg.confessionTime}
                    </p>
                    {msg.text && <p className="text-xs opacity-90">{msg.text}</p>}
                  </div>

                  <div className="flex items-center justify-between gap-2 pt-1">
                    <p className="text-[11px] font-semibold">
                      🙌 {joined.join(", ")} ({joined.length})
                    </p>
                    <button
                      onClick={() =>
                        void rsvpConfessionInvite(roomCode, msg.id, myName, setMessages)
                      }
                      disabled={alreadyJoined}
                      className="px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer disabled:opacity-60"
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-fg)",
                      }}
                    >
                      {alreadyJoined ? t("joined_badge", language) : t("count_me_in", language)}
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMe ? "items-end" : "items-start"}`}
              >
                <div
                  className="max-w-[82%] rounded-2xl px-3.5 py-2.5 space-y-1 border"
                  style={
                    isMe
                      ? {
                          backgroundColor: "var(--accent)",
                          color: "var(--accent-fg)",
                          borderColor: "var(--accent)",
                        }
                      : {
                          backgroundColor: "var(--bg-card-alt)",
                          color: "var(--text-primary)",
                          borderColor: "var(--border-subtle)",
                        }
                  }
                >
                  {!isMe && (
                    <p className="text-[10px] font-bold opacity-80">
                      {msg.senderAvatar} {msg.senderName}
                    </p>
                  )}
                  <p className="text-xs leading-relaxed break-words">{msg.text}</p>
                  <p className="text-[9px] opacity-70 text-right">{timeStr}</p>
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Chat Input Bar */}
      <form onSubmit={handleSendText} className="flex items-center gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t("type_message", language)}
          className="themed-card flex-1 px-4 py-3 rounded-full border text-sm focus:outline-none"
          style={{ borderColor: "var(--border-subtle)", color: "var(--text-primary)" }}
        />
        <button
          type="submit"
          className="p-3 rounded-full cursor-pointer transition-transform active:scale-95 shrink-0"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-fg)",
          }}
          aria-label="Send"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      {/* Switch / Create Parish Modal */}
      <AnimatePresence>
        {showParishModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="themed-card w-full max-w-sm rounded-2xl border p-5 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold">{t("parish_rooms", language)}</h3>
                <button
                  onClick={() => setShowParishModal(false)}
                  className="p-1 rounded-full cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-2 max-h-48 overflow-y-auto">
                {parishRooms.map((room) => (
                  <button
                    key={room.id}
                    onClick={() => {
                      onChangeRoom(room.id);
                      setShowParishModal(false);
                    }}
                    className="themed-card-alt w-full text-left p-3 rounded-xl border flex items-center justify-between cursor-pointer"
                    style={
                      room.id === roomCode ? { borderColor: "var(--accent)" } : undefined
                    }
                  >
                    <div>
                      <p className="text-xs font-bold">{room.parishName}</p>
                      <p className="text-[10px] font-mono opacity-75">{room.id}</p>
                    </div>
                    {room.id === roomCode && (
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: "var(--accent)",
                          color: "var(--accent-fg)",
                        }}
                      >
                        Active
                      </span>
                    )}
                  </button>
                ))}
              </div>

              <form onSubmit={handleJoinOrCreateParish} className="space-y-2.5 pt-2 border-t" style={{ borderColor: "var(--border-subtle)" }}>
                <input
                  type="text"
                  required
                  value={newParishName}
                  onChange={(e) => setNewParishName(e.target.value)}
                  placeholder={t("parish_name_placeholder", language)}
                  className="w-full px-3.5 py-2.5 rounded-xl border text-xs bg-transparent"
                  style={{ borderColor: "var(--border-subtle)" }}
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-full text-xs font-bold cursor-pointer"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-fg)",
                  }}
                >
                  {t("create_join_parish", language)}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Invite for Confession Modal */}
      <AnimatePresence>
        {showInviteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="themed-card w-full max-w-sm rounded-2xl border p-5 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg font-bold">
                  ⛪ {t("invite_confession", language)}
                </h3>
                <button
                  onClick={() => setShowInviteModal(false)}
                  className="p-1 rounded-full cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSendInvite} className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold mb-1" style={{ color: "var(--text-secondary)" }}>
                    {t("invite_church_label", language)}
                  </label>
                  <input
                    type="text"
                    required
                    value={inviteChurch}
                    onChange={(e) => setInviteChurch(e.target.value)}
                    placeholder="St. Mary's Church"
                    className="w-full px-3 py-2 rounded-xl border text-xs bg-transparent"
                    style={{ borderColor: "var(--border-subtle)" }}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold mb-1" style={{ color: "var(--text-secondary)" }}>
                    {t("invite_time_label", language)}
                  </label>
                  <input
                    type="text"
                    required
                    value={inviteTime}
                    onChange={(e) => setInviteTime(e.target.value)}
                    placeholder="Saturday 5:00 PM"
                    className="w-full px-3 py-2 rounded-xl border text-xs bg-transparent"
                    style={{ borderColor: "var(--border-subtle)" }}
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold mb-1" style={{ color: "var(--text-secondary)" }}>
                    {t("invite_note_label", language)}
                  </label>
                  <input
                    type="text"
                    value={inviteNote}
                    onChange={(e) => setInviteNote(e.target.value)}
                    placeholder="Let's clear our souls before Sunday!"
                    className="w-full px-3 py-2 rounded-xl border text-xs bg-transparent"
                    style={{ borderColor: "var(--border-subtle)" }}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full text-xs font-bold cursor-pointer"
                  style={{
                    backgroundColor: "var(--accent)",
                    color: "var(--accent-fg)",
                  }}
                >
                  {t("send_invite", language)}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
