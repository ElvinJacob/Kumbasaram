/**
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  collection,
  doc,
  increment,
  onSnapshot,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { getDb, isFirebaseConfigured } from "./firebase";
import { ChurchStatus, FriendProfile } from "./types";
import { getTodayIsoDate } from "./repository";

const KEY_USER_ID = "squad_user_id";
const KEY_USER_NAME = "squad_user_name";
const KEY_USER_AVATAR = "squad_user_avatar";
const KEY_ROOM_CODE = "squad_room_code";
const KEY_CHURCH_STATUS = "squad_church_status";
const KEY_DEMO_MEMBERS = "squad_demo_members";

export const AVATAR_OPTIONS = ["😇", "🙏", "⛪", "🕊️", "🔥", "😎", "✝️", "📿"];

function daysAgoIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export function getOrCreateUserId(): string {
  let id = localStorage.getItem(KEY_USER_ID);
  if (!id) {
    id = "user_" + Math.random().toString(36).slice(2, 10);
    localStorage.setItem(KEY_USER_ID, id);
  }
  return id;
}

export function getSavedUserName(): string {
  return localStorage.getItem(KEY_USER_NAME) || "Elvin";
}

export function saveUserName(name: string): void {
  localStorage.setItem(KEY_USER_NAME, name.trim() || "Friend");
}

export function getSavedAvatar(): string {
  return localStorage.getItem(KEY_USER_AVATAR) || "😇";
}

export function saveAvatar(emoji: string): void {
  localStorage.setItem(KEY_USER_AVATAR, emoji);
}

export function getSavedRoomCode(): string {
  return localStorage.getItem(KEY_ROOM_CODE) || "PARISH-5";
}

export function saveRoomCode(code: string): string {
  const normalized = (code.trim().toUpperCase() || "PARISH-5").replace(/[^A-Z0-9_-]/g, "");
  localStorage.setItem(KEY_ROOM_CODE, normalized || "PARISH-5");
  return normalized || "PARISH-5";
}

export function getSavedChurchStatus(): ChurchStatus {
  const raw = localStorage.getItem(KEY_CHURCH_STATUS);
  if (raw === "HEADING_TO_CHURCH" || raw === "IN_CONFESSIONAL") return raw;
  return "IDLE";
}

export function saveChurchStatus(status: ChurchStatus): void {
  localStorage.setItem(KEY_CHURCH_STATUS, status);
}

function getDemoMembers(myProfile: FriendProfile): FriendProfile[] {
  const raw = localStorage.getItem(KEY_DEMO_MEMBERS);
  let list: FriendProfile[] = [];
  if (raw) {
    try {
      list = JSON.parse(raw) as FriendProfile[];
    } catch {
      list = [];
    }
  }

  if (list.length === 0) {
    list = [
      myProfile,
      {
        id: "friend_1",
        name: "Arjun",
        avatarEmoji: "⛪",
        lastConfessionDate: daysAgoIso(3),
        churchStatus: "IDLE",
        prayersReceived: 2,
        holyWaterCount: 0,
        updatedAt: Date.now(),
      },
      {
        id: "friend_2",
        name: "Joel",
        avatarEmoji: "🙏",
        lastConfessionDate: daysAgoIso(19),
        churchStatus: "HEADING_TO_CHURCH",
        prayersReceived: 4,
        holyWaterCount: 2,
        updatedAt: Date.now(),
      },
      {
        id: "friend_3",
        name: "Mathew",
        avatarEmoji: "🔥",
        lastConfessionDate: daysAgoIso(38),
        churchStatus: "IDLE",
        prayersReceived: 7,
        holyWaterCount: 9,
        lastNudge: "💧 Sprinkled Holy Water",
        updatedAt: Date.now(),
      },
      {
        id: "friend_4",
        name: "Kevin",
        avatarEmoji: "🕊️",
        lastConfessionDate: getTodayIsoDate(),
        churchStatus: "IN_CONFESSIONAL",
        prayersReceived: 5,
        holyWaterCount: 0,
        updatedAt: Date.now(),
      },
    ];
  } else {
    const idx = list.findIndex((m) => m.id === myProfile.id);
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...myProfile };
    } else {
      list.unshift(myProfile);
    }
  }

  localStorage.setItem(KEY_DEMO_MEMBERS, JSON.stringify(list));
  return list;
}

export function subscribeToSquad(
  roomCode: string,
  myProfile: FriendProfile,
  onUpdate: (members: FriendProfile[]) => void
): () => void {
  const db = getDb();
  if (!isFirebaseConfigured || !db) {
    onUpdate(getDemoMembers(myProfile));
    return () => {};
  }

  const membersRef = collection(db, "rooms", roomCode, "members");
  const unsub = onSnapshot(membersRef, (snapshot) => {
    const members: FriendProfile[] = snapshot.docs.map((d) => d.data() as FriendProfile);
    onUpdate(members);
  });

  return unsub;
}

export async function syncMyProfile(roomCode: string, profile: FriendProfile): Promise<void> {
  const db = getDb();
  if (!isFirebaseConfigured || !db) {
    getDemoMembers(profile);
    return;
  }

  const ref = doc(db, "rooms", roomCode, "members", profile.id);
  await setDoc(ref, profile, { merge: true });
}

export async function sendFriendNudge(
  roomCode: string,
  targetId: string,
  type: "pray" | "holy_water",
  senderName: string,
  onDemoUpdate?: (members: FriendProfile[]) => void,
  myProfile?: FriendProfile
): Promise<void> {
  const nudgeText =
    type === "pray"
      ? `🙏 ${senderName} prayed for you`
      : `💧 ${senderName} sprinkled Holy Water`;

  const db = getDb();
  if (!isFirebaseConfigured || !db) {
    if (!myProfile) return;
    const list = getDemoMembers(myProfile).map((m) => {
      if (m.id !== targetId) return m;
      return {
        ...m,
        prayersReceived: m.prayersReceived + (type === "pray" ? 1 : 0),
        holyWaterCount: m.holyWaterCount + (type === "holy_water" ? 1 : 0),
        lastNudge: nudgeText,
        updatedAt: Date.now(),
      };
    });
    localStorage.setItem(KEY_DEMO_MEMBERS, JSON.stringify(list));
    onDemoUpdate?.(list);
    return;
  }

  const ref = doc(db, "rooms", roomCode, "members", targetId);
  await updateDoc(ref, {
    prayersReceived: increment(type === "pray" ? 1 : 0),
    holyWaterCount: increment(type === "holy_water" ? 1 : 0),
    lastNudge: nudgeText,
    updatedAt: Date.now(),
  });
}
