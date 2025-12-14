# How to Download Face-API.js Model Files

Your current model files are corrupted (too small). You need to download the correct model files.

## Option 1: Direct Download (Recommended)

1. Go to the face-api.js models repository: https://github.com/justadudewhohacks/face-api.js-models

2. Navigate to the `weights` folder

3. Download these 4 files and place them in `public/models/`:
   - `tiny_face_detector_model-weights_manifest.json`
   - `tiny_face_detector_model-shard1` (should be ~190 KB)
   - `face_expression_model-weights_manifest.json`
   - `face_expression_model-shard1` (should be ~1.1 MB)

## Option 2: Using Git (if you have Git installed)

```bash
# Clone just the weights folder
git clone --depth 1 --filter=blob:none --sparse https://github.com/justadudewhohacks/face-api.js-models
cd face-api.js-models
git sparse-checkout set weights
# Then copy the files from weights/ to your public/models/ directory
```

## Option 3: Manual Download via Browser

1. Visit: https://github.com/justadudewhohacks/face-api.js-models/tree/master/weights

2. For each file:
   - Click on the file name
   - Click the "Raw" button
   - Right-click and "Save As" to download
   - Save to `public/models/` directory

## Verify File Sizes

After downloading, verify the file sizes are correct:
- `tiny_face_detector_model-shard1`: ~190 KB (not 2-3 KB!)
- `face_expression_model-shard1`: ~1.1 MB (not 6 KB!)

If the files are still small, they're corrupted and you need to download again.

## Alternative: Use CDN (if direct download doesn't work)

You can also try loading models from a CDN by modifying the model path in your code, but this requires internet connection and may have CORS issues.

