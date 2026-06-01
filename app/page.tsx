"use client";
import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";

const emojis = [
  "🎈",
  "🎉",
  "🌟",
  "✨",
  "🦋",
  "🌈",
  "🎀",
  "💖",
  "🍭",
  "🎊",
  "🌸",
  "🦄",
];

interface FloatingEmojiProps {
  emoji: string;
  style: React.CSSProperties;
}

function FloatingEmoji({ emoji, style }: FloatingEmojiProps) {
  return (
    <div
      className="fixed pointer-events-none select-none text-4xl"
      style={{ ...style, zIndex: 0 }}
    >
      {emoji}
    </div>
  );
}

interface BirthdayCakeProps {
  candlesLit: boolean;
}
function BirthdayCake({ candlesLit }: BirthdayCakeProps) {
  const candleColors = [
    "#fde68a",
    "#f9a8d4",
    "#c4b5fd",
    "#6ee7b7",
    "#fde68a",
    "#f9a8d4",
    "#c4b5fd",
    "#6ee7b7",
    "#fde68a",
  ];

  const topCake = { x: 140, width: 230 };
  const sideCake = { x: 90, width: 336 };

  const topCandles = Array.from({ length: 5 }, (_, i) => {
    const spacing = topCake.width / 6;
    return topCake.x + spacing * (i + 1) - 6;
  });

  const sideCandles = Array.from({ length: 4 }, (_, i) => {
    const spacing = sideCake.width / 5;
    return sideCake.x + spacing * (i + 1) - 6;
  });

  return (
    <svg viewBox="0 0 520 420" width="420" xmlns="http://www.w3.org/2000/svg">
      {/* Plate */}
      <ellipse
        cx="260"
        cy="390"
        rx="230"
        ry="24"
        fill="#f3e8ff"
        stroke="#d8b4fe"
        strokeWidth="2"
      />

      {/* Tier 3 */}
      <rect
        x="36"
        y="280"
        width="448"
        height="110"
        rx="18"
        fill="#fbcfe8"
        stroke="#f9a8d4"
      />
      <rect
        x="36"
        y="280"
        width="448"
        height="36"
        rx="10"
        fill="#f472b6"
        opacity={0.4}
      />

      {/* Tier 2 */}
      <rect
        x="92"
        y="180"
        width="336"
        height="104"
        rx="16"
        fill="#e9d5ff"
        stroke="#d8b4fe"
      />
      <rect
        x="92"
        y="180"
        width="336"
        height="32"
        rx="10"
        fill="#c084fc"
        opacity={0.35}
      />

      {/* Tier 1 */}
      <rect
        x="150"
        y="100"
        width="208"
        height="84"
        rx="14"
        fill="#fce7f3"
        stroke="#f9a8d4"
      />
      <rect
        x="150"
        y="100"
        width="208"
        height="28"
        rx="8"
        fill="#f472b6"
        opacity={0.3}
      />

      {/* TOP CANDLES */}
      {topCandles.map((x, i) => (
        <g key={`top-${i}`}>
          <rect
            x={x}
            y={62}
            width={12}
            height={44}
            rx={6}
            fill={candleColors[i % candleColors.length]}
          />

          {candlesLit && (
            <>
              <ellipse
                cx={x + 6}
                cy={58}
                rx={6}
                ry={10}
                fill="#fb923c"
                opacity={0.9}
              />
              <ellipse cx={x + 6} cy={62} rx={4} ry={5} fill="#fef08a" />
            </>
          )}
        </g>
      ))}

      {/* SIDE CANDLES */}
      {sideCandles.map((x, i) => (
        <g key={`side-${i}`}>
          <rect
            x={x}
            y={140}
            width={12}
            height={36}
            rx={6}
            fill={candleColors[(5 + i) % candleColors.length]}
          />

          {candlesLit && (
            <>
              <ellipse
                cx={x + 6}
                cy={136}
                rx={6}
                ry={10}
                fill="#fb923c"
                opacity={0.9}
              />
              <ellipse cx={x + 6} cy={140} rx={4} ry={5} fill="#fef08a" />
            </>
          )}
        </g>
      ))}
    </svg>
  );
}
export default function BirthdayPage() {
  const [floaters, setFloaters] = useState<
    { emoji: string; style: React.CSSProperties }[]
  >([]);
  const [candlesLit, setCandlesLit] = useState<boolean>(true);
  const [wishMade, setWishMade] = useState<boolean>(false);

  useEffect(() => {
    const items = Array.from({ length: 18 }, (_, i) => ({
      emoji: emojis[i % emojis.length],
      style: {
        top: `${Math.random() * 90}%`,
        left: `${Math.random() * 95}%`,
        fontSize: `clamp(1.2rem, ${1.5 + Math.random() * 2}vw, 4rem)`,
        animation: `${Math.random() > 0.5 ? "float" : "float2"} ${3 + Math.random() * 3}s ease-in-out infinite`,
        animationDelay: `${Math.random() * 3}s`,
        opacity: 0.2 + Math.random() * 0.1,
      } as React.CSSProperties,
    }));
    setFloaters(items);
  }, []);

  const handleWish = () => {
    if (wishMade) {
      setCandlesLit(true);
      setWishMade(false);
      return;
    }

    setCandlesLit(false);
    setWishMade(true);

    const colors = [
      "#f472b6",
      "#a855f7",
      "#fde68a",
      "#6ee7b7",
      "#fb923c",
      "#c4b5fd",
    ];

    confetti({
      particleCount: 120,
      spread: 90,
      origin: { y: 0.5 },
      colors,
      scalar: 1.1,
    });
    setTimeout(
      () =>
        confetti({
          particleCount: 60,
          angle: 60,
          spread: 55,
          origin: { x: 0, y: 0.5 },
          colors,
        }),
      200,
    );
    setTimeout(
      () =>
        confetti({
          particleCount: 60,
          angle: 120,
          spread: 55,
          origin: { x: 1, y: 0.5 },
          colors,
        }),
      350,
    );
    setTimeout(
      () =>
        confetti({
          particleCount: 40,
          spread: 120,
          origin: { y: 0.3 },
          gravity: 0.4,
          colors,
          shapes: ["circle"],
        }),
      600,
    );
    setTimeout(
      () =>
        confetti({
          particleCount: 30,
          spread: 360,
          startVelocity: 10,
          origin: { y: 0.4 },
          gravity: 0.3,
          colors,
          shapes: ["star"],
          scalar: 1.5,
        }),
      900,
    );
  };

  return (
    <div
      className="min-h-screen relative"
      style={{
        fontFamily: "'Fredoka One', cursive",
        background:
          "linear-gradient(160deg, #FFF0F8 0%, #F5E6FF 50%, #E6F7FF 100%)",
      }}
    >
      <div className="w-full h-5 candy-stripe" />

      {floaters.map((f, i) => (
        <FloatingEmoji key={i} {...f} />
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 py-12">
        {/* Title */}
        <div className="text-center mb-4">
          <div className="flex gap-4 justify-center lg:text-5xl md:text-4xl text-3xl z-10 mb-8">
            {["🎈", "🎀", "🎊", "🎈", "🎉"].map((b, i) => (
              <span
                key={i}
                className="cursor-pointer hover:scale-125 transition-transform"
                style={{
                  animation: `sway ${2.5 + i * 0.3}s ${i * 0.2}s ease-in-out infinite`,
                }}
              >
                {b}
              </span>
            ))}
          </div>
          <h1
            className="text-5xl lg:text-7xl md:text-6xl text-pink-400 font-bold"
            style={{ filter: "drop-shadow(2px 2px 0px rgba(176,106,232,0.3))" }}
          >
            Happy Birthday!
          </h1>
        </div>

        {/* Name section */}
        <div className="text-center mb-10">
          <h2
            className="text-6xl lg:text-8xl md:text-7xl text-purple-500 font-semibold"
            style={{ filter: "drop-shadow(2px 2px 0px rgba(176,106,232,0.3))" }}
          >
            Breanna Audrey
          </h2>
          <div className="flex items-center justify-center gap-4 mt-4">
            <span className="text-4xl">🦋</span>
            <div className="text-center">
              <div
                className="lg:text-9xl text-7xl md:text-8xl text-yellow-400 font-bold"
                style={{
                  filter: "drop-shadow(2px 2px 0px rgba(176,106,232,0.3))",
                }}
              >
                9
              </div>
              <p className="text-purple-600 text-2xl">years old!</p>
            </div>
            <span className="text-4xl">🦋</span>
          </div>
        </div>

        {/* Cake + Wish Button */}
        <div className="flex flex-col items-center mb-10 gap-4">
          <BirthdayCake candlesLit={candlesLit} />
          <button
            onClick={handleWish}
            className="px-10 py-3 rounded-full text-white text-2xl font-bold transition-all duration-200 hover:scale-105 active:scale-95"
            style={{
              background: wishMade
                ? "linear-gradient(135deg, #86efac, #34d399)"
                : "linear-gradient(135deg, #f472b6, #a855f7)",
              boxShadow: "0 4px 20px rgba(168,85,247,0.35)",
              fontFamily: "'Fredoka One', cursive",
            }}
          >
            {wishMade ? "✨ Wish Granted! 🌟" : "Make a Wish!"}
          </button>
          {wishMade && (
            <button
              onClick={handleWish}
              className="text-purple-400 text-sm underline"
              style={{ fontFamily: "'Fredoka One', cursive" }}
            >
              Light candles again?
            </button>
          )}
        </div>

        {/* Message cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {[
            {
              icon: "🌈",
              title: "Kind Hearted",
              text: "The way you see the world is really kind — it makes everything feel lighter.",
            },
            {
              icon: "💖",
              title: "Family",
              text: "You love your mom in such a beautiful way — keep that up.",
            },
            {
              icon: "⭐",
              title: "You",
              text: "Just keep being yourself — sweet, funny, and everything that makes you you.",
            },
          ].map((card, i) => (
            <div
              key={i}
              className="text-center p-6 bg-pink-500/15 rounded-md flex-1 backdrop-blur-sm"
            >
              <div className="text-4xl mb-3 inline-block">{card.icon}</div>
              <h3 className="mb-2 text-purple-500 text-2xl">{card.title}</h3>
              <p className="text-black text-lg">{card.text}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full h-5 candy-stripe" />
    </div>
  );
}
