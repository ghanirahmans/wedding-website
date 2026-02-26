"use client";

import { useMusic } from "./MusicProvider";
import { HiMusicalNote } from "react-icons/hi2";
import { HiOutlinePause } from "react-icons/hi2";

export function MusicController() {
  const { isPlaying, togglePlay } = useMusic();

  return (
    <button
      onClick={togglePlay}
      className={`fixed bottom-6 right-6 z-40 p-4 rounded-full shadow-lg transition-all duration-300 backdrop-blur-md ${
        isPlaying ? "bg-primary-800/80 text-primary-50 hover:bg-primary-900" : "bg-primary-100/80 text-primary-800 hover:bg-primary-200"
      }`}
      aria-label="Toggle Music"
    >
      {isPlaying ? (
        <HiOutlinePause className="text-xl animate-pulse" />
      ) : (
        <HiMusicalNote className="text-xl" />
      )}
    </button>
  );
}
