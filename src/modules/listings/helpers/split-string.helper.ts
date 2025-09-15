import { Between, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';

export function parseRange(value?: string): [number?, number?] {
  if (!value) return [undefined, undefined];

  if (value.startsWith('under_')) {
    return [0, Number(value.split('_')[1])];
  }

  if (value.startsWith('over_') || value.startsWith('above_')) {
    return [Number(value.split('_')[1]), undefined];
  }

  if (value.includes('_')) {
    const [min, max] = value.split('_').map(Number);
    return [min, max];
  }

  return [undefined, undefined];
}

export function buildRangeCondition(value?: string) {
  const [min, max] = parseRange(value);

  if (min !== undefined && max !== undefined) {
    return Between(min, max);
  }
  if (min !== undefined) {
    return MoreThanOrEqual(min);
  }
  if (max !== undefined) {
    return LessThanOrEqual(max);
  }
  return undefined;
}
