module.exports = {
  preset: "jest-expo",
  testEnvironment: "jsdom",
  transform: {
    "^.+\\.(js|jsx|ts|tsx)$": "babel-jest",
  },
  transformIgnorePatterns: [
    "node_modules/(?!(jest-)?react-native" +
      "|@react-native" +
      "|react-clone-referenced-element" +
      "|@react-navigation" +
      "|expo(nent)?|@expo(nent)?/.*" +
      "|expo-modules-core" +
      "|unimodules-*|native-base" +
      "|react-native-svg" +
      ")"
  ],
  setupFilesAfterEnv: ["@testing-library/jest-native/extend-expect"],
  moduleNameMapper: {
    "^@react-navigation/native$":
      "<rootDir>/Testes/mocks/@react-navigation/native.js",
    "\\.svg$": "<rootDir>/Testes/mocks/fileMock.js"
  }
};