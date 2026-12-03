import toNumber from '../src/toNumber.js';

describe('toNumber', () => {
  it('should convert a string to a number', () => {
    const result1 = toNumber('5');
    expect(result1).toBe(5);
    const result2 = toNumber('0');
    expect(result2).toBe(0);
    const result3 = toNumber('-5');
    expect(result3).toBe(-5);
    const result4 = toNumber('3.14');
    expect(result4).toBe(3.14);
    const result5 = toNumber('123.456');
    expect(result5).toBe(123.456);
  });

  it('should convert a string with spacesto a number', () => {
    const result1 = toNumber(' 5 ');
    expect(result1).toBe(5);
    const result2 = toNumber(' 1 2 3 ');
    expect(result2).toBe(123);
    });

  it('should return the same number if already a number', () => {
    const result1 = toNumber(5);
    expect(result1).toBe(5);
    const result2 = toNumber(0);
    expect(result2).toBe(0);
    const result3 = toNumber(-5);
    expect(result3).toBe(-5);
    const result4 = toNumber(3.14);
    expect(result4).toBe(3.14);
    const result5 = toNumber(-3.14);
    expect(result5).toBe(-3.14);
  });

  it('should return NaN for invalid input', () => {
    const result = toNumber('not a number');
    expect(result).toBeNaN();
  });

  it('should return NaN for null input', () => {
    const result = toNumber(null);
    expect(result).toBeNaN();
  });

  it('should return NaN for undefined input', () => {
    const result = toNumber(undefined);
    expect(result).toBeNaN();
  });

  it('should return minimum number when input is MIN_VALUE', () => {
    const result = toNumber(Number.MIN_VALUE);
    expect(result).toBe(Number.MIN_VALUE);
  });

  it('should return infinity when input is Infinity', () => {
    const result = toNumber(Infinity);
    expect(result).toBe(Infinity);
  });

  it('should change binary string to number', () => {
    const result = toNumber('0b1010');
    expect(result).toBe(10);
    const result2 = toNumber('0b1111');
    expect(result2).toBe(15);
    });
    
  it('should change octal string to number', () => {
    const result = toNumber('0o12');
    expect(result).toBe(10);
    const result2 = toNumber('0o17');
    expect(result2).toBe(15);
  });

  it('should return boolean values as numbers', () => {
    const result1 = toNumber(true);
    expect(result1).toBe(1);
    const result2 = toNumber(false);
    expect(result2).toBe(0);
  });

  it('should return NaN for an object input', () => {
    const result = toNumber({ key: 'value' });
    expect(result).toBeNaN();
  });

  it('should return NaN for an array input', () => {
    const result = toNumber([1, 2, 3]);
    expect(result).toBeNaN();
  });

  it('should return NaN for a function input', () => {
    const result = toNumber(() => {});
    expect(result).toBeNaN();
  });

  it('should return NaN for a symbol input', () => {
    const result = toNumber(Symbol('symbol'));
    expect(result).toBeNaN();
  });

  it('should return Nan for strings with non-numeric characters', () => {
    const result1 = toNumber('123abc');
    expect(result1).toBeNaN();
    const result2 = toNumber('abc123');
    expect(result2).toBeNaN();
  });

  it('should return number for binary string with leading zeros', () => {
    const result = toNumber('0b0001010');
    expect(result).toBe(10);
  });
});
