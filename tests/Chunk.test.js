import Chunk from '../src/Chunk.js';

describe('chunk', () => {
  it('should split an array into chunks of the specified size', () => {
    const array = [1, 2, 3, 4, 5];
    const chunkSize = 2;
    const result = Chunk(array, chunkSize);
    expect(result).toEqual([[1, 2], [3, 4], [5]]);
  });

  it('should return an empty array when the input array is empty', () => {
    const array = [];
    const chunkSize = 3;
    const result = Chunk(array, chunkSize);
    expect(result).toEqual([]);
  });

  it('should return the original array as a single chunk when the chunk size is greater than the array length', () => {
    const array = [1, 2, 3];
    const chunkSize = 5;
    const result = Chunk(array, chunkSize);
    expect(result).toEqual([[1, 2, 3]]);
  });

  it('should return an empty array when the chunk size is zero', () => {
    const array = [1, 2, 3];
    const chunkSize = 0;
    const result = Chunk(array, chunkSize);
    expect(result).toEqual([]);
  });

  it('should handle chunking an array with a single element', () => {
    const array = [1];
    const chunkSize = 1;
    const result = Chunk(array, chunkSize);
    expect(result).toEqual([[1]]);
  });

  it('should handle chunking an array with multiple elements and a chunk size of 1', () => {
    const array = [1, 2, 3, 4];
    const chunkSize = 1;
    const result = Chunk(array, chunkSize);
    expect(result).toEqual([[1], [2], [3], [4]]);
  });   

  it('should handle chunking an array with multiple elements and a chunk size equal to the array length', () => {
    const array = [1, 2, 3, 4];
    const chunkSize = 4;
    const result = Chunk(array, chunkSize);
    expect(result).toEqual([[1, 2, 3, 4]]);
  });

  it('should handle chunking an array with multiple elements and a chunk size greater than the array length', () => {
    const array = [1, 2, 3, 4];
    const chunkSize = 5;
    const result = Chunk(array, chunkSize);
    expect(result).toEqual([[1, 2, 3, 4]]);
  });

  it('should handle chunking array when the array includes null values', () => {
    const array = [1, null, 3, null, 5];
    const chunkSize = 2;
    const result = Chunk(array, chunkSize);
    expect(result).toEqual([[1, null], [3, null], [5]]);
  });

  it('should handle chunking array when the array includes undefined values', () => {
    const array = [1, undefined, 3, undefined, 5];
    const chunkSize = 2;
    const result = Chunk(array, chunkSize);
    expect(result).toEqual([[1, undefined], [3, undefined], [5]]);
  });

  it('should handle chunking array when the array includes mixed data types', () => {
    const array = [1, 'two', 3, true, null];
    const chunkSize = 2;
    const result = Chunk(array, chunkSize);
    expect(result).toEqual([[1, 'two'], [3, true], [null]]);
  });

  it('should return an empty array when the chunk size is negative', () => {
    const array = [1, 2, 3, 4, 5];
    const chunkSize = -2;
    const result = Chunk(array, chunkSize);
    expect(result).toEqual([]);
  });

  it('should use the default chunk size of 1 when the chunk size is not provided', () => {
    const array = [1, 2, 3, 4, 5];
    const result = Chunk(array);
    expect(result).toEqual([[1], [2], [3], [4], [5]]);
  });

  it('should use convert decimal chunk size to number', () => {
    const array = [1, 2, 3, 4, 5];
    const chunkSize = 2.5;
    const result = Chunk(array, chunkSize);
    expect(result).toEqual([[1, 2], [3, 4], [5]]);
  });   

});