import { getProjectDir } from './projectDir';

describe('getProjectDir', () => {
  const originalNwWrldBridge = globalThis.nwWrldBridge;
  const originalNwWrldSdk = globalThis.nwWrldSdk;

  beforeEach(() => {
    // Clear globals before each test
    delete globalThis.nwWrldBridge;
    delete globalThis.nwWrldSdk;
  });

  afterAll(() => {
    // Restore globals
    globalThis.nwWrldBridge = originalNwWrldBridge;
    globalThis.nwWrldSdk = originalNwWrldSdk;
  });

  it('should return null if neither bridge nor sdk exists', () => {
    expect(getProjectDir()).toBeNull();
  });

  it('should prefer SDK if available', () => {
    globalThis.nwWrldSdk = {
      getWorkspaceDir: jest.fn().mockReturnValue('/sdk/path')
    };
    globalThis.nwWrldBridge = {
      project: {
        getDir: jest.fn().mockReturnValue('/bridge/path')
      }
    };

    expect(getProjectDir()).toBe('/sdk/path');
    expect(globalThis.nwWrldSdk.getWorkspaceDir).toHaveBeenCalled();
    expect(globalThis.nwWrldBridge.project.getDir).not.toHaveBeenCalled();
  });

  it('should fallback to bridge if SDK is missing', () => {
    globalThis.nwWrldBridge = {
      project: {
        getDir: jest.fn().mockReturnValue('/bridge/path')
      }
    };

    expect(getProjectDir()).toBe('/bridge/path');
  });

  it('should return null if bridge exists but getDir is missing', () => {
    globalThis.nwWrldBridge = {
      project: {}
    };
    expect(getProjectDir()).toBeNull();
  });
});
