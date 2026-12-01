/**
 * SPDX-License-Identifier: Apache-2.0
 */

export type Tab = "home" | "guidance" | "history" | "squad";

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
  lastConfessionDate: string | null;
  churchStatus: ChurchStatus;
  prayersReceived: number;
  holyWaterCount: number;
  lastNudge?: string;
  updatedAt: number;
}
