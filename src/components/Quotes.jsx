import React, { useMemo } from "react";

const QUOTES = {
  happy: [
    "Happiness is a direction, not a place. — Sydney J. Harris",
    "The purpose of our lives is to be happy. — Dalai Lama",
    "Smile, it increases your face value. — Unknown",
  ],
  sad: [
    "Tears come from the heart and not from the brain. — Leonardo da Vinci",
    "Every adversity carries within it the seed of an equivalent advantage. — Napoleon Hill",
    "Sadness flies away on the wings of time. — Jean de La Fontaine",
  ],
  angry: [
    "Anger is a short madness. — Horace",
    "Speak when you are angry and you will make the best speech you will ever regret. — Ambrose Bierce",
    "For every minute you remain angry you give up sixty seconds of peace of mind. — Ralph Waldo Emerson",
  ],
  surprised: [
    "The most beautiful thing we can experience is the mysterious. — Albert Einstein",
    "Life is full of surprises and serendipities. Embrace them.",
    "Expect the unexpected, and whenever possible, be the unexpected. — Lynda Barry",
  ],
  fearful: [
    "Do the thing you fear and the death of fear is certain. — Ralph Waldo Emerson",
    "Fear defeats more people than any other one thing in the world. — Ralph Waldo Emerson",
    "The cave you fear to enter holds the treasure you seek. — Joseph Campbell",
  ],
  disgusted: [
    "Disgust is often more deeply rooted in us than contempt. — Unknown",
    "Change what you can, accept what you cannot. — Unknown",
    "Let go of what doesn't nourish you.",
  ],
  neutral: [
    "Stillness is where creativity and solutions to problems are found. — Eckhart Tolle",
    "The quieter you become, the more you are able to hear. — Rumi",
    "Balance is not something you find, it's something you create. — Jana Kingsford",
  ],
};

export default function Quotes({ mood = "neutral", accentColor = "#9CA3FF" }) {
  const list = QUOTES[mood] || QUOTES.neutral;

  const styles = useMemo(() => ({
    borderLeft: `4px solid ${accentColor}`,
    background: "linear-gradient(90deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))",
    boxShadow: `0 8px 24px ${accentColor}22`,
  }), [accentColor]);

  return (
    <section className="w-full max-w-4xl mx-auto mt-6 rounded-2xl p-6 glass-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold" style={{ color: accentColor }}>Words for your mood</h3>
        <div className="text-sm text-white/60">Curated quotes</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {list.map((q, i) => (
          <article key={i} className="p-4 rounded-xl" style={{ ...styles, transition: "transform .35s, box-shadow .35s" }}>
            <p className="text-sm text-white/90 leading-relaxed" style={{ fontStyle: "italic" }}>{q}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
