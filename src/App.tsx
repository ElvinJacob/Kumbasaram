/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from "react";
import TopBar from "./components/TopBar";
import BottomNav from "./components/BottomNav";
import HomeScreen from "./components/HomeScreen";
import ConfessionGuidance from "./components/ConfessionGuidance";
import ConfessionHistory from "./components/ConfessionHistory";
import SquadScreen from "./components/SquadScreen";
import { AppLanguage, ChurchStatus, FriendProfile, Tab } from "./types";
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

  const [confessions, setConfessions] = useState<string[]>(() => loadConfessionDates());

  const myId = useMemo(() => getOrCreateUserId(), []);
  const [myName, setMyName] = useState<string>(() => getSavedUserName());
  const [myAvatar, setMyAvatar] = useState<string>(() => getSavedAvatar());
  const [roomCode, setRoomCode] = useState<string>(() => getSavedRoomCode());
  const [churchStatus, setChurchStatus] = useState<ChurchStatus>(() => getSavedChurchStatus());
  const [squadMembers, setSquadMembers] = useState<FriendProfile[]>([]);

  useEffect(() => {
    localStorage.setItem("confession_language", language);
  }, [language]);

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

  // Subscribe to Squad room updates
  useEffect(() => {
    const unsub = subscribeToSquad(roomCode, myProfile, setSquadMembers);
    return () => unsub();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomCode]);

  // Sync my profile whenever name, avatar, confession date, or church status changes
  useEffect(() => {
    void syncMyProfile(roomCode, {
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
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomCode, myId, myName, myAvatar, lastConfessionDate, churchStatus]);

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

  return (
    <div data-state={spiritualState} className="app-shell min-h-screen pb-24 w-full">
      <TopBar language={language} onToggleLanguage={handleToggleLanguage} />

      <main className="pt-20 px-4 max-w-xl mx-auto w-full">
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
            onUpdateProfile={handleUpdateProfile}
            onUpdateChurchStatus={handleUpdateChurchStatus}
            onSendNudge={handleSendNudge}
          />
        )}
      </main>

      <BottomNav currentTab={currentTab} language={language} onTabChange={setCurrentTab} />
    </div>
  );
}
