
"use client";

import { useState, useEffect } from "react";

export function useSound(src: string, volume: number = 1) {
  const [audio, setAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Audio is a browser API. Only initialize it on the client.
    const newAudio = new Audio(src);
    newAudio.volume = volume;
    setAudio(newAudio);

    return () => {
      // Cleanup audio element on unmount
      if (newAudio) {
        newAudio.pause();
        newAudio.src = '';
      }
    };
  }, [src, volume]);

  const play = () => {
    if (audio) {
      audio.currentTime = 0;
      audio.play().catch(e => console.error("Audio play failed:", e));
    }
  };

  return play;
}
