# PowerShell script to download face-api.js model files
# Run this script: .\download-models.ps1

$modelsDir = Join-Path $PSScriptRoot "public\models"

# Create models directory if it doesn't exist
if (-not (Test-Path $modelsDir)) {
    New-Item -ItemType Directory -Path $modelsDir -Force | Out-Null
}

Write-Host "Starting model download..." -ForegroundColor Green
Write-Host "Models will be saved to: $modelsDir" -ForegroundColor Cyan
Write-Host ""

# Model files to download
$modelFiles = @(
    @{
        Name = "tiny_face_detector_model-weights_manifest.json"
        Url = "https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/weights/tiny_face_detector_model-weights_manifest.json"
    },
    @{
        Name = "tiny_face_detector_model-shard1"
        Url = "https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/weights/tiny_face_detector_model-shard1"
    },
    @{
        Name = "face_expression_model-weights_manifest.json"
        Url = "https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/weights/face_expression_model-weights_manifest.json"
    },
    @{
        Name = "face_expression_model-shard1"
        Url = "https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master/weights/face_expression_model-shard1"
    }
)

foreach ($modelFile in $modelFiles) {
    $filepath = Join-Path $modelsDir $modelFile.Name
    $url = $modelFile.Url
    
    Write-Host "Downloading $($modelFile.Name)..." -ForegroundColor Yellow
    
    try {
        $ProgressPreference = 'SilentlyContinue'
        Invoke-WebRequest -Uri $url -OutFile $filepath -UseBasicParsing
        $fileSize = (Get-Item $filepath).Length / 1KB
        Write-Host "  ✓ Downloaded $([math]::Round($fileSize, 1)) KB" -ForegroundColor Green
    }
    catch {
        Write-Host "  ✗ Error downloading $($modelFile.Name): $_" -ForegroundColor Red
        Write-Host ""
        Write-Host "Please download manually from:" -ForegroundColor Yellow
        Write-Host "https://github.com/justadudewhohacks/face-api.js-models/tree/master/weights" -ForegroundColor Cyan
        exit 1
    }
    
    Write-Host ""
}

Write-Host "✓ All models downloaded successfully!" -ForegroundColor Green
Write-Host ""
Write-Host "You can now run: npm run dev" -ForegroundColor Cyan
