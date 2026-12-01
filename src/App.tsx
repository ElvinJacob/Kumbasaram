/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import TopBar from "./components/TopBar";
import BottomNav from "./components/BottomNav";
import HomeScreen from "./components/HomeScreen";
import ConfessionGuidance from "./components/ConfessionGuidance";
import ConfessionHistory from "./components/ConfessionHistory";
import SquadScreen from "./components/SquadScreen";
import ParishChatScreen from "./components/ParishChatScreen";
import AuthScreen from "./components/AuthScreen";
import UpdateBanner from "./components/UpdateBanner";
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
  getSavedChurchStatus,
  getSavedRoomCode,
  getSavedUserName,
  saveAvatar,
  saveChurchStatus,
  saveRoomCode,
  saveUserName,
  sendFriendNudge,
  subscribeToSquad,
  syncMyProfile,
} from "./squadService";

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
  const [roomCode, setRoomCode] = useState<string>(() => getSavedRoomCode());
  const [churchStatus, setChurchStatus] = useState<ChurchStatus>(() => getSavedChurchStatus());
  const [squadMembers, setSquadMembers] = useState<FriendProfile[]>([]);
  const [syncError, setSyncError] = useState<string>("");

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
      lastConfessionDate,
      churchStatus,
      prayersReceived:
        squadMembers.find((m) => m.id === myId)?.prayersReceived ?? 0,
      holyWaterCount:
        squadMembers.find((m) => m.id === myId)?.holyWaterCount ?? 0,
      updatedAt: Date.now(),
    }),
    [myId, myName, myAvatar, lastConfessionDate, churchStatus, squadMembers]
  );

  const isAuthenticated = isFirebaseConfigured ? Boolean(authUser) : demoSignedIn;

  // Subscribe to Squad room updates once signed in
  useEffect(() => {
    if (!isAuthenticated) return;
    const unsub = subscribeToSquad(roomCode, myProfile, setSquadMembers, setSyncError);
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomCode, isAuthenticated, myId]);

  // Sync my profile whenever name, avatar, confession date, or church status changes
  useEffect(() => {
    if (!isAuthenticated) return;
    syncMyProfile(roomCode, {
      id: myId,
      name: myName,
      avatarEmoji: myAvatar,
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
  }, [isAuthenticated, roomCode, myId, myName, myAvatar, lastConfessionDate, churchStatus]);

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
        <div className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: "var(--accent)" }} />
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
    <div data-state={spiritualState} className="app-shell min-h-screen pb-24 w-full">
      <TopBar
        language={language}
        onToggleLanguage={handleToggleLanguage}
        showSignOut={true}
        onSignOut={() => void handleSignOut()}
      />

      <main className="pt-20 px-4 max-w-xl mx-auto w-full">
        <UpdateBanner language={language} />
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
      </main>

      <BottomNav currentTab={currentTab} language={language} onTabChange={setCurrentTab} />
    </div>
  );
}
