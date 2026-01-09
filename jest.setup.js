import '@testing-library/jest-dom';

// Mock for globalThis.nwWrldBridge
globalThis.nwWrldBridge = {
  app: {
    getMethodCode: jest.fn(),
  },
};
