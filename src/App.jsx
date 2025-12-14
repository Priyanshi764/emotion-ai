import { useRef, useState, useEffect } from "react";
import Quotes from "./components/Quotes";
import { loadModels, detectMoodFromVideo } from "./utils/modelLoader";

// Mood Configurations
const moodConfig = {
  happy: { color: "#FFD24C", gradient: "linear-gradient(135deg,#FFD24C22,#FFB86B33)", emoji: "😊", description: "Bright & Cheerful" },
  sad: { color: "#4DA6FF", gradient: "linear-gradient(135deg,#4DA6FF22,#7A9CFF33)", emoji: "😢", description: "Calm & Reflective" },
  angry: { color: "#FF6B6B", gradient: "linear-gradient(135deg,#FF6B6B22,#FF9A9A33)", emoji: "😠", description: "Energetic & Intense" },
  surprised: { color: "#C084FC", gradient: "linear-gradient(135deg,#C084FC22,#E9A6FF33)", emoji: "😲", description: "Shocked & Curious" },
  fearful: { color: "#94A3B8", gradient: "linear-gradient(135deg,#94A3B822,#A7B4C933)", emoji: "😨", description: "Anxious & Alert" },
  disgusted: { color: "#3CE2B0", gradient: "linear-gradient(135deg,#3CE2B022,#7BF3D544)", emoji: "🤢", description: "Unpleasant & Repelled" },
  neutral: { color: "#9CA3FF", gradient: "linear-gradient(135deg,#9CA3FF22,#B7C4FF33)", emoji: "😐", description: "Calm & Neutral" },
};

