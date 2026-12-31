
import { useEffect, useState } from "react";

const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%";

function DecodeText({ text = "", duration = 1000 }) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    let frame = 0;
    const totalFrames = 20;
    const interval = duration / totalFrames;

    setDisplayText("");

    const timer = setInterval(() => {
      frame++;

      const progress = frame / totalFrames;
      const revealedCount = Math.floor(progress * text.length);

      const decoded = text
        .split("")
        .map((char, index) => {
          if (char === " ") return " ";
          if (index < revealedCount) return char;

          return CHARACTERS[
            Math.floor(Math.random() * CHARACTERS.length)
          ];
        })
        .join("");

      setDisplayText(decoded);

      if (frame >= totalFrames) {
        clearInterval(timer);
        setDisplayText(text);
      }
    }, interval);

    return () => clearInterval(timer);
  }, [text, duration]);

  return <span>{displayText}</span>;
}

export default DecodeText;
