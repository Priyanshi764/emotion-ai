# Emotion-Based Mood Detector App

A React application that detects your mood using facial expression recognition powered by face-api.js. The app provides mood-based quotes, music recommendations, and visual animations.

## Features

- 🎭 **Real-time Mood Detection**: Uses webcam to detect facial expressions and determine your current mood
- 💬 **Mood-based Quotes**: Displays inspirational quotes based on your detected mood
- 🎵 **Music Player**: Suggests and plays music that matches your mood
- 🎨 **Visual Animations**: Background colors, emojis, and smooth transitions change based on your mood
- ✨ **Smooth UI**: Beautiful, responsive design with Tailwind CSS

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- A webcam for mood detection

## Installation

1. Clone the repository or navigate to the project directory
2. Install dependencies:
   ```bash
   npm install
   ```

## Model Files Setup ⚠️ IMPORTANT

The app requires face-api.js model files to be placed in the `public/models` directory. **Your current model files are corrupted (too small).**

### Quick Fix: Use the Download Helper

1. **Open `download-models.html` in your browser** (double-click the file)
2. Click each "Download" button to download all 4 model files
3. Move the downloaded files to `public/models/` directory (replace the existing corrupted files)
4. Verify file sizes:
   - `tiny_face_detector_model-shard1` should be **~190 KB** (not 2-3 KB!)
   - `face_expression_model-shard1` should be **~1.1 MB** (not 6 KB!)

### Alternative: Manual Download

If the HTML downloader doesn't work, download from:

**Using jsdelivr CDN (recommended):**
- `tiny_face_detector_model-weights_manifest.json`: https://cdn.jsdelivr.net/gh/justadudewhohacks/face-api.js-models@master/weights/tiny_face_detector_model-weights_manifest.json
- `tiny_face_detector_model-shard1`: https://cdn.jsdelivr.net/gh/justadudewhohacks/face-api.js-models@master/weights/tiny_face_detector_model-shard1
- `face_expression_model-weights_manifest.json`: https://cdn.jsdelivr.net/gh/justadudewhohacks/face-api.js-models@master/weights/face_expression_model-weights_manifest.json
- `face_expression_model-shard1`: https://cdn.jsdelivr.net/gh/justadudewhohacks/face-api.js-models@master/weights/face_expression_model-shard1

**Or from GitHub:**
- Visit: https://github.com/justadudewhohacks/face-api.js-models/tree/master/weights
- Click each file → Click "Raw" → Right-click "Save As" → Save to `public/models/`

### Verify Files Are Correct

After downloading, check file sizes:
- ✅ `tiny_face_detector_model-shard1`: ~190 KB
- ✅ `face_expression_model-shard1`: ~1.1 MB
- ❌ If files are only 2-6 KB, they're corrupted - download again!

## Running the Application

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

3. **Important:** Allow camera permissions when prompted

4. Click "Start Webcam" to begin video capture

5. Click "Detect Mood" to analyze your facial expression

## Troubleshooting

### Models Not Loading

- Ensure all model files are in the `public/models` directory
- Check that file names match exactly (case-sensitive)
- Verify files are not corrupted (should be several MB, not KB)
- Check browser console for CORS errors
- Make sure you're running the app with `npm run dev`, not opening the HTML file directly

### Mood Always Returns "Neutral"

- Ensure models are fully loaded (check for "✓ Models loaded successfully" message)
- Make sure your face is clearly visible in the camera
- Try with better lighting
- Ensure the webcam is started before detecting mood
- Check browser console for any error messages

### Webcam Not Working

- Grant camera permissions in your browser
- Check if another application is using the camera
- Try refreshing the page
- Check browser settings for camera permissions

### CORS Errors

- Always run the app using `npm run dev` (Vite dev server)
- Don't open the HTML file directly in the browser
- The dev server handles CORS properly

## Project Structure

```
emotion-app/
├── public/
│   └── models/          # face-api.js model files
├── src/
│   ├── components/
│   │   ├── Quotes.jsx   # Mood-based quotes component
│   │   └── MusicPlayer.jsx  # Music player component
│   ├── context/
│   │   └── MoodContext.jsx  # Mood context provider
│   ├── utils/
│   │   └── modelLoader.js   # Model loading utilities
│   ├── App.jsx          # Main application component
│   └── main.jsx         # Application entry point
└── package.json
```

## Technologies Used

- **React** - UI framework
- **Vite** - Build tool and dev server
- **face-api.js** - Facial expression recognition
- **Tailwind CSS** - Styling
- **HTML5 Video API** - Webcam access

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## License

MIT
