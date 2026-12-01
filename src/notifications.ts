/**
 * SPDX-License-Identifier: Apache-2.0
 */

import { Capacitor } from "@capacitor/core";
import { LocalNotifications } from "@capacitor/local-notifications";
import { parseLocalDate } from "./repository";

const REMINDER_DRIFT_ID = 1014;
const REMINDER_DEVIL_ID = 1031;

let permissionRequested = false;

export async function initLocalNotifications(): Promise<void> {
  if (!Capacitor.isNativePlatform() || permissionRequested) return;
  permissionRequested = true;
  try {
    const status = await LocalNotifications.checkPermissions();
    if (status.display !== "granted") {
      await LocalNotifications.requestPermissions();
    }
  } catch {
    // Ignore on unsupported platforms
  }
}

export async function sendInstantNotification(title: string, body: string): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    const status = await LocalNotifications.checkPermissions();
    if (status.display !== "granted") return;

    await LocalNotifications.schedule({
      notifications: [
        {
          id: Math.floor(Date.now() % 2000000000),
          title,
          body,
          schedule: { at: new Date(Date.now() + 300) },
        },
      ],
    });
  } catch {
    // Ignore notification errors
  }
}

export async function scheduleConfessionReminders(lastConfessionDate: string | null): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  try {
    await LocalNotifications.cancel({
      notifications: [{ id: REMINDER_DRIFT_ID }, { id: REMINDER_DEVIL_ID }],
    });

    if (!lastConfessionDate) return;
    const status = await LocalNotifications.checkPermissions();
    if (status.display !== "granted") return;

    const base = parseLocalDate(lastConfessionDate);
    const now = Date.now();
    const toSchedule = [];

    // Day 14 reminder at 9:00 AM
    const driftDate = new Date(base);
    driftDate.setDate(driftDate.getDate() + 14);
    driftDate.setHours(9, 0, 0, 0);
    if (driftDate.getTime() > now) {
      toSchedule.push({
        id: REMINDER_DRIFT_ID,
        title: "About to Drift! 👀",
        body: "It's been 14 days since your last confession. Check your conscience today!",
        schedule: { at: driftDate },
      });
    }

    // Day 31 reminder at 9:00 AM
    const devilDate = new Date(base);
    devilDate.setDate(devilDate.getDate() + 31);
    devilDate.setHours(9, 0, 0, 0);
    if (devilDate.getTime() > now) {
      toSchedule.push({
        id: REMINDER_DEVIL_ID,
        title: "Devil's Child Alert! 🔥",
        body: "Over a month since your last confession! Grab some holy water and head to church!",
        schedule: { at: devilDate },
      });
    }

    if (toSchedule.length > 0) {
      await LocalNotifications.schedule({ notifications: toSchedule });
    }
  } catch {
    // Ignore scheduling errors
  }
}
