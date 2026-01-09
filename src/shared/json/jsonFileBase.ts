import { NwWrldAppBridge } from "../../types/bridge";

const getBridge = (): NwWrldAppBridge | undefined => (globalThis as any).nwWrldAppBridge;

export const getJsonDir = (): string | null => null;

export const getJsonFilePath = (filename: string): string => filename;

export const loadJsonFile = async <T>(
  filename: string,
  defaultValue: T,
  warningMsg?: string
): Promise<T> => {
  const bridge = getBridge();
  if (!bridge || !bridge.json || typeof bridge.json.read !== "function") {
    if (warningMsg) console.warn(warningMsg);
    return defaultValue;
  }
  try {
    return await bridge.json.read<T>(filename, defaultValue);
  } catch (e) {
    if (warningMsg) console.warn(warningMsg, e);
    return defaultValue;
  }
};

export const loadJsonFileSync = <T>(
  filename: string,
  defaultValue: T,
  errorMsg?: string
): T => {
  const bridge = getBridge();
  if (!bridge || !bridge.json || typeof bridge.json.readSync !== "function") {
    if (errorMsg) console.error(errorMsg);
    return defaultValue;
  }
  try {
    return bridge.json.readSync<T>(filename, defaultValue);
  } catch (e) {
    if (errorMsg) console.error(errorMsg, e);
    return defaultValue;
  }
};

export const saveJsonFile = async (filename: string, data: any): Promise<void> => {
  const bridge = getBridge();
  if (!bridge || !bridge.json || typeof bridge.json.write !== "function") {
    console.error(`Refusing to write ${filename}: json bridge is unavailable.`);
    return;
  }
  const res = (await bridge.json.write(filename, data)) as { ok?: boolean; reason?: string } | undefined;
  if (res && res.ok === false) {
    console.error(
      `Refusing to write ${filename}: project folder is not available (${res.reason}).`
    );
  }
};

export const saveJsonFileSync = (filename: string, data: any): void => {
  const bridge = getBridge();
  if (!bridge || !bridge.json || typeof bridge.json.writeSync !== "function") {
    console.error(
      `Refusing to write ${filename} (sync): json bridge is unavailable.`
    );
    return;
  }
  const res = bridge.json.writeSync(filename, data) as { ok?: boolean; reason?: string } | undefined;
  if (res && res.ok === false) {
    console.error(
      `Refusing to write ${filename} (sync): project folder is not available (${res.reason}).`
    );
  }
};