export default function App() {
  const videoRef = useRef(null);
  const [mood, setMood] = useState("neutral");
  const [loading, setLoading] = useState(false);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [error, setError] = useState("");
  const [detecting, setDetecting] = useState(false);
  const [videoStarted, setVideoStarted] = useState(false);

  useEffect(() => {
    const loadAIModels = async () => {
      try {
        setLoading(true);
        await loadModels();
        setModelsLoaded(true);
      } catch (err) {
        setError(err?.message || "Failed to load models");
      } finally {
        setLoading(false);
      }
    };
    loadAIModels();
  }, []);

  const startVideo = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480 } });
      videoRef.current.srcObject = stream;
      setVideoStarted(true);
      setError("");
    } catch (err) {
      setError("Enable webcam permissions!");
    }
  };

  const detectMood = async () => {
    if (!videoStarted || !modelsLoaded) {
      setError("Start camera & ensure models are loaded!");
      return;
    }
    try {
      setDetecting(true);
      const result = await detectMoodFromVideo(videoRef.current);
      if (result?.confidence > 0.3) setMood(result.mood || "neutral");
      else setError("Face detected but confidence too low. Improve lighting!");
    } catch (err) {
      setError("Error detecting mood!");
    } finally {
      setDetecting(false);
    }
  };

  const config = moodConfig[mood] || moodConfig.neutral;

  return (
    <div className="min-h-screen relative overflow-hidden font-sans flex items-center justify-center px-6 py-12">
      {/* Background gradient & blobs */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#070316] via-[#0b0b1a] to-[#0f0624] -z-10" />
      <div className="absolute -left-72 -top-40 w-[680px] h-[680px] rounded-full blur-3xl opacity-30 neon-blob-1 -z-20"></div>
      <div className="absolute right-[-200px] top-10 w-[520px] h-[520px] rounded-full blur-3xl opacity-30 neon-blob-2 -z-20"></div>
      <div className="absolute left-1/2 -translate-x-1/2 bottom-[-200px] w-[900px] h-[420px] rounded-full blur-3xl opacity-20 neon-blob-3 -z-30"></div>

      <div className="w-full max-w-10xl mx-auto flex flex-col items-center gap-10">
        {/* Heading */}
        <header className="w-full flex flex-col items-center text-center">
         <h1
  className="text-6xl md:text-7xl lg:text-8xl font-extrabold tracking-wide text-center"
  style={{
    backgroundImage: "linear-gradient(90deg,#6EE7FF,#A78BFA 40%,#FFD24C 80%)",
    WebkitBackgroundClip: "text",
    color: "transparent",
    filter: "drop-shadow(0 4px 25px rgba(255,255,255,0.25))",
    letterSpacing: "1.5px",
  }}
>
  EmotionAI
</h1>

          <p className="mt-4 text-lg text-white/60 max-w-3xl">
            Real-time mood detection with neon visuals — point the camera, click Detect, and watch the mood pop.
          </p>
        </header>

        {/* Controls + Video + Mood */}
        <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-16 items-start mt-10">

          {/* Left: Controls + Mood card */}
          <div className="md:col-span-5 flex flex-col items-center gap-10">

          <div className="flex flex-col md:flex-row gap-10 items-center mt-14 mb-14">

  {/* Start Camera Button */}
  <button
    onClick={startVideo}
    className="
      px-20 py-8           /* Balanced Size */
      rounded-2xl 
      text-4xl font-extrabold 
      shadow-neon 
      hover:scale-110 active:scale-95
      transition-all duration-300
    "
    style={{
      backgroundImage: "linear-gradient(90deg,#5B46FF,#00D1FF 70%)",
      boxShadow: "0 15px 45px rgba(0,209,255,0.25)",
      color: "white",
      letterSpacing: "1.2px",
    }}
  >
    {videoStarted ? "Camera Active" : "Start Camera"}
  </button>

  {/* Detect Mood Button */}
  <button
    onClick={detectMood}
    disabled={!modelsLoaded || !videoStarted || detecting}
    className="
      px-20 py-8          /* Balanced Size */
      rounded-2xl 
      text-4xl font-bold
      hover:scale-110 active:scale-95
      transition-all duration-300 
      backdrop-blur-xl
    "
    style={{
      background: "rgba(255,255,255,0.10)",
      border: "1px solid rgba(255,255,255,0.15)",
      color: "#fff",
      boxShadow: "0 15px 45px rgba(255,255,255,0.10)",
      letterSpacing: "1.2px",
    }}
  >
    {detecting ? "Analyzing…" : "Detect Mood"}
  </button>

</div>

            {/* Mood Pop-out */}
            <div
              className="w-full max-w-sm rounded-2xl p-6 mt-2 glass-card animate-mood-pop"
              style={{
                background: config.gradient,
                border: `1px solid rgba(255,255,255,0.06)`,
                boxShadow: `0 10px 40px ${config.color}33, 0 2px 8px rgba(0,0,0,0.6)`,
              }}
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-28 h-28 rounded-full flex items-center justify-center mb-3" style={{
                  background: `radial-gradient(circle at 30% 30%, ${config.color}55, transparent 40%), rgba(255,255,255,0.02)`,
                  boxShadow: `0 8px 30px ${config.color}55, inset 0 -6px 18px rgba(0,0,0,0.5)`
                }}>
                  <span style={{ fontSize: 44, filter: "drop-shadow(0 6px 18px rgba(0,0,0,0.6))" }}>{config.emoji}</span>
                </div>

                <h2 className="text-3xl font-extrabold mb-1" style={{ color: config.color }}>
                  {mood.toUpperCase()}
                </h2>
                <p className="text-sm text-white/70 mb-3">{config.description}</p>

                <div className="flex gap-2 mt-2">
                  <span className="px-3 py-1 rounded-full text-sm font-medium" style={{ background: "rgba(255,255,255,0.04)" }}>{`Color`}</span>
                  <span className="px-3 py-1 rounded-full text-sm font-medium" style={{ background: "rgba(255,255,255,0.04)" }}>{config.color}</span>
                </div>
              </div>
            </div>

            {error && <p className="mt-3 text-sm text-red-400 font-medium">{error}</p>}
          </div>

          {/* Right: Video Preview + overlay */}
          <div className="md:col-span-7 flex justify-center">
            <div className="relative w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl border border-white/6">
              <video ref={videoRef} autoPlay muted playsInline className="w-full h-[420px] object-cover bg-[#05050a]" />
              {!videoStarted && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-b from-black/50 to-black/30 backdrop-blur-sm text-center p-6">
                  <div className="mb-4">
                    <svg width="64" height="64" viewBox="0 0 24 24" fill="none"><path d="M2 7a2 2 0 0 1 2-2h2l2-2h4l2 2h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7z" stroke="#ffffff88" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round"/></svg>
                  </div>
                  <p className="text-white/80 font-semibold mb-2">Camera Inactive</p>
                  <p className="text-sm text-white/60">Click <span className="font-bold">Start Camera</span> to allow webcam input.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quotes */}
        <div className="w-full">
          <Quotes mood={mood} accentColor={config.color} />
        </div>

        <footer className="text-xs text-white/40 mt-6"></footer>
      </div>
    </div>
  );
}
