import { UserData, NwSet, Track } from "../../types/userData";

export const getActiveSet = (
  userData: UserData | null,
  activeSetId: string | null
): NwSet | null => {
  if (
    !userData ||
    !Array.isArray(userData.sets) ||
    userData.sets.length === 0
  ) {
    return null;
  }

  if (activeSetId) {
    const activeSet = userData.sets.find((set) => set.id === activeSetId);
    if (activeSet) {
      return activeSet;
    }
  }

  return userData.sets[0];
};

export const getActiveSetTracks = (
  userData: UserData,
  activeSetId: string | null
): Track[] => {
  const activeSet = getActiveSet(userData, activeSetId);
  return activeSet?.tracks || [];
};

export const migrateToSets = (userData: any): any => {
  if (!userData) {
    return {
      config: {},
      sets: [],
    };
  }

  if (Array.isArray(userData.sets)) {
    return userData;
  }

  if (Array.isArray(userData.tracks)) {
    const migratedData = {
      ...userData,
      config: {
        ...userData.config,
        activeSetId: "set_1",
      },
      sets: [
        {
          id: "set_1",
          name: "Set 1",
          tracks: userData.tracks,
        },
      ],
    };
    delete migratedData.tracks;
    return migratedData;
  }

  return {
    ...userData,
    config: {
      ...userData.config,
      activeSetId: null,
    },
    sets: [],
  };
};