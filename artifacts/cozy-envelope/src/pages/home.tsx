import { useState, useEffect, useRef } from "react";

interface FloatingHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

const HEART_COLORS = [
  "#ffb3c6",
  "#ffd6a5",
  "#fdffb6",
  "#caffbf",
  "#a0c4ff",
  "#ffc6ff",
  "#fffffc",
  "#ff9a9e",
];

function PixelHeart({ size, color }: { size: number; color: string }) {
  const px = size;
  return (
    <svg
      width={px * 5}
      height={px * 5}
      viewBox="0 0 5 5"
      style={{ imageRendering: "pixelated" }}
    >
      <rect x="1" y="0" width="1" height="1" fill={color} />
      <rect x="3" y="0" width="1" height="1" fill={color} />
      <rect x="0" y="1" width="2" height="1" fill={color} />
      <rect x="2" y="1" width="1" height="1" fill={color} />
      <rect x="3" y="1" width="2" height="1" fill={color} />
      <rect x="0" y="2" width="5" height="1" fill={color} />
      <rect x="1" y="3" width="3" height="1" fill={color} />
      <rect x="2" y="4" width="1" height="1" fill={color} />
    </svg>
  );
}

function FloatingHeartEl({ heart }: { heart: FloatingHeart }) {
  return (
    <div
      className="floating-heart"
      style={{
        left: `${heart.x}%`,
        bottom: `${heart.y}%`,
        animationDuration: `${heart.duration}s`,
        animationDelay: `${heart.delay}s`,
        position: "absolute",
        pointerEvents: "none",
        opacity: 0,
      }}
    >
      <PixelHeart size={heart.size} color={heart.color} />
    </div>
  );
}

