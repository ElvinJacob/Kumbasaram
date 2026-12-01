/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from "react";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { AnimatePresence, motion } from "motion/react";
import TopBar from "./components/TopBar";
import BottomNav from "./components/BottomNav";
import HomeScreen from "./components/HomeScreen";
import ConfessionGuidance from "./components/ConfessionGuidance";
import ConfessionHistory from "./components/ConfessionHistory";
import SquadScreen from "./components/SquadScreen";
import ParishChatScreen from "./components/ParishChatScreen";
import ProfileScreen from "./components/ProfileScreen";
import AuthScreen from "./components/AuthScreen";
import UpdateBanner from "./components/UpdateBanner";
import LiquidBackground from "./components/LiquidBackground";
import { AppLanguage, ChurchStatus, FriendProfile, Tab } from "./types";
import { getFirebaseAuth, isFirebaseConfigured } from "./firebase";
import {
  daysBetweenToday,
  getSpiritualState,
  loadConfessionDates,
  saveConfessionDates,
} from "./repository";
import {
  getOrCreateUserId,
  getSavedAvatar,
  getSavedBio,
  getSavedChurchStatus,
  getSavedPhoto,
  getSavedRoomCode,
  getSavedUserName,
  saveAvatar,
  saveBio,
  saveChurchStatus,
  savePhoto,
  saveRoomCode,
  saveUserName,
  sendFriendNudge,
  subscribeToMessages,
  subscribeToSquad,
  syncMyProfile,
} from "./squadService";
import {
  initLocalNotifications,
  scheduleConfessionReminders,
  sendInstantNotification,
} from "./notifications";

