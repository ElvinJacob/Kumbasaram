/**
 * SPDX-License-Identifier: Apache-2.0
 */

export type AppTab = "home" | "reflect" | "sacrament" | "kids";

export interface PrayerStep {
  id: number;
  title: string;
  subtitle: string;
  note: string;
  instructionType: "none" | "confession_note" | "contrition_note";
  sections: string[];
  tips?: string[];
  icon: string;
}

export interface ExaminationQuestion {
  id: string;
  text: string;
  category: string;
  isCustom?: boolean;
}

export interface ExaminationCategory {
  id: string;
  name: string;
  icon: string;
  description: string;
  questions: ExaminationQuestion[];
}

export interface KidPrayerStep {
  id: number;
  emoji: string;
  title: string;
  instruction: string;
  subText: string;
}

export type TextSize = "normal" | "large" | "extra-large";

export interface AppSettings {
  textSize: TextSize;
  pinEnabled: boolean;
  pinCode: string;
  isLocked: boolean;
}
