import { useMemo, useCallback } from "react";
import { Track, GlobalMappings, InputType } from "../../../types/userData";

export const useTrackSlots = (
  tracks: Track[],
  globalMappings: { trackMappings: GlobalMappings },
  inputType: InputType,
  excludeTrackId: number | null = null
) => {
  const usedSlots = useMemo(() => {
    return new Set(
      tracks
        .filter((t) => !excludeTrackId || t.id !== excludeTrackId)
        .map((t) => t.trackSlot)
        .filter((slot): slot is number => !!slot)
    );
  }, [tracks, excludeTrackId]);

  const availableSlots = useMemo(() => {
    const slots: number[] = [];
    for (let i = 1; i <= 10; i++) {
      if (!usedSlots.has(i)) {
        slots.push(i);
      }
    }
    return slots;
  }, [usedSlots]);

  const getTrigger = useCallback(
    (slot: number) => {
      // @ts-ignore
      return globalMappings?.trackMappings?.[inputType]?.[slot] || "";
    },
    [globalMappings, inputType]
  );

  const isSlotAvailable = useCallback(
    (slot: number) => {
      return availableSlots.includes(slot);
    },
    [availableSlots]
  );

  return {
    usedSlots,
    availableSlots,
    getTrigger,
    isSlotAvailable,
  };
};
