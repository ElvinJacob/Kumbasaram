/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef, useState } from "react";
import { Camera, Check, LogOut, Trash2 } from "lucide-react";
import { AppLanguage } from "../types";
import { t } from "../localization";
import { AVATAR_OPTIONS } from "../squadService";
import AvatarBadge from "./AvatarBadge";

interface ProfileScreenProps {
  language: AppLanguage;
  myName: string;
  myAvatar: string;
  myPhoto: string;
  myBio: string;
  roomCode: string;
  email?: string | null;
  onSave: (data: {
    name: string;
    avatar: string;
    photoDataUrl: string;
    bio: string;
    roomCode: string;
  }) => void;
  onSignOut: () => void;
}

function resizeImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Failed to read image"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Invalid image"));
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas not available"));
          return;
        }
        const minDim = Math.min(img.width, img.height);
        const sx = (img.width - minDim) / 2;
        const sy = (img.height - minDim) / 2;
        ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);
        resolve(canvas.toDataURL("image/jpeg", 0.78));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export default function ProfileScreen({
  language,
  myName,
  myAvatar,
  myPhoto,
  myBio,
  roomCode,
  email,
  onSave,
  onSignOut,
}: ProfileScreenProps) {
  const [name, setName] = useState(myName);
  const [avatar, setAvatar] = useState(myAvatar);
  const [photoDataUrl, setPhotoDataUrl] = useState(myPhoto);
  const [bio, setBio] = useState(myBio);
  const [room, setRoom] = useState(roomCode);
  const [savedToast, setSavedToast] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const resized = await resizeImageToDataUrl(file);
      setPhotoDataUrl(resized);
    } catch {
      // Ignore invalid image
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: name.trim() || "Friend",
      avatar,
      photoDataUrl,
      bio: bio.trim(),
      roomCode: room,
    });
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-xl font-bold">{t("profile_title", language)}</h2>
          {email && (
            <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
              {email}
            </p>
          )}
        </div>
        <button
          onClick={onSignOut}
          className="px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
          style={{
            backgroundColor: "var(--danger-soft)",
            color: "var(--danger)",
          }}
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>{t("auth_signout", language)}</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="themed-card rounded-3xl border p-6 space-y-5">
        {/* Profile Picture Section */}
        <div className="flex flex-col items-center gap-3">
          <AvatarBadge
            photoDataUrl={photoDataUrl}
            emoji={avatar}
            sizeClass="w-24 h-24"
            textSizeClass="text-5xl"
          />

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => void handlePhotoChange(e)}
            className="hidden"
          />

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              style={{
                backgroundColor: "var(--accent-soft)",
                color: "var(--accent-soft-fg)",
              }}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{t("upload_photo", language)}</span>
            </button>

            {photoDataUrl && (
              <button
                type="button"
                onClick={() => setPhotoDataUrl("")}
                className="px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                style={{
                  backgroundColor: "var(--danger-soft)",
                  color: "var(--danger)",
                }}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t("remove_photo", language)}</span>
              </button>
            )}
          </div>
        </div>

        {/* Emoji Fallback Picker */}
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
                    : { borderColor: "var(--border-inner)" }
                }
              >
                {emoji}
              </button>
            ))}
          </div>
        </div>

        {/* Name & Room */}
        <div className="grid grid-cols-2 gap-3">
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
              className="w-full px-3.5 py-2.5 rounded-xl border text-xs font-semibold bg-transparent"
              style={{ borderColor: "var(--border-inner)" }}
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
              value={room}
              onChange={(e) => setRoom(e.target.value.toUpperCase())}
              className="w-full px-3.5 py-2.5 rounded-xl border text-xs font-mono font-bold bg-transparent"
              style={{ borderColor: "var(--border-inner)" }}
            />
          </div>
        </div>

        {/* About / Bio */}
        <div>
          <label
            className="block text-[11px] font-semibold mb-1"
            style={{ color: "var(--text-secondary)" }}
          >
            {t("about_me", language)}
          </label>
          <textarea
            rows={3}
            maxLength={140}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder={t("about_placeholder", language)}
            className="w-full px-3.5 py-2.5 rounded-xl border text-xs bg-transparent resize-none"
            style={{ borderColor: "var(--border-inner)" }}
          />
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-full text-sm font-bold flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-98"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-fg)",
          }}
        >
          {savedToast ? (
            <>
              <Check className="w-4 h-4" />
              <span>{t("profile_saved", language)}</span>
            </>
          ) : (
            <span>{t("save_profile", language)}</span>
          )}
        </button>
      </form>
    </div>
  );
}
