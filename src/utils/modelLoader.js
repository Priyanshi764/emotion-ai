import * as faceapi from "face-api.js";

/**
 * Load face-api.js models with better error handling and verification
 * First tries CDN, then falls back to local files
 */
export async function loadModels() {
  // Try multiple CDN sources, then fall back to local
  const cdnSources = [
    "https://unpkg.com/@vladmandic/face-api@latest/model",
    "https://cdn.jsdelivr.net/npm/@vladmandic/face-api@latest/model",
    "https://cdn.jsdelivr.net/gh/justadudewhohacks/face-api.js-models@master/weights"
  ];
  const localPath = "/models";
  
  let lastError = null;
  
  // Try each CDN source
  for (let i = 0; i < cdnSources.length; i++) {
    const cdnPath = cdnSources[i];
    try {
      console.log(`Starting model loading... (Attempt ${i + 1}/${cdnSources.length})`);
      console.log(`Trying CDN: ${cdnPath}`);
      
      // Reset models if they were partially loaded
      if (faceapi.nets.tinyFaceDetector.isLoaded) {
        faceapi.nets.tinyFaceDetector.dispose();
      }
      if (faceapi.nets.faceExpressionNet.isLoaded) {
        faceapi.nets.faceExpressionNet.dispose();
      }
      
      // Load TinyFaceDetector from CDN
      console.log("Loading TinyFaceDetector...");
      await faceapi.nets.tinyFaceDetector.loadFromUri(cdnPath);
      console.log("✓ TinyFaceDetector loaded");
      
      // Load FaceExpressionNet from CDN
      console.log("Loading FaceExpressionNet...");
      await faceapi.nets.faceExpressionNet.loadFromUri(cdnPath);
      console.log("✓ FaceExpressionNet loaded");
      
      // Verify models are loaded
      const isTinyFaceDetectorLoaded = faceapi.nets.tinyFaceDetector.isLoaded;
      const isFaceExpressionNetLoaded = faceapi.nets.faceExpressionNet.isLoaded;
      
      if (!isTinyFaceDetectorLoaded || !isFaceExpressionNetLoaded) {
        throw new Error("Models failed to load properly");
      }
      
      console.log(`✓ All models loaded successfully from CDN (${cdnPath})!`);
      return true;
    } catch (error) {
      console.warn(`CDN ${i + 1} failed:`, error.message);
      lastError = error;
      // Continue to next CDN source
    }
  }
  
  // All CDNs failed, try local files
  console.warn("All CDN sources failed, trying local files...");
  try {
    // Reset models if they were partially loaded
    if (faceapi.nets.tinyFaceDetector.isLoaded) {
      faceapi.nets.tinyFaceDetector.dispose();
    }
    if (faceapi.nets.faceExpressionNet.isLoaded) {
      faceapi.nets.faceExpressionNet.dispose();
    }
    
    console.log("Loading TinyFaceDetector from local files...");
    await faceapi.nets.tinyFaceDetector.loadFromUri(localPath);
    console.log("✓ TinyFaceDetector loaded");
    
    console.log("Loading FaceExpressionNet from local files...");
    await faceapi.nets.faceExpressionNet.loadFromUri(localPath);
    console.log("✓ FaceExpressionNet loaded");
    
    // Verify models are loaded
    const isTinyFaceDetectorLoaded = faceapi.nets.tinyFaceDetector.isLoaded;
    const isFaceExpressionNetLoaded = faceapi.nets.faceExpressionNet.isLoaded;
    
    if (!isTinyFaceDetectorLoaded || !isFaceExpressionNetLoaded) {
      throw new Error("Local models failed to load properly");
    }
    
    console.log("✓ All models loaded successfully from local files!");
    return true;
  } catch (localError) {
    console.error("Local model loading also failed:", localError);
    
    // Provide detailed error message
    const errorDetails = localError.message.includes("<!doctype") 
      ? "Local model files appear to be corrupted (containing HTML instead of JSON)."
      : localError.message;
    
    throw new Error(
      `Failed to load models from all sources.\n\n` +
      `CDN Errors: All ${cdnSources.length} CDN sources failed\n` +
      `Local Error: ${errorDetails}\n\n` +
      `SOLUTION: You need to download the correct model files manually:\n\n` +
      `1. Delete all files in public/models/ directory\n` +
      `2. Visit: https://github.com/justadudewhohacks/face-api.js-models/tree/master/weights\n` +
      `3. Download these 4 files (click Raw, then Save As):\n` +
      `   - tiny_face_detector_model-weights_manifest.json\n` +
      `   - tiny_face_detector_model-shard1 (~190 KB)\n` +
      `   - face_expression_model-weights_manifest.json\n` +
      `   - face_expression_model-shard1 (~1.1 MB)\n` +
      `4. Save them to public/models/ directory\n` +
      `5. Restart the dev server`
    );
  }
}

/**
 * Detect mood from video element
 */
export async function detectMoodFromVideo(videoElement) {
  if (!videoElement) {
    throw new Error("Video element is required");
  }
  
  // Check if models are loaded
  if (!faceapi.nets.tinyFaceDetector.isLoaded || !faceapi.nets.faceExpressionNet.isLoaded) {
    throw new Error("Models are not loaded yet");
  }
  
  // Check if video is ready
  if (videoElement.readyState < 2) {
    throw new Error("Video is not ready. Please wait a moment.");
  }
  
  // Check if video has a source
  if (!videoElement.srcObject && !videoElement.src) {
    throw new Error("No video source. Please start the webcam first.");
  }
  
  try {
    const detection = await faceapi
      .detectSingleFace(
        videoElement,
        new faceapi.TinyFaceDetectorOptions({ 
          inputSize: 320,
          scoreThreshold: 0.5 
        })
      )
      .withFaceExpressions();
    
    if (!detection) {
      throw new Error("No face detected. Please ensure your face is visible in the camera.");
    }
    
    const expressions = detection.expressions;
    const detectedMood = Object.keys(expressions).reduce((a, b) =>
      expressions[a] > expressions[b] ? a : b
    );
    
    // Return mood and confidence
    return {
      mood: detectedMood,
      confidence: expressions[detectedMood],
      allExpressions: expressions
    };
  } catch (error) {
    console.error("Detection error:", error);
    throw error;
  }
}

