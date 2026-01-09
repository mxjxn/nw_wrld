import {
  loadJsonFile,
  loadJsonFileSync,
  saveJsonFile,
  saveJsonFileSync,
} from "./jsonFileBase";
import { AppState } from "../../types/appState";

const DEFAULT_APP_STATE: AppState = {
  activeTrackId: null,
  activeSetId: null,
  sequencerMuted: false,
  workspacePath: null,
};

export const loadAppState = (): Promise<AppState> =>
  loadJsonFile<AppState>(
    "appState.json",
    DEFAULT_APP_STATE,
    "Could not load appState.json, initializing with defaults."
  );

export const saveAppState = (state: AppState): Promise<void> => saveJsonFile("appState.json", state);

export const saveAppStateSync = (state: AppState): void =>
  saveJsonFileSync("appState.json", state);

export const loadAppStateSync = (): AppState =>
  loadJsonFileSync<AppState>(
    "appState.json",
    DEFAULT_APP_STATE,
    "Could not load appState.json, initializing with defaults."
  );