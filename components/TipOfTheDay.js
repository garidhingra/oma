"use client";
import React, { useEffect, useState } from "react";

export default function TipOfTheDay() {
  const tips = [
    "🌿 Take a slow, deep breath before your first bite.",
    "🥗 Chew each bite 20 times — let your body catch up with your mind.",
    "💧 Drink a glass of water 20 minutes before meals.",
    "🪶 Notice how your body feels before, during, and after eating.",
    "🌸 Gratitude transforms digestion — thank your food before you eat.",
    "☀️ Step outside for a few minutes of sunlight after lunch.",
    "🕊️ Let go of guilt — food is nourishment, not punishment.",
  ];

  // ✅ Only run random selection on client after hydration
  const [randomTip, setRandomTip] = useState("");

  useEffect(() => {
    const tip = tips[Math.floor(Math.random() * tips.length)];
    setRandomTip(tip);
  }, []);

  return (
    <div className="oma-card p-4 bg-[var(--oma-cream)] border border-gray-200">
      <p className="text-sm text-gray-700">
        {randomTip || "🌿 Take a slow, deep breath before your first bite."}
      </p>
    </div>
  );
}
