/**
 * SPDX-License-Identifier: Apache-2.0
 */

export type Tab = "home" | "guidance" | "history" | "squad" | "chat" | "profile";

export type AppLanguage = "en" | "ml";

export type SpiritualState = "GODS_CHILD" | "DRIFTING" | "DEVILS_CHILD";

export type ChurchStatus = "IDLE" | "HEADING_TO_CHURCH" | "IN_CONFESSIONAL";

export interface GuidanceStep {
  id: number;
  titleKey: string;
  descKey: string;
}

export interface FriendProfile {
  id: string;
  name: string;
  avatarEmoji: string;
  photoDataUrl?: string;
  bio?: string;
  lastConfessionDate: string | null;
  churchStatus: ChurchStatus;
  prayersReceived: number;
  holyWaterCount: number;
  lastNudge?: string;
  updatedAt: number;
}

export interface ParishRoom {
  id: string;
  parishName: string;
  updatedAt: number;
}

export interface ChatMessage {
  id: string;
  type: "chat" | "invite";
  senderId: string;
  senderName: string;
  senderAvatar: string;
  senderPhotoUrl?: string;
  text: string;
  churchName?: string;
  confessionTime?: string;
  joinedBy?: string[];
  createdAt: number;
}
