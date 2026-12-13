"use client";

import { useEffect, useState } from "react";

export function useTypewriter(text: string, speed = 30) {
  const [displayText, setDisplayText] = useState("");
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    setDisplayText("");
    setIsComplete(false);
    if (!text) {
      setIsComplete(true);
      return;
    }
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setDisplayText(text.slice(0, i));
      if (i >= text.length) {
        window.clearInterval(id);
        setIsComplete(true);
      }
    }, speed);
    return () => window.clearInterval(id);
  }, [text, speed]);

  return { displayText, isComplete };
}
