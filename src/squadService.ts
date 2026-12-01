/**
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  addDoc,
  arrayUnion,
  collection,
  doc,
  increment,
  limit,
  onSnapshot,
  orderBy,
  query,
  setDoc,
  updateDoc,
} from "firebase/firestore";
import { getDb, isFirebaseConfigured } from "./firebase";
import { ChatMessage, ChurchStatus, FriendProfile, ParishRoom } from "./types";
import { getTodayIsoDate } from "./repository";

const KEY_USER_ID = "squad_user_id";
const KEY_USER_NAME = "squad_user_name";
const KEY_USER_AVATAR = "squad_user_avatar";
const KEY_USER_PHOTO = "squad_user_photo";
const KEY_USER_BIO = "squad_user_bio";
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

export function getSavedPhoto(): string {
  return localStorage.getItem(KEY_USER_PHOTO) || "";
}

export function savePhoto(dataUrl: string): void {
  if (dataUrl) {
    localStorage.setItem(KEY_USER_PHOTO, dataUrl);
  } else {
    localStorage.removeItem(KEY_USER_PHOTO);
  }
}

export function getSavedBio(): string {
  return localStorage.getItem(KEY_USER_BIO) || "";
}

export function saveBio(bio: string): void {
  localStorage.setItem(KEY_USER_BIO, bio.trim());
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

  // Filter out legacy demo placeholders and keep only real local entries
  const legacyIds = new Set(["friend_1", "friend_2", "friend_3", "friend_4"]);
  list = list.filter((m) => !legacyIds.has(m.id));

  const idx = list.findIndex((m) => m.id === myProfile.id);
  if (idx >= 0) {
    list[idx] = { ...list[idx], ...myProfile };
  } else {
    list.unshift(myProfile);
  }

  localStorage.setItem(KEY_DEMO_MEMBERS, JSON.stringify(list));
  return list;
}

export function subscribeToSquad(
  roomCode: string,
  myProfile: FriendProfile,
  onUpdate: (members: FriendProfile[]) => void,
  onError?: (message: string) => void
): () => void {
  const db = getDb();
  if (!isFirebaseConfigured || !db) {
    onUpdate(getDemoMembers(myProfile));
    return () => {};
  }

  const membersRef = collection(db, "rooms", roomCode, "members");
  const unsub = onSnapshot(
    membersRef,
    (snapshot) => {
      onError?.("");
      const members: FriendProfile[] = snapshot.docs.map((d) => d.data() as FriendProfile);
      onUpdate(members);
    },
    (err) => {
      onError?.(err.message || "Failed to load squad from Firestore");
    }
  );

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

// --- Parish Chatrooms, Messaging & Confession Invites ---

const KEY_DEMO_ROOMS = "squad_demo_parish_rooms";
const KEY_DEMO_MSGS_PREFIX = "squad_demo_msgs_";

function loadDemoRooms(): ParishRoom[] {
  try {
    const raw = localStorage.getItem(KEY_DEMO_ROOMS);
    if (raw) return JSON.parse(raw) as ParishRoom[];
  } catch {
    // ignore
  }
  const initial: ParishRoom[] = [
    { id: "PARISH-5", parishName: "St. Mary's Parish", updatedAt: Date.now() },
  ];
  localStorage.setItem(KEY_DEMO_ROOMS, JSON.stringify(initial));
  return initial;
}

function loadDemoMessages(roomCode: string): ChatMessage[] {
  try {
    const raw = localStorage.getItem(KEY_DEMO_MSGS_PREFIX + roomCode);
    if (raw) return JSON.parse(raw) as ChatMessage[];
  } catch {
    // ignore
  }
  return [];
}

export function formatRoomCode(input: string): string {
  const cleaned = input.trim().toUpperCase().replace(/[^A-Z0-9_-]+/g, "-").replace(/^-+|-+$/g, "");
  return cleaned || "PARISH-5";
}

export async function ensureParishRoom(roomCode: string, parishName?: string): Promise<void> {
  const db = getDb();
  const room: ParishRoom = {
    id: roomCode,
    parishName: parishName?.trim() || roomCode,
    updatedAt: Date.now(),
  };

  if (!isFirebaseConfigured || !db) {
    const rooms = loadDemoRooms();
    const idx = rooms.findIndex((r) => r.id === roomCode);
    if (idx >= 0) {
      rooms[idx] = { ...rooms[idx], ...room, parishName: parishName?.trim() || rooms[idx].parishName };
    } else {
      rooms.unshift(room);
    }
    localStorage.setItem(KEY_DEMO_ROOMS, JSON.stringify(rooms));
    return;
  }

  const ref = doc(db, "rooms", roomCode);
  await setDoc(ref, room, { merge: true });
}

export function subscribeToParishRooms(
  onUpdate: (rooms: ParishRoom[]) => void,
  onError?: (message: string) => void
): () => void {
  const db = getDb();
  if (!isFirebaseConfigured || !db) {
    onUpdate(loadDemoRooms());
    return () => {};
  }

  const q = query(collection(db, "rooms"), orderBy("updatedAt", "desc"), limit(30));
  return onSnapshot(
    q,
    (snap) => {
      onUpdate(snap.docs.map((d) => d.data() as ParishRoom));
    },
    (err) => {
      onError?.(err.message || "Failed to load parish rooms");
    }
  );
}

export function subscribeToMessages(
  roomCode: string,
  onUpdate: (messages: ChatMessage[]) => void,
  onError?: (message: string) => void
): () => void {
  const db = getDb();
  if (!isFirebaseConfigured || !db) {
    onUpdate(loadDemoMessages(roomCode));
    return () => {};
  }

  const q = query(
    collection(db, "rooms", roomCode, "messages"),
    orderBy("createdAt", "asc"),
    limit(100)
  );
  return onSnapshot(
    q,
    (snap) => {
      onError?.("");
      onUpdate(
        snap.docs.map((d) => ({
          ...(d.data() as Omit<ChatMessage, "id">),
          id: d.id,
        }))
      );
    },
    (err) => {
      onError?.(err.message || "Failed to load messages");
    }
  );
}

export async function sendChatMessage(
  roomCode: string,
  payload: Omit<ChatMessage, "id" | "createdAt">,
  onDemoUpdate?: (messages: ChatMessage[]) => void
): Promise<void> {
  const db = getDb();
  const createdAt = Date.now();

  if (!isFirebaseConfigured || !db) {
    const msgs = loadDemoMessages(roomCode);
    const next: ChatMessage[] = [
      ...msgs,
      { ...payload, id: "msg_" + createdAt, createdAt },
    ];
    localStorage.setItem(KEY_DEMO_MSGS_PREFIX + roomCode, JSON.stringify(next));
    onDemoUpdate?.(next);
    return;
  }

  await ensureParishRoom(roomCode);
  await addDoc(collection(db, "rooms", roomCode, "messages"), {
    ...payload,
    createdAt,
  });
}

export async function rsvpConfessionInvite(
  roomCode: string,
  messageId: string,
  userName: string,
  onDemoUpdate?: (messages: ChatMessage[]) => void
): Promise<void> {
  const db = getDb();
  if (!isFirebaseConfigured || !db) {
    const msgs = loadDemoMessages(roomCode).map((m) => {
      if (m.id !== messageId) return m;
      const joined = m.joinedBy || [];
      if (joined.includes(userName)) return m;
      return { ...m, joinedBy: [...joined, userName] };
    });
    localStorage.setItem(KEY_DEMO_MSGS_PREFIX + roomCode, JSON.stringify(msgs));
    onDemoUpdate?.(msgs);
    return;
  }

  const ref = doc(db, "rooms", roomCode, "messages", messageId);
  await updateDoc(ref, {
    joinedBy: arrayUnion(userName),
  });
}
