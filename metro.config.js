const { getDefaultConfig } = require('expo/metro-config');
const config = getDefaultConfig(__dirname);

// Firebase v11+ support
config.resolver.sourceExts.push('cjs');

// This forces Metro to use the correct module resolution for Firebase
config.resolver.unstable_enablePackageExports = false; 

module.exports = config;