/**
 * SPDX-License-Identifier: Apache-2.0
 */

import { SpiritualState } from "./types";

const STORAGE_KEY_DATES = "confession_dates";

/** Return local calendar date as YYYY-MM-DD. */
export function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** Parse YYYY-MM-DD into a local midnight Date. */
export function parseLocalDate(isoDate: string): Date {
  const [y, m, d] = isoDate.split("-").map(Number);
  return new Date(y, m - 1, d);
}

/** Calculate whole calendar days elapsed from isoDate to today. */
export function daysBetweenToday(isoDate: string): number {
  const start = parseLocalDate(isoDate);
  const today = parseLocalDate(getTodayIsoDate());
  const msPerDay = 1000 * 60 * 60 * 24;
  return Math.max(0, Math.round((today.getTime() - start.getTime()) / msPerDay));
}

export function formatDisplayDate(isoDate: string, lang: "en" | "ml"): string {
  const date = parseLocalDate(isoDate);
  return date.toLocaleDateString(lang === "ml" ? "ml-IN" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/** Load sorted (descending) unique confession dates from localStorage. */
export function loadConfessionDates(): string[] {
  const raw = localStorage.getItem(STORAGE_KEY_DATES);
  if (!raw) return [];
  const items = raw
    .split(",")
    .map((s) => s.trim())
    .filter((s) => /^\d{4}-\d{2}-\d{2}$/.test(s));
  return Array.from(new Set(items)).sort((a, b) => b.localeCompare(a));
}

export function saveConfessionDates(dates: string[]): string[] {
  const sorted = Array.from(new Set(dates)).sort((a, b) => b.localeCompare(a));
  localStorage.setItem(STORAGE_KEY_DATES, sorted.join(","));
  return sorted;
}

/** Compute SpiritualState from days elapsed, matching SpiritualState.fromDays(days). */
export function getSpiritualState(daysElapsed: number | null): SpiritualState {
  if (daysElapsed === null) return "GODS_CHILD";
  if (daysElapsed <= 14) return "GODS_CHILD";
  if (daysElapsed <= 30) return "DRIFTING";
  return "DEVILS_CHILD";
}
