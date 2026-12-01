/**
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { Download, Sparkles, X } from "lucide-react";
import { AppLanguage } from "../types";

interface UpdateBannerProps {
  language: AppLanguage;
}

const RELEASE_API = "https://api.github.com/repos/ElvinJacob/Kumbasaram/releases/latest";
const APK_DOWNLOAD_URL =
  "https://github.com/ElvinJacob/Kumbasaram/releases/latest/download/ConfessionTracker.apk";

export default function UpdateBanner({ language }: UpdateBannerProps) {
  const [hasUpdate, setHasUpdate] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function checkRelease() {
      try {
        const res = await fetch(RELEASE_API, {
          headers: { Accept: "application/vnd.github+json" },
        });
        if (!res.ok) return;
        const data = (await res.json()) as {
          assets?: { name?: string; updated_at?: string }[];
          published_at?: string;
        };

        const apkAsset = data.assets?.find((a) => a.name === "ConfessionTracker.apk");
        const remoteTimeStr = apkAsset?.updated_at || data.published_at;
        if (!remoteTimeStr) return;

        const remoteMs = Date.parse(remoteTimeStr);
        const buildMs = typeof __BUILD_TIME__ === "number" ? __BUILD_TIME__ : 0;

        // 3-minute buffer prevents false positives right after CI builds this commit
        if (!cancelled && buildMs > 0 && remoteMs > buildMs + 3 * 60 * 1000) {
          setHasUpdate(true);
        }
      } catch {
        // Offline or rate-limited; ignore silently
      }
    }

    void checkRelease();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!hasUpdate || dismissed) return null;

  return (
    <div
      className="rounded-2xl border p-3.5 mb-4 flex items-center justify-between gap-3 shadow-sm"
      style={{
        backgroundColor: "var(--accent-soft)",
        color: "var(--accent-soft-fg)",
        borderColor: "var(--accent)",
      }}
    >
      <div className="flex items-center gap-2.5 min-w-0">
        <Sparkles className="w-4 h-4 shrink-0" />
        <div className="min-w-0">
          <p className="text-xs font-bold truncate">
            {language === "en" ? "New App Update Available!" : "പുതിയ അപ്ഡേറ്റ് ലഭ്യമാണ്!"}
          </p>
          <p className="text-[11px] opacity-85 truncate">
            {language === "en"
              ? "Tap to download the latest APK"
              : "പുതിയ APK ഡൗൺലോഡ് ചെയ്യുക"}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1.5 shrink-0">
        <a
          href={APK_DOWNLOAD_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="px-3 py-1.5 rounded-full text-xs font-bold inline-flex items-center gap-1"
          style={{
            backgroundColor: "var(--accent)",
            color: "var(--accent-fg)",
          }}
        >
          <Download className="w-3.5 h-3.5" />
          <span>{language === "en" ? "Update" : "അപ്ഡേറ്റ്"}</span>
        </a>
        <button
          onClick={() => setDismissed(true)}
          className="p-1 rounded-full cursor-pointer opacity-75 hover:opacity-100"
          aria-label="Dismiss update notification"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
