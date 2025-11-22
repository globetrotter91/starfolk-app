import { beforeAll } from 'vitest';
/* eslint-disable no-undef */
// Mock CSS imports for tests
beforeAll(() => {
  global.CSS = {
    supports: () => false,
  };
});
