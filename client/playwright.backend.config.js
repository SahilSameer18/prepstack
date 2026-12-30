import config from './playwright.config.js';

// Public static reading needs no test database or product API server.
export default {
  ...config,
  testMatch: 'backend.spec.js',
  webServer: config.webServer.slice(1),
};
