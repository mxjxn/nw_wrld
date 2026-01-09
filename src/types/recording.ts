import { TrackId } from "./userData";

export interface SequencerData {
  bpm: number;
  pattern: Record<string, any>;
}

export interface Recording {
  channels: any[];
  sequencer?: SequencerData;
}

export interface RecordingData {
  recordings: Record<TrackId, Recording>;
}
