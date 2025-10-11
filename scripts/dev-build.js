#!/usr/bin/env node

const { execSync } = require('child_process');
const path = require('path');

console.log('🚀 Building development client...');

try {
  // Set development environment
  process.env.APP_VARIANT = 'development';
  
  // Build for development
  console.log('📱 Building for iOS...');
  execSync('npx expo run:ios --device', { 
    stdio: 'inherit',
    cwd: path.resolve(__dirname, '..')
  });
  
} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
}
