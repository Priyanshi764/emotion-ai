# ⚠️ CRITICAL: Download Model Files

Your model files are corrupted. Follow these steps **exactly**:

## Step 1: Delete Corrupted Files

The corrupted files have been deleted. If you see any files in `public/models/`, delete them.

## Step 2: Download Model Files

### Option A: Direct Browser Download (EASIEST)

1. Open your web browser
2. For each file below, click the link, then:
   - Right-click on the page
   - Select "Save As" or "Save Page As"
   - Save to: `C:\Users\priya\OneDrive\Desktop\emotion-app\public\models\`
   - **IMPORTANT:** Make sure the filename matches exactly (no extra .txt or .html)

**Download these 4 files:**

1. **tiny_face_detector_model-weights_manifest.json**
   - Link: https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/weights/tiny_face_detector_model-weights_manifest.json
   - Should be ~1 KB

2. **tiny_face_detector_model-shard1**
   - Link: https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/weights/tiny_face_detector_model-shard1
   - Should be **~190 KB** (NOT 2-3 KB!)

3. **face_expression_model-weights_manifest.json**
   - Link: https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/weights/face_expression_model-weights_manifest.json
   - Should be ~1 KB

4. **face_expression_model-shard1**
   - Link: https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/weights/face_expression_model-shard1
   - Should be **~1.1 MB** (NOT 6 KB!)

### Option B: Using GitHub Website

1. Go to: https://github.com/justadudewhohacks/face-api.js-models/tree/master/weights
2. Click on each file name
3. Click the **"Raw"** button (top right)
4. Right-click the page → "Save As"
5. Save to `public/models/` folder
6. Make sure filename is correct (remove any .txt extension if added)

## Step 3: Verify File Sizes

After downloading, check file sizes in `public/models/`:

- ✅ `tiny_face_detector_model-shard1`: Should be **~190 KB** (194,560 bytes)
- ✅ `face_expression_model-shard1`: Should be **~1.1 MB** (1,150,000+ bytes)
- ❌ If files are only 2-6 KB, they're corrupted - delete and download again!

## Step 4: Restart Dev Server

1. Stop the current dev server (Ctrl+C in terminal)
2. Run: `npm run dev`
3. The app should now load models successfully!

## Troubleshooting

**If files save as .txt or .html:**
- Rename them to remove the extension
- Make sure they end with `.json` or `.shard1` only

**If download links don't work:**
- Try using a different browser
- Check your internet connection
- Try the GitHub website method (Option B)

**If still getting errors:**
- Make sure all 4 files are in `public/models/` (not in a subfolder)
- Check file names match exactly (case-sensitive)
- Verify file sizes are correct

