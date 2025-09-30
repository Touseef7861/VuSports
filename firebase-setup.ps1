# VU Sports Firebase Setup Script for Windows PowerShell

Write-Host "🔥 VU Sports Firebase Setup" -ForegroundColor Cyan
Write-Host "==============================" -ForegroundColor Cyan
Write-Host ""

Write-Host "📋 Pre-setup Checklist:" -ForegroundColor Yellow
Write-Host "1. ✅ Firebase project created at https://console.firebase.google.com/" -ForegroundColor Green
Write-Host "2. ✅ Authentication enabled (Email/Password)" -ForegroundColor Green
Write-Host "3. ✅ Firestore Database created" -ForegroundColor Green
Write-Host "4. ✅ Storage enabled" -ForegroundColor Green
Write-Host "5. ✅ Android app added to Firebase project" -ForegroundColor Green
Write-Host ""

Write-Host "📁 Required Files:" -ForegroundColor Yellow
Write-Host "- android/app/google-services.json (from Firebase Console)" -ForegroundColor White
Write-Host "- ios/VUSports/GoogleService-Info.plist (for iOS, when ready)" -ForegroundColor White
Write-Host ""

Write-Host "🔧 Configuration Steps:" -ForegroundColor Yellow
Write-Host "1. Download google-services.json from Firebase Console" -ForegroundColor White
Write-Host "2. Place it in: android/app/google-services.json" -ForegroundColor White
Write-Host "3. Replace the template file with your actual config" -ForegroundColor White
Write-Host ""

Write-Host "🚀 Test Your Setup:" -ForegroundColor Yellow
Write-Host "yarn android  # Run on Android device/emulator" -ForegroundColor White
Write-Host "Check console logs for Firebase connection status" -ForegroundColor White
Write-Host ""

Write-Host "📚 For detailed instructions, see: FIREBASE_SETUP.md" -ForegroundColor Magenta
Write-Host ""

Write-Host "⚠️  Important:" -ForegroundColor Red
Write-Host "- Never commit google-services.json to public repositories" -ForegroundColor White
Write-Host "- Use different Firebase projects for development and production" -ForegroundColor White
Write-Host "- Review security rules before deploying" -ForegroundColor White
Write-Host ""

Write-Host "🎯 Your VU Sports app package name: com.vusports" -ForegroundColor Cyan
Write-Host "Use this when adding Android app in Firebase Console" -ForegroundColor White
Write-Host ""

Write-Host "Need help? Check the FIREBASE_SETUP.md file for complete instructions!" -ForegroundColor Green

# Check if google-services.json exists
$configFile = "android/app/google-services.json"
if (Test-Path $configFile) {
    if (Get-Content $configFile | Select-String "_comment") {
        Write-Host ""
        Write-Host "⚠️  Template file detected!" -ForegroundColor Red
        Write-Host "Please replace android/app/google-services.json with your actual Firebase config file" -ForegroundColor Yellow
    } else {
        Write-Host ""
        Write-Host "✅ google-services.json found!" -ForegroundColor Green
        Write-Host "Your Firebase configuration appears to be set up." -ForegroundColor Green
    }
} else {
    Write-Host ""
    Write-Host "❌ google-services.json not found!" -ForegroundColor Red
    Write-Host "Please download it from Firebase Console and place it in android/app/" -ForegroundColor Yellow
}