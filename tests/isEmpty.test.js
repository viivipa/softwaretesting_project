import isEmpty from '../src/isEmpty.js';

describe('isEmpty', () => {
  it('should return true for an empty array', () => {
    expect(isEmpty([])).toBe(true);
  });

  it('should return false for a non-empty array', () => {
    expect(isEmpty([1, 2, 3])).toBe(false);
  });

  it('should return true for an empty object', () => {
    expect(isEmpty({})).toBe(true);
  });

  it('should return false for a non-empty object', () => {
    expect(isEmpty({ key: 'value' })).toBe(false);
  });
  
  it('should return true for an empty string', () => {
    expect(isEmpty('')).toBe(true);
  });

  it('should return false for a non-empty string', () => {
    expect(isEmpty('hello')).toBe(false);
  });

  it('should return true for null', () => {
    expect(isEmpty(null)).toBe(true);
  });

  it('should return true for undefined', () => {
    expect(isEmpty(undefined)).toBe(true);
  });

  it('should return true for an empty Map', () => {
    expect(isEmpty(new Map())).toBe(true);
  });

  it('should return false for a non-empty Map', () => {
    const map = new Map();
    map.set('key', 'value');
    expect(isEmpty(map)).toBe(false);
  });

  it('should return true for an empty Set', () => {
    expect(isEmpty(new Set())).toBe(true);
  });

  it('should return false for a non-empty Set', () => {
    const set = new Set();
    set.add(1);
    expect(isEmpty(set)).toBe(false);
  });

  it('should return true for "true"', () => {
    expect(isEmpty(true)).toBe(true);
  });

  it('should return true for "false"', () => {
    expect(isEmpty(false)).toBe(true);
  });

  it('should return true for a number', () => {
    expect(isEmpty(42)).toBe(true);
  });

  it('should return true for a symbol', () => {
    expect(isEmpty(Symbol('symbol'))).toBe(true);
  });

  it('should return true for empty arguments object', () => {
    function testFunction() {
      expect(isEmpty(arguments)).toBe(true);
    }
    testFunction();
  });
  
  it('should return false for non-empty arguments object', () => {
    function testFunction() {
      expect(isEmpty(arguments)).toBe(false);
    }
    testFunction(1, 2, 3);
  });

  it('should return true for an empty buffer', () => {
    const buffer = Buffer.alloc(0);
    expect(isEmpty(buffer)).toBe(true);
  });

  it('should return false for a non-empty buffer', () => {
    const buffer = Buffer.from('hello');
    expect(isEmpty(buffer)).toBe(false);
  });
});