function PixelEnvelope({ opened, onClick }: { opened: boolean; onClick: () => void }) {
  return (
    <div
      className="pixel-envelope-wrapper"
      onClick={onClick}
      style={{ cursor: opened ? "default" : "pointer" }}
      title={opened ? "" : "Click to open"}
    >
      <svg
        width="220"
        height="160"
        viewBox="0 0 22 16"
        style={{ imageRendering: "pixelated", display: "block" }}
      >
        <rect x="0" y="2" width="22" height="14" fill="#f9d4b3" />
        <rect x="0" y="2" width="1" height="14" fill="#c98a5e" />
        <rect x="21" y="2" width="1" height="14" fill="#c98a5e" />
        <rect x="0" y="15" width="22" height="1" fill="#c98a5e" />
        <rect x="0" y="2" width="22" height="1" fill="#c98a5e" />

        {!opened && (
          <>
            <polygon points="0,2 11,9 22,2" fill="#f4b07a" />
            <rect x="0" y="2" width="1" height="1" fill="#c98a5e" />
            <rect x="21" y="2" width="1" height="1" fill="#c98a5e" />
            <line x1="0" y1="2" x2="11" y2="9" stroke="#c98a5e" strokeWidth="0.4" />
            <line x1="22" y1="2" x2="11" y2="9" stroke="#c98a5e" strokeWidth="0.4" />
          </>
        )}

        {opened && (
          <>
            <polygon points="0,2 11,9 22,2" fill="#f4b07a" style={{ transformOrigin: "50% 0%", transform: "scaleY(-1) translateY(-2px)", animation: "flap-open 0.6s ease forwards" }} />
            <line x1="0" y1="2" x2="11" y2="9" stroke="#c98a5e" strokeWidth="0.4" />
            <line x1="22" y1="2" x2="11" y2="9" stroke="#c98a5e" strokeWidth="0.4" />
          </>
        )}

        <polygon points="0,16 11,9 22,16" fill="#f9c48a" />
        <polygon points="0,2 11,9 0,16" fill="#f7d4a0" />
        <polygon points="22,2 11,9 22,16" fill="#f7c090" />
        <line x1="0" y1="2" x2="11" y2="9" stroke="#c98a5e" strokeWidth="0.3" />
        <line x1="22" y1="2" x2="11" y2="9" stroke="#c98a5e" strokeWidth="0.3" />
        <line x1="0" y1="16" x2="11" y2="9" stroke="#c98a5e" strokeWidth="0.3" />
        <line x1="22" y1="16" x2="11" y2="9" stroke="#c98a5e" strokeWidth="0.3" />

        {!opened && (
          <>
            <rect x="9" y="7" width="1" height="1" fill="#e85d7a" />
            <rect x="10" y="6" width="1" height="1" fill="#e85d7a" />
            <rect x="12" y="6" width="1" height="1" fill="#e85d7a" />
            <rect x="9" y="6" width="1" height="1" fill="#ff8fa3" />
            <rect x="11" y="7" width="1" height="1" fill="#e85d7a" />
            <rect x="12" y="7" width="1" height="1" fill="#e85d7a" />
            <rect x="10" y="7" width="1" height="1" fill="#e85d7a" />
            <rect x="10" y="8" width="1" height="1" fill="#e85d7a" />
            <rect x="11" y="8" width="1" height="1" fill="#e85d7a" />
            <rect x="11" y="9" width="1" height="1" fill="#e85d7a" />
          </>
        )}
      </svg>

      {opened && (
        <div className="letter-slide-up">
          <svg
            width="160"
            height="100"
            viewBox="0 0 16 10"
            style={{ imageRendering: "pixelated", display: "block" }}
          >
            <rect x="0" y="0" width="16" height="10" fill="#fffde7" />
            <rect x="0" y="0" width="1" height="10" fill="#d4a84b" />
            <rect x="15" y="0" width="1" height="10" fill="#d4a84b" />
            <rect x="0" y="0" width="16" height="1" fill="#d4a84b" />
            <rect x="0" y="9" width="16" height="1" fill="#d4a84b" />

            <rect x="2" y="2" width="6" height="1" fill="#ffb3c6" />
            <rect x="9" y="2" width="5" height="1" fill="#ffb3c6" />
            <rect x="2" y="4" width="12" height="1" fill="#ffd6a5" />
            <rect x="2" y="6" width="10" height="1" fill="#a0c4ff" />
            <rect x="13" y="6" width="1" height="1" fill="#a0c4ff" />

            <rect x="6" y="8" width="1" height="1" fill="#ff8fa3" />
            <rect x="7" y="7" width="1" height="1" fill="#ff8fa3" />
            <rect x="9" y="7" width="1" height="1" fill="#ff8fa3" />
            <rect x="6" y="7" width="1" height="1" fill="#ffb3c6" />
            <rect x="8" y="8" width="1" height="1" fill="#ff8fa3" />
            <rect x="9" y="8" width="1" height="1" fill="#ff8fa3" />
            <rect x="7" y="8" width="1" height="1" fill="#ff8fa3" />
            <rect x="7" y="9" width="1" height="1" fill="#ff8fa3" />
            <rect x="8" y="9" width="1" height="1" fill="#ff8fa3" />
          </svg>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  const [opened, setOpened] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [hearts, setHearts] = useState<FloatingHeart[]>([]);
  const heartIdRef = useRef(0);

  useEffect(() => {
    const initial: FloatingHeart[] = Array.from({ length: 12 }, (_, i) => ({
      id: heartIdRef.current++,
      x: Math.random() * 95,
      y: -10,
      size: Math.floor(Math.random() * 3) + 2,
      duration: 6 + Math.random() * 8,
      delay: Math.random() * 8,
      color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
    }));
    setHearts(initial);
  }, []);

  useEffect(() => {
    if (opened) {
      setTimeout(() => setShowMessage(true), 700);

      const burst: FloatingHeart[] = Array.from({ length: 18 }, () => ({
        id: heartIdRef.current++,
        x: 30 + Math.random() * 40,
        y: 20 + Math.random() * 30,
        size: Math.floor(Math.random() * 4) + 2,
        duration: 3 + Math.random() * 4,
        delay: Math.random() * 1.5,
        color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
      }));
      setHearts((prev) => [...prev, ...burst]);
    }
  }, [opened]);

  const handleEnvelopeClick = () => {
    if (!opened) setOpened(true);
  };

  return (
    <div className="cozy-bg">
      <div className="hearts-container">
        {hearts.map((h) => (
          <FloatingHeartEl key={h.id} heart={h} />
        ))}
      </div>

      <div className="center-stage">
        <div className="title-pixel">
          {!opened ? (
            <p className="hint-text">✉ Click the envelope</p>
          ) : (
            <p className="hint-text opened-hint">You've got mail! 💌</p>
          )}
        </div>

        <div className={`envelope-stage ${opened ? "envelope-open" : ""}`}>
          <PixelEnvelope opened={opened} onClick={handleEnvelopeClick} />
        </div>

        {showMessage && (
          <div className="message-card pixel-card">
            <p className="message-text">Don&apos;t worry,</p>
            <p className="message-text">it will be okay 💛</p>
            <p className="message-sub">You are doing better than you think.</p>
            <p className="message-sub">Take a breath. One step at a time. 🌸</p>
          </div>
        )}
      </div>
    </div>
  );
}
