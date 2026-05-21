"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import type { Product } from "@/data/products";

type Props = {
  product: Product;
};

export function AudioPreview({ product }: Props) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(30); // default preview length
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const animationRef = useRef<number>(0);

  const updateProgress = useCallback(() => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration || 30;
      setProgress((current / total) * 100);
      setCurrentTime(current);
      setDuration(total);
      animationRef.current = requestAnimationFrame(updateProgress);
    }
  }, []);

  useEffect(() => {
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const togglePlay = () => {
    if (!product.previewUrl) return;
    if (!audioRef.current) {
      audioRef.current = new Audio(product.previewUrl);
      audioRef.current.addEventListener("ended", () => {
        setIsPlaying(false);
        setProgress(0);
        setCurrentTime(0);
        if (animationRef.current) cancelAnimationFrame(animationRef.current);
      });
      audioRef.current.addEventListener("loadedmetadata", () => {
        if (audioRef.current) setDuration(audioRef.current.duration);
      });
    }

    if (isPlaying) {
      audioRef.current.pause();
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    } else {
      audioRef.current.play();
      animationRef.current = requestAnimationFrame(updateProgress);
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percent = x / rect.width;
    audioRef.current.currentTime = percent * (audioRef.current.duration || 30);
    setProgress(percent * 100);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  // Generate waveform bars for visual
  const barCount = 48;
  const bars = Array.from({ length: barCount }, (_, i) => {
    const seed = (product.slug.charCodeAt(i % product.slug.length) + i * 7) % 100;
    return 15 + (seed / 100) * 85;
  });

  const hasPreview = !!product.previewUrl;

  return (
    <div className="space-y-3 rounded-xl border border-white/10 bg-black p-4 sm:p-5">
      {/* Label */}
      <div className="flex items-center justify-between">
        <span className="text-[10px] uppercase tracking-[0.3em] text-zinc-500">
          {hasPreview ? "Preview • 30s sample" : "Preview unavailable"}
        </span>
        {product.frequency && (
          <span className="text-[10px] uppercase tracking-[0.2em] text-lab-cyan">
            {product.frequency}
          </span>
        )}
      </div>

      {/* Waveform visualization */}
      <div className="relative">
        <div
          className={`flex h-16 items-end gap-[2px] ${hasPreview ? "cursor-pointer" : "opacity-50"}`}
          onClick={hasPreview ? handleSeek : undefined}
          role={hasPreview ? "slider" : undefined}
          aria-label={hasPreview ? "Audio preview seek bar" : undefined}
          aria-valuenow={hasPreview ? Math.round(progress) : undefined}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          {bars.map((height, i) => {
            const barProgress = (i / barCount) * 100;
            const isActive = barProgress <= progress;
            return (
              <div
                key={i}
                className="flex-1 rounded-t-sm transition-colors duration-150"
                style={{
                  height: `${height}%`,
                  backgroundColor: isActive
                    ? i % 3 === 0
                      ? "#FF00E1"
                      : "#00F2FF"
                    : "rgba(255, 255, 255, 0.12)",
                  boxShadow: isActive
                    ? i % 3 === 0
                      ? "0 0 6px rgba(255, 0, 225, 0.6)"
                      : "0 0 6px rgba(0, 242, 255, 0.6)"
                    : "none",
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-4">
        <button
          onClick={togglePlay}
          disabled={!hasPreview}
          className={`flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-200 ${
            hasPreview
              ? "border-lab-cyan/50 bg-lab-cyan/10 text-lab-cyan hover:bg-lab-cyan/20 hover:shadow-[0_0_16px_rgba(0,242,255,0.3)]"
              : "border-white/10 text-zinc-600 cursor-not-allowed"
          }`}
          aria-label={isPlaying ? "Pause preview" : "Play preview"}
        >
          {isPlaying ? <PauseIcon /> : <PlayIcon />}
        </button>

        {/* Time display */}
        <div className="flex items-baseline gap-1 font-mono text-xs text-zinc-400">
          <span className="text-zinc-200">{formatTime(currentTime)}</span>
          <span>/</span>
          <span>{formatTime(duration)}</span>
        </div>

        {/* Progress bar (thin) */}
        <div className="flex-1">
          <div className="h-1 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-lab-cyan to-lab-magenta transition-[width] duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {!hasPreview && (
        <p className="text-center text-[11px] text-zinc-600">
          Audio preview will be available soon. Purchase for full access.
        </p>
      )}
    </div>
  );
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 16 16" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M4 2.5v11l9-5.5L4 2.5z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 16 16" className="h-4 w-4" fill="currentColor" aria-hidden>
      <rect x="3" y="2" width="3.5" height="12" rx="1" />
      <rect x="9.5" y="2" width="3.5" height="12" rx="1" />
    </svg>
  );
}
