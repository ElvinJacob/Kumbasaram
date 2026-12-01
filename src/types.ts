/**
 * SPDX-License-Identifier: Apache-2.0
 */

export type Tab = "home" | "guidance" | "history";

export type AppLanguage = "en" | "ml";

export type SpiritualState = "GODS_CHILD" | "DRIFTING" | "DEVILS_CHILD";

export interface GuidanceStep {
  id: number;
  titleKey: string;
  descKey: string;
}
