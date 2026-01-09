import {
  loadJsonFile,
  saveJsonFile,
  saveJsonFileSync,
} from "./jsonFileBase";
import { RecordingData, Recording, SequencerData } from "../../types/recording";
import { TrackId } from "../../types/userData";

export const loadRecordingData = async (): Promise<Record<TrackId, Recording>> => {
  const data = await loadJsonFile<RecordingData>(
    "recordingData.json",
    { recordings: {} },
    "Could not load recordingData.json, initializing with empty data."
  );
  return data.recordings || {};
};

export const saveRecordingData = (recordings: Record<TrackId, Recording>): Promise<void> =>
  saveJsonFile("recordingData.json", { recordings });

export const saveRecordingDataSync = (recordings: Record<TrackId, Recording>): void =>
  saveJsonFileSync("recordingData.json", { recordings });

export const getRecordingForTrack = (
  recordings: Record<TrackId, Recording>,
  trackId: TrackId
): Recording => {
  return recordings[trackId] || { channels: [] };
};

export const setRecordingForTrack = (
  recordings: Record<TrackId, Recording>,
  trackId: TrackId,
  recording: Recording
): Record<TrackId, Recording> => {
  return {
    ...recordings,
    [trackId]: recording,
  };
};

export const getSequencerForTrack = (
  recordings: Record<TrackId, Recording>,
  trackId: TrackId
): SequencerData => {
  return recordings[trackId]?.sequencer || { bpm: 120, pattern: {} };
};

export const setSequencerForTrack = (
  recordings: Record<TrackId, Recording>,
  trackId: TrackId,
  sequencer: SequencerData
): Record<TrackId, Recording> => {
  return {
    ...recordings,
    [trackId]: {
      ...(recordings[trackId] || { channels: [] }),
      sequencer,
    },
  };
};

export const deleteRecordingsForTracks = (
  recordings: Record<TrackId, Recording>,
  trackIds: TrackId[]
): Record<TrackId, Recording> => {
  const updated = { ...recordings };
  trackIds.forEach((trackId) => {
    delete updated[trackId];
  });
  return updated;
};