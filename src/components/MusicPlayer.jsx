import { useEffect, useRef, useState } from "react";

// Music file paths - you can add your own music files to public/music/ directory
// Format: public/music/{mood}.mp3
// For now, using placeholder paths - add your own music files to enable this feature
const moodMusic = {
  happy: "/music/happy.mp3",
  sad: "/music/sad.mp3",
  angry: "/music/angry.mp3",
  surprised: "/music/surprised.mp3",
  fearful: "/music/fearful.mp3",
  disgusted: "/music/disgusted.mp3",
  neutral: "/music/neutral.mp3"
};

// Check if music file exists
async function checkMusicExists(url) {
  try {
    const response = await fetch(url, { method: 'HEAD' });
    return response.ok;
  } catch {
    return false;
  }
}

// Alternative: Use YouTube embed or local music files
// For now, we'll create a component that can work with local files or external URLs
const moodMusicNames = {
  happy: "Upbeat & Energetic",
  sad: "Melancholic & Soothing",
  angry: "Intense & Powerful",
  surprised: "Dynamic & Exciting",
  fearful: "Tense & Atmospheric",
  disgusted: "Dark & Moody",
  neutral: "Calm & Peaceful"
};

export default function MusicPlayer({ mood, autoPlay = false }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [musicAvailable, setMusicAvailable] = useState(false);

  useEffect(() => {
    // Check if music file exists
    if (mood && moodMusic[mood]) {
      checkMusicExists(moodMusic[mood]).then(exists => {
        setMusicAvailable(exists);
        if (!exists) {
          setHasError(true);
        }
      });
    }
  }, [mood]);

  useEffect(() => {
    if (mood && moodMusic[mood] && autoPlay && audioRef.current && musicAvailable) {
      // Try to load and play music
      audioRef.current.load();
      if (autoPlay) {
        audioRef.current.play().catch((err) => {
          console.log("Auto-play prevented or music unavailable:", err);
          setHasError(true);
        });
      }
    }
  }, [mood, autoPlay, musicAvailable]);

  const togglePlay = () => {
    if (!audioRef.current || !musicAvailable) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          // Silently handle errors - music files are optional
          console.log("Music playback not available:", err.message);
          setHasError(true);
        });
    }
  };

  const stopMusic = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  };

  if (!mood || !moodMusic[mood]) return null;

  return (
    <div className="w-full max-w-3xl mx-auto">
      <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-6 animate-fade-in hover:shadow-3xl transition-shadow duration-300">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-1">🎵 Mood Music</p>
            <p className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {moodMusicNames[mood]}
            </p>
          </div>
          {musicAvailable && (
            <div className="flex gap-3">
              <button
                onClick={togglePlay}
                className="group relative px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  <span className="text-xl">{isPlaying ? "⏸" : "▶"}</span>
                  <span>{isPlaying ? "Pause" : "Play"}</span>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
              <button
                onClick={stopMusic}
                className="px-6 py-3 bg-gradient-to-r from-gray-400 to-gray-500 text-white rounded-xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                ⏹ Stop
              </button>
            </div>
          )}
        </div>
        {musicAvailable && (
          <audio
            ref={audioRef}
            src={moodMusic[mood]}
            onEnded={() => setIsPlaying(false)}
            onError={() => {
              setHasError(true);
              setMusicAvailable(false);
            }}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
          />
        )}
        {hasError && (
          <div className="mt-4 p-4 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-xl">
            <p className="text-blue-800 font-semibold mb-2">
              💡 <strong>Music feature (optional):</strong>
            </p>
            <p className="text-sm text-blue-700 mb-2">
              To enable mood-based music, add MP3 files to <code className="bg-blue-100 px-2 py-1 rounded text-xs font-mono">public/music/</code> directory:
            </p>
            <ul className="text-xs text-blue-600 list-disc list-inside space-y-1 mb-2">
              <li>happy.mp3</li>
              <li>sad.mp3</li>
              <li>angry.mp3</li>
              <li>surprised.mp3</li>
              <li>fearful.mp3</li>
              <li>disgusted.mp3</li>
              <li>neutral.mp3</li>
            </ul>
            <p className="text-xs text-blue-500 italic">
              Note: Music is optional - the app works fine without it!
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
