/*
 * Copyright (c) 2018-2026 Porsche Informatik. All Rights Reserved.
 * This software is released under MIT license.
 * The full license information can be found in LICENSE in the root directory of this project.
 */
import { mergeXKeys, XKeySeries } from './merge-x-keys';

const toSeries = (...keyLists: string[][]): XKeySeries[] => keyLists.map(keys => ({ data: keys.map(x => ({ x })) }));

describe('mergeXKeys', () => {
  it('should return an empty list for no series', () => {
    expect(mergeXKeys([])).toEqual([]);
  });

  it('should ignore empty series', () => {
    expect(mergeXKeys(toSeries([], ['Jan', 'Feb'], []))).toEqual(['Jan', 'Feb']);
  });

  it('should keep the order of a single series', () => {
    expect(mergeXKeys(toSeries(['Jan', 'Feb', 'Mar']))).toEqual(['Jan', 'Feb', 'Mar']);
  });

  it('should remove duplicates of identical series', () => {
    expect(mergeXKeys(toSeries(['Jan', 'Feb'], ['Jan', 'Feb']))).toEqual(['Jan', 'Feb']);
  });

  it('should remove repeated keys within a series', () => {
    expect(mergeXKeys(toSeries(['Jan', 'Jan', 'Feb', 'Feb']))).toEqual(['Jan', 'Feb']);
  });

  it('should insert leading keys of a longer later series before the shared keys', () => {
    expect(mergeXKeys(toSeries(['Mar', 'Apr'], ['Jan', 'Feb', 'Mar', 'Apr']))).toEqual(['Jan', 'Feb', 'Mar', 'Apr']);
  });

  it('should append trailing keys of a longer later series', () => {
    expect(mergeXKeys(toSeries(['Jan', 'Feb'], ['Jan', 'Feb', 'Mar', 'Apr']))).toEqual(['Jan', 'Feb', 'Mar', 'Apr']);
  });

  it('should fill gaps of a later series in between the shared keys', () => {
    expect(mergeXKeys(toSeries(['Jan', 'Feb', 'May'], ['Mar', 'Apr', 'May']))).toEqual([
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
    ]);
  });

  it('should insert multiple missing blocks between shared keys', () => {
    expect(mergeXKeys(toSeries(['Jan', 'Apr', 'Jul'], ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']))).toEqual([
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
    ]);
  });

  it('should insert leading and intermediate blocks and append trailing keys together', () => {
    expect(mergeXKeys(toSeries(['Mar', 'Jun'], ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug']))).toEqual([
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
      'Jul',
      'Aug',
    ]);
  });

  it('should append keys of series without any shared key', () => {
    expect(mergeXKeys(toSeries(['Jan', 'Feb'], ['Mar', 'Apr']))).toEqual(['Jan', 'Feb', 'Mar', 'Apr']);
  });

  it('should leave already-known keys in their existing order', () => {
    expect(mergeXKeys(toSeries(['Feb'], ['Jan'], ['Jan', 'Feb']))).toEqual(['Feb', 'Jan']);
  });

  it('should recognize keys inserted by earlier series as anchors', () => {
    expect(mergeXKeys(toSeries(['Apr', 'Jun'], ['Feb', 'Apr', 'May', 'Jun'], ['Jan', 'Feb', 'Mar', 'Apr']))).toEqual([
      'Jan',
      'Feb',
      'Mar',
      'Apr',
      'May',
      'Jun',
    ]);
  });

  it('should support an empty string as an anchor key', () => {
    expect(mergeXKeys(toSeries(['', 'Mar'], ['Jan', '', 'Feb', 'Mar']))).toEqual(['Jan', '', 'Feb', 'Mar']);
  });

  it('should not modify the input series', () => {
    const series = toSeries(['Mar', 'Apr'], ['Jan', 'Feb', 'Mar', 'Apr']);
    const originalSeries = series.map(s => ({ data: s.data.map(point => ({ ...point })) }));

    mergeXKeys(series);

    expect(series).toEqual(originalSeries);
  });

  it('should handle a large single series', () => {
    const keys = Array.from({ length: 10_000 }, (_, index) => `key-${index}`);

    expect(mergeXKeys(toSeries(keys))).toEqual(keys);
  });
});
