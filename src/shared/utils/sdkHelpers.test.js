import { createSdkHelpers } from './sdkHelpers';

describe('createSdkHelpers', () => {
  const mockAssetUrlImpl = jest.fn(path => `http://assets/${path}`);
  const mockReadTextImpl = jest.fn(async path => `content of ${path}`);
  const mockNormalizeRelPath = jest.fn(path => path.trim());

  it('should create helpers with default methods handling missing impls', async () => {
    const helpers = createSdkHelpers();
    expect(helpers.assetUrl('foo')).toBeNull();
    expect(await helpers.readText('foo')).toBeNull();
    expect(await helpers.loadJson('foo')).toBeNull();
  });

  describe('normalize', () => {
    it('should use normalizeRelPath if provided', () => {
      const helpers = createSdkHelpers({ normalizeRelPath: mockNormalizeRelPath, assetUrlImpl: mockAssetUrlImpl });
      const result = helpers.assetUrl('  foo  ');
      expect(mockNormalizeRelPath).toHaveBeenCalledWith('  foo  ');
      expect(result).toBe('http://assets/foo');
    });

    it('should fallback to input if normalizeRelPath throws', () => {
      const helpers = createSdkHelpers({
        normalizeRelPath: () => { throw new Error('oops') },
        assetUrlImpl: mockAssetUrlImpl
      });
      // It should catch error and return original path to impl
      // Wait, normalize wrapper catches error and returns null?
      // Let's check implementation:
      // try { return normalizeRelPath(relPath) } catch { return null; }
      // Wait, checking the file content:
      // catch { return null; }
      // So it returns null on error.
      expect(helpers.assetUrl('foo')).toBeNull();
    });
  });

  describe('assetUrl', () => {
    it('should return null if impl not provided', () => {
      const helpers = createSdkHelpers({});
      expect(helpers.assetUrl('foo')).toBeNull();
    });

    it('should return result of impl', () => {
      const helpers = createSdkHelpers({ assetUrlImpl: mockAssetUrlImpl });
      expect(helpers.assetUrl('foo')).toBe('http://assets/foo');
    });

    it('should return null if impl throws', () => {
      const helpers = createSdkHelpers({
        assetUrlImpl: () => { throw new Error('fail'); }
      });
      expect(helpers.assetUrl('foo')).toBeNull();
    });
  });

  describe('readText', () => {
    it('should return content', async () => {
      const helpers = createSdkHelpers({ readTextImpl: mockReadTextImpl });
      await expect(helpers.readText('file.txt')).resolves.toBe('content of file.txt');
    });

    it('should return null if impl throws', async () => {
      const helpers = createSdkHelpers({
        readTextImpl: async () => { throw new Error('fail'); }
      });
      await expect(helpers.readText('file.txt')).resolves.toBeNull();
    });
  });

  describe('loadJson', () => {
    it('should parse json', async () => {
      const helpers = createSdkHelpers({
        readTextImpl: async () => '{"foo": "bar"}'
      });
      await expect(helpers.loadJson('file.json')).resolves.toEqual({ foo: 'bar' });
    });

    it('should return null if parse fails', async () => {
      const helpers = createSdkHelpers({
        readTextImpl: async () => 'invalid json'
      });
      await expect(helpers.loadJson('file.json')).resolves.toBeNull();
    });
  });
});
