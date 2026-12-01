/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";

interface AvatarBadgeProps {
  photoDataUrl?: string;
  emoji: string;
  sizeClass?: string;
  textSizeClass?: string;
}

export default function AvatarBadge({
  photoDataUrl,
  emoji,
  sizeClass = "w-11 h-11",
  textSizeClass = "text-2xl",
}: AvatarBadgeProps) {
  if (photoDataUrl) {
    return (
      <img
        src={photoDataUrl}
        alt="Profile"
        className={`${sizeClass} rounded-full object-cover border shrink-0`}
        style={{ borderColor: "var(--border-subtle)" }}
      />
    );
  }

  return (
    <span
      className={`${sizeClass} rounded-full themed-card-alt border flex items-center justify-center ${textSizeClass} shrink-0`}
    >
      {emoji}
    </span>
  );
}
