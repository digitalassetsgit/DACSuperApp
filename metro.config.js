const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);
if (!config.resolver.assetExts.includes('svg')) config.resolver.assetExts.push('svg');

module.exports = withNativeWind(config, { input: './src/global.css' });
