/*
 * Copyright (c) 2018-2026 Porsche Informatik. All Rights Reserved.
 * This software is released under MIT license.
 * The full license information can be found in LICENSE in the root directory of this project.
 */

export interface XKeySeries {
  readonly data: readonly { readonly x: string }[];
}

/**
 * Merges the X keys of multiple series into one ordered, duplicate-free list.
 * Keys already in the merged list are never reordered.
 *
 * A key that is missing in the merged list is inserted right before the next key
 * of the same series that is already known. Keys without a known successor are appended.
 *
 * Example: `[['Mar', 'Apr'], ['Jan', 'Feb', 'Mar', 'Apr']]` results in `['Jan', 'Feb', 'Mar', 'Apr']`
 * instead of `['Mar', 'Apr', 'Jan', 'Feb']`.
 */
export function mergeXKeys(seriesList: readonly XKeySeries[]): string[] {
  let merged: string[] = [];
  const knownKeys = new Set<string>();

  for (const series of seriesList) {
    const insertBefore = new Map<string, string[]>();
    let pending: string[] = [];

    // Collect each missing block before its next known key in a single pass.
    for (const key of new Set(series.data.map(point => point.x))) {
      if (knownKeys.has(key)) {
        if (pending.length > 0) {
          insertBefore.set(key, pending);
          pending = [];
        }
      } else {
        knownKeys.add(key);
        pending.push(key);
      }
    }

    // Rebuild once instead of shifting the array for every missing key.
    const nextMerged: string[] = [];
    for (const key of merged) {
      for (const insertedKey of insertBefore.get(key) ?? []) {
        nextMerged.push(insertedKey);
      }
      nextMerged.push(key);
    }
    for (const key of pending) {
      nextMerged.push(key);
    }
    merged = nextMerged;
  }

  return merged;
}
