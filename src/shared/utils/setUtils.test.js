import { getActiveSet, getActiveSetTracks, migrateToSets } from './setUtils';

describe('setUtils', () => {
  const mockSet1 = { id: 'set_1', name: 'Set 1', tracks: [{ id: 1 }] };
  const mockSet2 = { id: 'set_2', name: 'Set 2', tracks: [{ id: 2 }] };
  
  const mockUserData = {
    config: {},
    sets: [mockSet1, mockSet2]
  };

  describe('getActiveSet', () => {
    it('should return null if userData is invalid', () => {
      expect(getActiveSet(null, null)).toBeNull();
      expect(getActiveSet({}, null)).toBeNull();
      expect(getActiveSet({ sets: [] }, null)).toBeNull();
    });

    it('should return the requested set by ID', () => {
      expect(getActiveSet(mockUserData, 'set_2')).toEqual(mockSet2);
    });

    it('should return the first set if ID not found', () => {
      expect(getActiveSet(mockUserData, 'non_existent')).toEqual(mockSet1);
    });

    it('should return the first set if no ID provided', () => {
      expect(getActiveSet(mockUserData, null)).toEqual(mockSet1);
    });
  });

  describe('getActiveSetTracks', () => {
    it('should return tracks for active set', () => {
      expect(getActiveSetTracks(mockUserData, 'set_1')).toEqual(mockSet1.tracks);
    });

    it('should return empty array if no set found', () => {
      expect(getActiveSetTracks({}, 'set_1')).toEqual([]);
    });
  });

  describe('migrateToSets', () => {
    it('should return empty structure if input is null', () => {
      const res = migrateToSets(null);
      expect(res.sets).toEqual([]);
      expect(res.config).toEqual({});
    });

    it('should return as is if already has sets', () => {
      expect(migrateToSets(mockUserData)).toBe(mockUserData);
    });

    it('should migrate legacy format with root tracks', () => {
      const legacyData = {
        config: { foo: 'bar' },
        tracks: [{ id: 99 }]
      };
      const migrated = migrateToSets(legacyData);
      
      expect(migrated.tracks).toBeUndefined();
      expect(migrated.sets).toHaveLength(1);
      expect(migrated.sets[0].id).toBe('set_1');
      expect(migrated.sets[0].tracks[0].id).toBe(99);
      expect(migrated.config.activeSetId).toBe('set_1');
    });
  });
});