export default function App() {
  const [currentTab, setCurrentTab] = useState<Tab>("home");

  const [language, setLanguage] = useState<AppLanguage>(() => {
    const saved = localStorage.getItem("confession_language");
    return saved === "ml" ? "ml" : "en";
  });

  const [authUser, setAuthUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState<boolean>(() => !isFirebaseConfigured);
  const [demoSignedIn, setDemoSignedIn] = useState<boolean>(
    () => localStorage.getItem("squad_demo_signed_in") === "true"
  );

  const [confessions, setConfessions] = useState<string[]>(() => loadConfessionDates());

  const fallbackId = useMemo(() => getOrCreateUserId(), []);
  const myId = authUser?.uid || fallbackId;
  const [myName, setMyName] = useState<string>(() => getSavedUserName());
  const [myAvatar, setMyAvatar] = useState<string>(() => getSavedAvatar());
  const [myPhoto, setMyPhoto] = useState<string>(() => getSavedPhoto());
  const [myBio, setMyBio] = useState<string>(() => getSavedBio());
  const [roomCode, setRoomCode] = useState<string>(() => getSavedRoomCode());
  const [churchStatus, setChurchStatus] = useState<ChurchStatus>(() => getSavedChurchStatus());
  const [squadMembers, setSquadMembers] = useState<FriendProfile[]>([]);
  const [syncError, setSyncError] = useState<string>("");

  const initializedNudgeRef = useRef(false);
  const lastSeenNudgeRef = useRef<string>("");
  const initializedMsgRef = useRef(false);
  const lastSeenMsgIdRef = useRef<string>("");

  useEffect(() => {
    localStorage.setItem("confession_language", language);
  }, [language]);

  useEffect(() => {
    const auth = getFirebaseAuth();
    if (!isFirebaseConfigured || !auth) {
      setAuthReady(true);
      return;
    }
    const unsub = onAuthStateChanged(auth, (user) => {
      setAuthUser(user);
      if (user) {
        if (user.displayName) {
          saveUserName(user.displayName);
          setMyName(user.displayName);
        } else {
          setMyName(getSavedUserName());
        }
        setMyAvatar(getSavedAvatar());
        setMyPhoto(getSavedPhoto());
        setMyBio(getSavedBio());
        setRoomCode(getSavedRoomCode());
      }
      setAuthReady(true);
    });
    return () => unsub();
  }, []);

  const lastConfessionDate = confessions.length > 0 ? confessions[0] : null;
  const daysElapsed = lastConfessionDate ? daysBetweenToday(lastConfessionDate) : null;
  const spiritualState = getSpiritualState(daysElapsed);

  const myProfile: FriendProfile = useMemo(
    () => ({
      id: myId,
      name: myName,
      avatarEmoji: myAvatar,
      photoDataUrl: myPhoto || undefined,
      bio: myBio || undefined,
      lastConfessionDate,
      churchStatus,
      prayersReceived:
        squadMembers.find((m) => m.id === myId)?.prayersReceived ?? 0,
      holyWaterCount:
        squadMembers.find((m) => m.id === myId)?.holyWaterCount ?? 0,
      updatedAt: Date.now(),
    }),
    [myId, myName, myAvatar, myPhoto, myBio, lastConfessionDate, churchStatus, squadMembers]
  );

  const isAuthenticated = isFirebaseConfigured ? Boolean(authUser) : demoSignedIn;

  // Subscribe to Squad room updates once signed in
  useEffect(() => {
    if (!isAuthenticated) return;
    initializedNudgeRef.current = false;
    const unsub = subscribeToSquad(
      roomCode,
      myProfile,
      (members) => {
        setSquadMembers(members);
        const me = members.find((m) => m.id === myId);
        const nudgeKey = me?.lastNudge ? `${me.lastNudge}|${me.updatedAt}` : "";
        if (!initializedNudgeRef.current) {
          initializedNudgeRef.current = true;
          lastSeenNudgeRef.current = nudgeKey;
        } else if (nudgeKey && nudgeKey !== lastSeenNudgeRef.current) {
          lastSeenNudgeRef.current = nudgeKey;
          if (me?.lastNudge) {
            void sendInstantNotification("Confession Tracker", me.lastNudge);
          }
        }
      },
      setSyncError
    );
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomCode, isAuthenticated, myId]);

  // Request notification permissions & schedule Day 14 / Day 31 reminders
  useEffect(() => {
    if (!isAuthenticated) return;
    void initLocalNotifications().then(() => scheduleConfessionReminders(lastConfessionDate));
  }, [isAuthenticated, lastConfessionDate]);

  // Listen for new Parish Chat messages / Confession Invites to notify
  useEffect(() => {
    if (!isAuthenticated) return;
    initializedMsgRef.current = false;
    const unsub = subscribeToMessages(roomCode, (msgs) => {
      const latest = msgs[msgs.length - 1];
      if (!initializedMsgRef.current) {
        initializedMsgRef.current = true;
        lastSeenMsgIdRef.current = latest?.id || "";
        return;
      }
      if (latest && latest.id !== lastSeenMsgIdRef.current) {
        lastSeenMsgIdRef.current = latest.id;
        if (latest.senderId !== myId) {
          if (latest.type === "invite") {
            void sendInstantNotification(
              `⛪ Confession Invite from ${latest.senderName}`,
              `${latest.churchName || ""} — ${latest.confessionTime || ""}`
            );
          } else {
            void sendInstantNotification(
              `${latest.senderAvatar} ${latest.senderName}`,
              latest.text
            );
          }
        }
      }
    });
    return () => unsub();
  }, [roomCode, isAuthenticated, myId]);

  // Sync my profile whenever profile fields, confession date, or church status change
  useEffect(() => {
    if (!isAuthenticated) return;
    syncMyProfile(roomCode, {
      id: myId,
      name: myName,
      avatarEmoji: myAvatar,
      photoDataUrl: myPhoto || "",
      bio: myBio || "",
      lastConfessionDate,
      churchStatus,
      prayersReceived:
        squadMembers.find((m) => m.id === myId)?.prayersReceived ?? 0,
      holyWaterCount:
        squadMembers.find((m) => m.id === myId)?.holyWaterCount ?? 0,
      updatedAt: Date.now(),
    }).catch((err: unknown) => {
      setSyncError(err instanceof Error ? err.message : "Failed to sync profile");
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    isAuthenticated,
    roomCode,
    myId,
    myName,
    myAvatar,
    myPhoto,
    myBio,
    lastConfessionDate,
    churchStatus,
  ]);

  const handleToggleLanguage = () => {
    setLanguage((prev) => (prev === "en" ? "ml" : "en"));
  };

  const handleRecordConfession = (isoDate: string) => {
    setConfessions((prev) => saveConfessionDates([...prev, isoDate]));
    if (churchStatus !== "IDLE") {
      setChurchStatus("IDLE");
      saveChurchStatus("IDLE");
    }
  };

  const handleDeleteConfession = (isoDate: string) => {
    setConfessions((prev) => saveConfessionDates(prev.filter((d) => d !== isoDate)));
  };

  const handleUpdateProfile = (name: string, avatar: string, newRoom: string) => {
    saveUserName(name);
    saveAvatar(avatar);
    const normalizedRoom = saveRoomCode(newRoom);
    setMyName(name.trim() || "Friend");
    setMyAvatar(avatar);
    setRoomCode(normalizedRoom);
  };

  const handleSaveFullProfile = (data: {
    name: string;
    avatar: string;
    photoDataUrl: string;
    bio: string;
    roomCode: string;
  }) => {
    saveUserName(data.name);
    saveAvatar(data.avatar);
    savePhoto(data.photoDataUrl);
    saveBio(data.bio);
    const normalizedRoom = saveRoomCode(data.roomCode);
    setMyName(data.name);
    setMyAvatar(data.avatar);
    setMyPhoto(data.photoDataUrl);
    setMyBio(data.bio);
    setRoomCode(normalizedRoom);
  };

  const handleUpdateChurchStatus = (status: ChurchStatus) => {
    setChurchStatus(status);
    saveChurchStatus(status);
  };

  const handleSendNudge = (targetId: string, type: "pray" | "holy_water") => {
    void sendFriendNudge(roomCode, targetId, type, myName, setSquadMembers, myProfile);
  };

  const handleSignOut = async () => {
    const auth = getFirebaseAuth();
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    } else {
      localStorage.removeItem("squad_demo_signed_in");
      setDemoSignedIn(false);
    }
  };

  if (!authReady) {
    return (
      <div data-state="GODS_CHILD" className="app-shell min-h-screen flex items-center justify-center">
        <LiquidBackground state="GODS_CHILD" />
        <div
          className="relative z-10 w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
          style={{ borderColor: "var(--accent)" }}
        />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <AuthScreen
        language={language}
        onToggleLanguage={handleToggleLanguage}
        onDemoContinue={(name, avatar, code) => {
          setMyName(name);
          setMyAvatar(avatar);
          setRoomCode(code);
          localStorage.setItem("squad_demo_signed_in", "true");
          setDemoSignedIn(true);
        }}
      />
    );
  }

  return (
    <div data-state={spiritualState} className="app-shell min-h-screen pb-28 w-full">
      <LiquidBackground state={spiritualState} />

      <TopBar
        language={language}
        onToggleLanguage={handleToggleLanguage}
        myAvatar={myAvatar}
        myPhoto={myPhoto}
        isProfileActive={currentTab === "profile"}
        onOpenProfile={() => setCurrentTab((prev) => (prev === "profile" ? "home" : "profile"))}
      />

      <main className="relative z-10 pt-22 px-4 max-w-xl mx-auto w-full">
        <UpdateBanner language={language} />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 10, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.99 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
          >
            {currentTab === "home" && (
              <HomeScreen
                spiritualState={spiritualState}
                daysElapsed={daysElapsed}
                lastConfessionDate={lastConfessionDate}
                language={language}
                onRecordConfession={handleRecordConfession}
              />
            )}

            {currentTab === "guidance" && <ConfessionGuidance language={language} />}

            {currentTab === "history" && (
              <ConfessionHistory
                confessions={confessions}
                language={language}
                onDelete={handleDeleteConfession}
              />
            )}

            {currentTab === "squad" && (
              <SquadScreen
                language={language}
                members={squadMembers}
                myId={myId}
                myName={myName}
                myAvatar={myAvatar}
                myPhoto={myPhoto}
                roomCode={roomCode}
                churchStatus={churchStatus}
                syncError={syncError}
                onUpdateProfile={handleUpdateProfile}
                onUpdateChurchStatus={handleUpdateChurchStatus}
                onSendNudge={handleSendNudge}
              />
            )}

            {currentTab === "chat" && (
              <ParishChatScreen
                language={language}
                myId={myId}
                myName={myName}
                myAvatar={myAvatar}
                roomCode={roomCode}
                onChangeRoom={(newCode) => {
                  const normalized = saveRoomCode(newCode);
                  setRoomCode(normalized);
                }}
              />
            )}

            {currentTab === "profile" && (
              <ProfileScreen
                language={language}
                myName={myName}
                myAvatar={myAvatar}
                myPhoto={myPhoto}
                myBio={myBio}
                roomCode={roomCode}
                email={authUser?.email}
                onSave={handleSaveFullProfile}
                onSignOut={() => void handleSignOut()}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNav currentTab={currentTab} language={language} onTabChange={setCurrentTab} />
    </div>
  );
}
