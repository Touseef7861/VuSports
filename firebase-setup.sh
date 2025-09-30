#!/bin/bash

# VU Sports Firebase Setup Script
echo "🔥 VU Sports Firebase Setup"
echo "=============================="

echo ""
echo "📋 Pre-setup Checklist:"
echo "1. ✅ Firebase project created at https://console.firebase.google.com/"
echo "2. ✅ Authentication enabled (Email/Password)"
echo "3. ✅ Firestore Database created"
echo "4. ✅ Storage enabled"
echo "5. ✅ Android app added to Firebase project"
echo ""

echo "📁 Required Files:"
echo "- android/app/google-services.json (from Firebase Console)"
echo "- ios/VUSports/GoogleService-Info.plist (for iOS, when ready)"
echo ""

echo "🔧 Configuration Steps:"
echo "1. Download google-services.json from Firebase Console"
echo "2. Place it in: android/app/google-services.json"
echo "3. Replace the template file with your actual config"
echo ""

echo "🚀 Test Your Setup:"
echo "yarn android  # Run on Android device/emulator"
echo "Check console logs for Firebase connection status"
echo ""

echo "📚 For detailed instructions, see: FIREBASE_SETUP.md"
echo ""

echo "⚠️  Important:"
echo "- Never commit google-services.json to public repositories"
echo "- Use different Firebase projects for development and production"
echo "- Review security rules before deploying"
echo ""

echo "🎯 Your VU Sports app package name: com.vusports"
echo "Use this when adding Android app in Firebase Console"
echo ""

echo "Need help? Check the FIREBASE_SETUP.md file for complete instructions!"