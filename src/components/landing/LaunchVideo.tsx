"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Sparkles, Volume2, VolumeX } from "lucide-react";

const STORYBOARD_SCENES = [
  {
    id: "ask",
    time: "00:00",
    label: "Ask a research question",
    detail: "Choose Basic (15–25 sources), Standard (30–40), or Deep (45+).",
    metric: "DEPTH: DEEP",
    progress: 24,
  },
  {
    id: "read",
    time: "00:12",
    label: "Reading across sources",
    detail: "Cross-checks primary papers, advisories, and technical docs in parallel.",
    metric: "49 SOURCES",
    progress: 58,
  },
  {
    id: "verify",
    time: "00:28",
    label: "Extracting & verifying claims",
    detail: "Links every single claim to an inline citation excerpt and confidence score.",
    metric: "14 CLAIMS VERIFIED",
    progress: 82,
  },
  {
    id: "export",
    time: "00:41",
    label: "Knowledge graph & PDF trail",
    detail: "Explore connected ideas visually and export a crisp light-paper PDF.",
    metric: "READY TO EXPORT",
    progress: 100,
  },
];

export function LaunchVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [hasVideoFile, setHasVideoFile] = useState(false);
  const [muted, setMuted] = useState(true);
  const [sceneIdx, setSceneIdx] = useState(0);

  useEffect(() => {
    fetch("/launch-video.mp4", { method: "HEAD" })
      .then((res) => {
        if (res.ok) setHasVideoFile(true);
      })
      .catch(() => {
        setHasVideoFile(false);
      });
  }, []);

  useEffect(() => {
    if (!playing || hasVideoFile) return;
    const id = window.setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % STORYBOARD_SCENES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [playing, hasVideoFile]);

  const togglePlay = () => {
    if (hasVideoFile && videoRef.current) {
      if (playing) {
        videoRef.current.pause();
        setPlaying(false);
      } else {
        videoRef.current.play().catch(() => {});
        setPlaying(true);
      }
      return;
    }
    setPlaying((p) => !p);
  };

  const scene = STORYBOARD_SCENES[sceneIdx];

  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-[var(--glow)] opacity-80 blur-3xl"
      />
      <div className="overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--card)] shadow-2xl shadow-black/15">
        <div className="flex items-center justify-between border-b border-[var(--border-hairline)] bg-[var(--card-2)] px-4 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F43F5E]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#10B981]/80" />
          </div>
          <span className="font-mono text-[11px] text-[var(--muted)]">
            scar-ai · launch-demo.mp4
          </span>
          <span className="rounded-full bg-[var(--semantic-verified-soft)] px-2 py-0.5 font-mono text-[10px] font-bold text-[var(--status-verified-fg)]">
            00:45
          </span>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#111315] text-[#F7F6F2]">
          {hasVideoFile ? (
            <video
              ref={videoRef}
              src="/launch-video.mp4"
              muted={muted}
              loop
              playsInline
              onClick={togglePlay}
              className="h-full w-full cursor-pointer object-cover"
            />
          ) : (
            <div className="relative flex h-full flex-col justify-between p-5 sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(212,242,90,0.4) 1px, transparent 1px), linear-gradient(to bottom, rgba(212,242,90,0.4) 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />

              <div className="relative flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#D4F25A]">
                  <Sparkles className="h-3 w-3" />
                  Launch Film · Preview
                </span>
                <span className="font-mono text-[11px] tabular-nums text-[#A1A1AA]">
                  {scene.metric}
                </span>
              </div>

              <div className="relative my-auto max-w-md space-y-2">
                <p className="font-mono text-xs tabular-nums text-[#6EE7B7]">
                  {scene.time} — Scene 0{sceneIdx + 1} / 04
                </p>
                <h3 className="font-display text-xl font-extrabold tracking-[-0.03em] sm:text-2xl">
                  {scene.label}
                </h3>
                <p className="text-xs leading-relaxed text-[#D4D4D8] sm:text-sm">
                  {scene.detail}
                </p>

                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#0D9488] to-[#D4F25A] transition-all duration-700"
                    style={{ width: `${scene.progress}%` }}
                  />
                </div>
              </div>

              {!playing && (
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label="Play launch demo preview"
                  className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/15"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#D4F25A] text-[#111315] shadow-xl shadow-black/40 transition-transform hover:scale-105">
                    <Play className="ml-0.5 h-7 w-7 fill-current" />
                  </span>
                </button>
              )}

              <div className="relative z-10 flex items-center gap-2">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? "Pause preview" : "Play preview"}
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                >
                  {playing ? (
                    <Pause className="h-3.5 w-3.5" />
                  ) : (
                    <Play className="ml-0.5 h-3.5 w-3.5" />
                  )}
                </button>

                <div className="grid flex-1 grid-cols-4 gap-1.5">
                  {STORYBOARD_SCENES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setSceneIdx(idx);
                        setPlaying(true);
                      }}
                      aria-label={`Jump to ${s.label}`}
                      className="h-1.5 overflow-hidden rounded-full bg-white/20"
                    >
                      <span
                        className={`block h-full rounded-full transition-all duration-300 ${
                          idx <= sceneIdx ? "w-full bg-[#D4F25A]" : "w-0"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSceneIdx(0);
                    setPlaying(true);
                  }}
                  aria-label="Replay preview"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {hasVideoFile && (
            <div className="absolute bottom-3 right-3 flex items-center gap-2">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? "Pause video" : "Play video"}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur"
              >
                {playing ? <Pause className="h-4 w-4" /> : <Play className="ml-0.5 h-4 w-4" />}
              </button>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute video" : "Mute video"}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
