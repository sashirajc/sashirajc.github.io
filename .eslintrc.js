module.exports = {
  settings: {
    react: {
      version: "detect",
    },
  },
  env: {
    browser: true,
    node: true,
    es6: true,
  },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
  ],
  rules: {
    "react/prop-types": "off",
    "react/display-name": "off",
  },
}
