#!/usr/bin/env node

const { execSync } = require('child_process');
const path = require('path');

console.log('🔍 Looking for Android debug keystore...');

// Common locations for debug keystore
const possibleLocations = [
  path.join(process.env.HOME, '.android', 'debug.keystore'),
  path.join(process.env.HOME, 'Library', 'Android', 'sdk', 'debug.keystore'),
  path.join(process.env.HOME, '.gradle', 'caches', 'debug.keystore'),
  './android/app/debug.keystore',
  './debug.keystore'
];

let keystoreFound = false;

for (const location of possibleLocations) {
  try {
    console.log(`Checking: ${location}`);
    const result = execSync(`keytool -list -v -keystore "${location}" -alias androiddebugkey -storepass android -keypass android`, { 
      encoding: 'utf8',
      stdio: 'pipe'
    });
    
    console.log('✅ Found keystore at:', location);
    console.log('\n📋 SHA-1 Fingerprint:');
    
    // Extract SHA-1 from output
    const sha1Match = result.match(/SHA1: ([A-F0-9:]+)/i);
    if (sha1Match) {
      console.log(sha1Match[1]);
      keystoreFound = true;
      break;
    }
  } catch (error) {
    // Keystore not found at this location, continue
  }
}

if (!keystoreFound) {
  console.log('\n❌ Debug keystore not found in common locations.');
  console.log('\n🔧 Alternative solutions:');
  console.log('1. Use Android Studio to generate a keystore');
  console.log('2. Create a new debug keystore manually');
  console.log('3. Use Expo\'s managed workflow (no SHA-1 needed)');
  
  console.log('\n📝 To create a new debug keystore:');
  console.log('keytool -genkey -v -keystore ~/.android/debug.keystore -alias androiddebugkey -keyalg RSA -keysize 2048 -validity 10000 -storepass android -keypass android');
}
