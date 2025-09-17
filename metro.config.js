const { getDefaultConfig } = require("expo/metro-config");

module.exports = (async () => {
  const config = await getDefaultConfig(__dirname);

  // Ensure .jsx is recognized
  config.resolver.sourceExts.push("jsx");

  // Force Metro to transpile react-native-maps
  config.resolver.blockList = config.resolver.blockList || [];
  config.resolver.unstable_enablePackageExports = true;

  return config;
})();
