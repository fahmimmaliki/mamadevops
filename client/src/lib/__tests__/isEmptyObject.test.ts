import isEmptyObject from '../isEmptyObject';

describe('isEmptyObject', () => {
  it('should return true for empty object', () => {
    expect(isEmptyObject({})).toBe(true);
  });

  it('should return false for non-empty object', () => {
    expect(isEmptyObject({ a: 1 })).toBe(false);
  });

  it('should return false for null', () => {
    expect(isEmptyObject(null)).toBe(false);
  });

  it('should return false for undefined', () => {
    expect(isEmptyObject(undefined)).toBe(false);
  });

  it('should return false for Date', () => {
    expect(isEmptyObject(new Date())).toBe(false);
  });

  it('should return false for array', () => {
    expect(isEmptyObject([])).toBe(false);
  });
});