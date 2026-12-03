import Difference from '../src/Difference.js';

describe('difference', () => {
  const array1 = [1, 2, 3, 4, 5];
  const array2 = [4, 5, 6, 7, 8];

  it('should return the difference between two arrays', () => {
    const result = Difference(array1, array2);
    expect(result).toEqual([1, 2, 3]);
  });

  it('should return an empty array when there is no difference', () => {
    const result = Difference(array1, [1, 2, 3, 4, 5]);
    expect(result).toEqual([]);
  });

  it('should return the original array when the second array is empty', () => {
    const result = Difference(array1, []);
    expect(result).toEqual(array1);
  });

  it('should throw an error when the first argument is not an array', () => {
    expect(() => {
      Difference('not an array', array2);
    }).toThrow();
  });

  it('should throw an error when the second argument is not an array', () => {
    expect(() => {
      Difference(array1, 'not an array');
    }).toThrow();
  });

  it('should return empty when first array is empty', () => {
    const result = Difference([], array2);
    expect(result).toEqual([]);
  });

  it('should return whole first array when all elements of second array are not in first array', () => {
    const result = Difference(array1, [6, 7, 8]);
    expect(result).toEqual(array1);
  });

  it('should return an empty array when both arrays have the same elements', () => {
    const result = Difference(array1, [1, 2, 3, 4, 5]);
    expect(result).toEqual([]);
  });

  it('should return the difference found in multiple arrays', () => {
    const array3 = [5, 6, 7];
    const result = Difference(array1, array2, array3);
    expect(result).toEqual([1, 2, 3]);
  });

  it('should store duplicate values in the first array', () => {
    const arrayWithDuplicates = [1, 2, 2, 3, 4, 5];
    const result = Difference(arrayWithDuplicates, array2);
    expect(result).toEqual([1, 2, 2, 3]);
  });

  it('should remove duplicate values that are present in the second array', () => {
    const arrayWithDuplicates = [1, 2, 2, 3, 4, 5];
    const arrayWithDuplicates2 = [2, 4, 5];
    const result = Difference(arrayWithDuplicates, arrayWithDuplicates2);
    expect(result).toEqual([1, 3]);
  });

  it('should compare correctly the NaN values', () => {
    const arrayWithNaN = [1, 2, NaN, 4, 5];
    const arrayWithNaN2 = [NaN, 4, 5];
    const result = Difference(arrayWithNaN, arrayWithNaN2);
    expect(result).toEqual([1, 2]);
  });

  it('should compare correctly the null values', () => {
    const arrayWithNull = [1, 2, null, 4, 5];
    const arrayWithNull2 = [null, 4, 5];
    const result = Difference(arrayWithNull, arrayWithNull2);
    expect(result).toEqual([1, 2]);
  });

  it('should compare correctly the undefined values', () => {
    const arrayWithUndefined = [1, 2, undefined, 4, 5];
    const arrayWithUndefined2 = [undefined, 4, 5];
    const result = Difference(arrayWithUndefined, arrayWithUndefined2);
    expect(result).toEqual([1, 2]);
  });
  
});

