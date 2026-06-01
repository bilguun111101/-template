const { getDefaultConfig } = require("expo/metro-config");

const defaultConfig = getDefaultConfig(__dirname);

const config = {
  ...defaultConfig,
  // your custom settings here
};

module.exports = config;
