type AssetUrlImpl = (path: string) => string;
type ReadTextImpl = (path: string) => Promise<string | null>;
type NormalizeRelPath = (path: string) => string;

interface SdkHelpersOptions {
  assetUrlImpl?: AssetUrlImpl;
  readTextImpl?: ReadTextImpl;
  normalizeRelPath?: NormalizeRelPath;
}

interface SdkHelpers {
  assetUrl: (relPath: string) => string | null;
  readText: (relPath: string) => Promise<string | null>;
  loadJson: <T = any>(relPath: string) => Promise<T | null>;
}

export const createSdkHelpers = ({
  assetUrlImpl,
  readTextImpl,
  normalizeRelPath,
}: SdkHelpersOptions = {}): SdkHelpers => {
  const normalize = (relPath: string): string | null => {
    if (typeof normalizeRelPath === "function") {
      try {
        return normalizeRelPath(relPath);
      } catch {
        return null;
      }
    }
    return relPath;
  };

  const assetUrl = (relPath: string): string | null => {
    const safe = normalize(relPath);
    if (safe == null) return null;
    if (typeof assetUrlImpl !== "function") return null;
    try {
      return assetUrlImpl(safe);
    } catch {
      return null;
    }
  };

  const readText = async (relPath: string): Promise<string | null> => {
    const safe = normalize(relPath);
    if (safe == null) return null;
    if (typeof readTextImpl !== "function") return null;
    try {
      const res = await readTextImpl(safe);
      return typeof res === "string" ? res : null;
    } catch {
      return null;
    }
  };

  const loadJson = async <T = any>(relPath: string): Promise<T | null> => {
    try {
      const text = await readText(relPath);
      if (!text) return null;
      return JSON.parse(text) as T;
    } catch {
      return null;
    }
  };

  return { assetUrl, readText, loadJson };
};