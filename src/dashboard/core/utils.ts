import { produce } from "immer";
// @ts-ignore
import { migrateToSets, getActiveSet } from "../../shared/utils/setUtils";
// @ts-ignore
import { DEFAULT_GLOBAL_MAPPINGS } from "../../shared/config/defaultConfig.js";
// @ts-ignore
import {
  getJsonFilePath,
  loadJsonFile,
  saveJsonFile,
  saveJsonFileSync,
} from "../../shared/json/jsonFileBase.js";

import { UserData, NwSet, UserConfig } from "../../types/userData";
import { ModuleIntrospectOk } from "../../types/moduleMethods";

interface Layer {
  name: string;
  methods: string[];
}

const getMethodsByLayer = (
  module: ModuleIntrospectOk | null,
  moduleBase: string[],
  threeBase: string[]
): Layer[] => {
  if (!module || !module.methods) return [];

  const layers: Layer[] = [];
  const allModuleMethods = module.methods.map((m) => m.name);

  const baseMethodsInModule = allModuleMethods.filter((name) =>
    moduleBase.includes(name)
  );
  if (baseMethodsInModule.length > 0) {
    layers.push({
      name: "Base",
      methods: baseMethodsInModule,
    });
  }

  const threeBaseMethodsOnly = threeBase.filter(
    (name) => !moduleBase.includes(name)
  );
  const threeMethodsInModule = allModuleMethods.filter((name) =>
    threeBaseMethodsOnly.includes(name)
  );
  if (threeMethodsInModule.length > 0) {
    layers.push({
      name: "Three.js Base",
      methods: threeMethodsInModule,
    });
  }

  const allBaseMethods = [...moduleBase, ...threeBase];
  const moduleMethods = allModuleMethods.filter(
    (name) => !allBaseMethods.includes(name)
  );
  if (moduleMethods.length > 0) {
    layers.push({
      name: module.name,
      methods: moduleMethods,
    });
  }

  return layers;
};

const getMethodCode = (
  moduleName: string,
  methodName: string
): { code: string | null; filePath: string | null } => {
  try {
    const bridge = (globalThis as any).nwWrldBridge;
    if (
      !bridge ||
      !bridge.app ||
      typeof bridge.app.getMethodCode !== "function"
    ) {
      return { code: null, filePath: null };
    }
    const res = bridge.app.getMethodCode(moduleName, methodName);
    return {
      code: res?.code || null,
      filePath: res?.filePath || null,
    };
  } catch (error) {
    console.error("Error extracting method code:", error);
    return { code: null, filePath: null };
  }
};

const updateUserData = (
  setUserData: (fn: (prev: UserData) => UserData) => void,
  updater: (draft: UserData) => void
) => {
  setUserData((prev: UserData) =>
    produce(prev, (draft: UserData) => {
      updater(draft);
    })
  );
};

const getUserDataPath = (): string => {
  return getJsonFilePath("userData.json");
};

const loadUserData = async (): Promise<UserData> => {
  const defaultData: UserData & { _isDefaultData?: boolean } = {
    config: {
      input: {
        type: "midi",
        trackSelectionChannel: 0,
        methodTriggerChannel: 1,
        velocitySensitive: true,
        port: 0
      },
      trackMappings: DEFAULT_GLOBAL_MAPPINGS.trackMappings,
      channelMappings: DEFAULT_GLOBAL_MAPPINGS.channelMappings,
      activeSetId: null,
      activeTrackId: null,
      sequencerMode: false,
      sequencerBpm: 120,
    },
    sets: [],
    _isDefaultData: true,
  };

  const parsedData = await loadJsonFile(
    "userData.json",
    defaultData,
    "Could not load userData.json, initializing with empty data."
  );

  const migratedData = migrateToSets(parsedData);

  if (!migratedData.config) {
    migratedData.config = {};
  }
  if (!Array.isArray(migratedData.sets)) {
    migratedData.sets = [];
  }

  if (!migratedData.config.trackMappings) {
    migratedData.config.trackMappings = DEFAULT_GLOBAL_MAPPINGS.trackMappings;
  }
  if (!migratedData.config.channelMappings) {
    migratedData.config.channelMappings =
      DEFAULT_GLOBAL_MAPPINGS.channelMappings;
  }

  migratedData._loadedSuccessfully = !Boolean(migratedData._isDefaultData);
  return migratedData as UserData;
};

const saveUserData = async (data: UserData & { _isDefaultData?: boolean; _loadedSuccessfully?: boolean }) => {
  if (data?._isDefaultData) {
    console.warn(
      "Skipping save: data is default empty data returned from loadUserData error. Not overwriting file."
    );
    return;
  }
  if (Array.isArray(data?.sets) && data.sets.length === 0) {
    console.warn(
      "Skipping save: data has empty sets array. Not overwriting file with empty data."
    );
    return;
  }
  try {
    const dataToSave = { ...data };
    delete dataToSave._isDefaultData;
    delete dataToSave._loadedSuccessfully;
    await saveJsonFile("userData.json", dataToSave);
  } catch (error) {
    console.error("Error writing userData to JSON file:", error);
  }
};

const saveUserDataSync = (data: UserData & { _isDefaultData?: boolean; _loadedSuccessfully?: boolean }) => {
  if (data?._isDefaultData) {
    console.warn(
      "Skipping save (sync): data is default empty data returned from loadUserData error. Not overwriting file."
    );
    return;
  }
  if (Array.isArray(data?.sets) && data.sets.length === 0) {
    console.warn(
      "Skipping save (sync): data has empty sets array. Not overwriting file with empty data."
    );
    return;
  }
  try {
    const dataToSave = { ...data };
    delete dataToSave._isDefaultData;
    delete dataToSave._loadedSuccessfully;
    saveJsonFileSync("userData.json", dataToSave);
  } catch (error) {
    console.error("Error writing userData to JSON file (sync):", error);
  }
};

const generateTrackNotes = (): string[] => {
  const channelNotes = [
    "G8",
    "F#8",
    "F8",
    "E8",
    "D#8",
    "D8",
    "C#8",
    "C8",
    "B7",
    "A#7",
    "A7",
    "G#7",
    "G7",
    "F#7",
    "F7",
    "E7",
  ];

  const noteNames = [
    "C",
    "C#",
    "D",
    "D#",
    "E",
    "F",
    "F#",
    "G",
    "G#",
    "A",
    "A#",
    "B",
  ];
  const octaves = [-1, 0, 1, 2];
  const standardNotes: string[] = [];
  octaves.forEach((oct) => {
    noteNames.forEach((n) => standardNotes.push(`${n}${oct}`));
  });

  return [...channelNotes, ...standardNotes];
};

const updateActiveSet = (
  setUserData: (fn: (prev: UserData) => UserData) => void,
  activeSetId: string,
  updater: (set: NwSet, draft: UserData) => void
) => {
  updateUserData(setUserData, (draft: UserData) => {
    const activeSet = getActiveSet(draft, activeSetId);
    if (!activeSet) return;
    updater(activeSet, draft);
  });
};

export {
  getMethodsByLayer,
  getMethodCode,
  updateUserData,
  getUserDataPath,
  loadUserData,
  saveUserData,
  saveUserDataSync,
  generateTrackNotes,
  updateActiveSet,
};