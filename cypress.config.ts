import { defineConfig } from "cypress";

export default defineConfig({
  projectId: "arn15w",

  component: {
    devServer: {
      framework: "react",
      bundler: "webpack",
    },
  },

  e2e: {
    baseUrl: 'http://localhost:8081',
    defaultCommandTimeout: 10000,
    pageLoadTimeout: 60000,
    requestTimeout: 15000,
    setupNodeEvents(on, config) {
      return config;
    },
  },
});