import { buildMethodOptions, parseMatrixOptions } from './methodOptions';

describe('buildMethodOptions', () => {
  it('should return empty object for empty input', () => {
    expect(buildMethodOptions([])).toEqual({});
    expect(buildMethodOptions(null)).toEqual({});
  });

  it('should pass through simple values', () => {
    const input = [{ name: 'foo', value: 'bar' }, { name: 'baz', value: 123 }];
    expect(buildMethodOptions(input)).toEqual({ foo: 'bar', baz: 123 });
  });

  it('should pick from randomValues', () => {
    const input = [{ name: 'foo', randomValues: ['a', 'b', 'c'] }];
    const res = buildMethodOptions(input);
    expect(['a', 'b', 'c']).toContain(res.foo);
  });

  it('should handle randomRange integers', () => {
    const input = [{ name: 'foo', randomRange: [10, 12] }]; // Integers
    // Mock Math.random to deterministic?
    // Or just run multiple times
    for (let i = 0; i < 10; i++) {
      const res = buildMethodOptions(input);
      expect(Number.isInteger(res.foo)).toBe(true);
      expect(res.foo).toBeGreaterThanOrEqual(10);
      expect(res.foo).toBeLessThanOrEqual(12);
    }
  });

  it('should handle randomRange floats', () => {
    const input = [{ name: 'foo', randomRange: [0.5, 1.5] }];
    const res = buildMethodOptions(input);
    expect(res.foo).toBeGreaterThanOrEqual(0.5);
    expect(res.foo).toBeLessThanOrEqual(1.5);
    // Likely not an integer, but could be by chance.
  });

  it('should call onSwapRandomRange if min > max', () => {
    const onSwap = jest.fn();
    const input = [{ name: 'foo', randomRange: [10, 5] }];
    const res = buildMethodOptions(input, { onSwapRandomRange: onSwap });
    expect(onSwap).toHaveBeenCalledWith({ name: 'foo', min: 10, max: 5 });
    expect(res.foo).toBeGreaterThanOrEqual(5);
    expect(res.foo).toBeLessThanOrEqual(10);
  });

  it('should call onInvalidRandomRange if types are bad', () => {
    const onInvalid = jest.fn();
    const input = [{ name: 'foo', value: 'default', randomRange: ['a', 10] }];
    const res = buildMethodOptions(input, { onInvalidRandomRange: onInvalid });
    expect(onInvalid).toHaveBeenCalled();
    expect(res.foo).toBe('default');
  });

  it('should use noRepeatCache for randomValues', () => {
    const cache = new Map();
    const input = [{ name: 'foo', randomValues: [1, 2] }];
    const options = { noRepeatCache: cache, noRepeatKeyPrefix: 'test' };

    // Force random to pick same if possible?
    // The logic: if last exists and rv.length > 1, filter out last.
    
    // First run
    const res1 = buildMethodOptions(input, options);
    const val1 = res1.foo;
    
    expect(cache.has('test:foo:rv')).toBe(true);
    expect(cache.get('test:foo:rv')).toBe(val1);

    // Second run
    // Since only 2 values, and one is cached, it MUST pick the other.
    const res2 = buildMethodOptions(input, options);
    const val2 = res2.foo;
    
    expect(val1).not.toBe(val2);
    expect(cache.get('test:foo:rv')).toBe(val2);
  });
});

describe('parseMatrixOptions', () => {
  it('should use default values', () => {
    expect(parseMatrixOptions([])).toEqual({
      rows: 1, cols: 1, excludedCells: [], border: false
    });
  });

  it('should parse array format', () => {
    const input = [
      { name: 'matrix', value: [2, 3] },
      { name: 'border', value: true }
    ];
    // parseMatrixOptions calls buildMethodOptions first.
    // Wait, parseMatrixOptions takes methodOptions (the array of options).
    // And it expects `buildMethodOptions` result to have `matrix` and `border`.
    // So the input must define `matrix` and `border` options.
    
    // In current implementation:
    // const options = buildMethodOptions(methodOptions);
    // const m = options.matrix;
    // So the input array must have entries for 'matrix' and 'border'.
    
    // Wait, buildMethodOptions uses `value` if no random.
    // So:
    // [{ name: 'matrix', value: [2, 3] }]
    
    expect(parseMatrixOptions(input)).toEqual({
      rows: 2, cols: 3, excludedCells: [], border: true
    });
  });

  it('should parse object format', () => {
    const input = [
      { name: 'matrix', value: { rows: 4, cols: 5, excludedCells: [1] } }
    ];
    expect(parseMatrixOptions(input)).toEqual({
      rows: 4, cols: 5, excludedCells: [1], border: false
    });
  });

  it('should clamp values', () => {
    const input = [
      { name: 'matrix', value: [10, 0] }
    ];
    // 10 -> 5, 0 -> 1
    expect(parseMatrixOptions(input)).toEqual({
      rows: 5, cols: 1, excludedCells: [], border: false
    });
  });
});
