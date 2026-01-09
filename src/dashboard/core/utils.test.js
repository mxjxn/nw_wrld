import { generateTrackNotes, getMethodsByLayer } from './utils';

// Mock dependencies
jest.mock('../../shared/utils/setUtils', () => ({
  migrateToSets: jest.fn(data => data),
  getActiveSet: jest.fn(),
}));

jest.mock('../../shared/config/defaultConfig.js', () => ({
  DEFAULT_GLOBAL_MAPPINGS: {
    trackMappings: {},
    channelMappings: {},
  },
}));

jest.mock('../../shared/json/jsonFileBase.js', () => ({
  getJsonFilePath: jest.fn(),
  loadJsonFile: jest.fn(),
  saveJsonFile: jest.fn(),
  saveJsonFileSync: jest.fn(),
}));

describe('generateTrackNotes', () => {
  it('should generate the correct number of notes', () => {
    const notes = generateTrackNotes();
    // 16 channel notes + (12 notes * 4 octaves) = 16 + 48 = 64
    expect(notes.length).toBe(64);
  });

  it('should contain specific notes', () => {
    const notes = generateTrackNotes();
    expect(notes).toContain('C0');
    expect(notes).toContain('G8');
  });
});

describe('getMethodsByLayer', () => {
  const mockModuleBase = ['init', 'update'];
  const mockThreeBase = ['render'];
  
  it('should return empty array if module is null', () => {
    expect(getMethodsByLayer(null, mockModuleBase, mockThreeBase)).toEqual([]);
  });

  it('should categorize methods correctly', () => {
    const mockModule = {
      name: 'TestModule',
      methods: [
        { name: 'init' },      // Base
        { name: 'render' },    // Three Base
        { name: 'customOne' }  // Module specific
      ]
    };

    const layers = getMethodsByLayer(mockModule, mockModuleBase, mockThreeBase);
    
    expect(layers).toHaveLength(3);
    
    const baseLayer = layers.find(l => l.name === 'Base');
    expect(baseLayer.methods).toContain('init');
    
    const threeLayer = layers.find(l => l.name === 'Three.js Base');
    expect(threeLayer.methods).toContain('render');
    
    const moduleLayer = layers.find(l => l.name === 'TestModule');
    expect(moduleLayer.methods).toContain('customOne');
  });
});
