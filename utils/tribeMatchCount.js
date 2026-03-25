import model from '../constants/tribeMatchModel.json';

function hashStringToInt(str) {
  // FNV-1a 32-bit
  let h = 0x811c9dc5;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  // Convert to unsigned
  return h >>> 0;
}

function seededRandom01(seedInt) {
  // Mulberry32 PRNG -> [0, 1)
  let t = seedInt + 0x6d2b79f5;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  const result = ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  return result;
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function getAgeBucket(ageGroup) {
  return ageGroup === '50 - 65' || ageGroup === '65+' ? 'over50' : 'under50';
}

function pluralizePerson(count) {
  if (count === 1) return 'person';
  return 'people';
}

export function computePeopleFound({ gender, ageGroup, interests }) {
  const g = (gender === 'Male' || gender === 'male' ? 'male' : 'female');
  const bucket = getAgeBucket(ageGroup);

  const cfg = model?.[g]?.[bucket];
  if (!cfg) {
    return { count: 5, label: 'people' };
  }

  const interestKeys = Array.isArray(interests)
    ? interests.filter(Boolean).map(String).sort()
    : [];

  const seed = hashStringToInt(`${g}|${bucket}|${ageGroup}|${interestKeys.join(',')}`);
  const r = seededRandom01(seed);

  const min = Number(cfg.min ?? 5);
  const max = Number(cfg.max ?? 55);
  const bias = Number(cfg.bias ?? 0);
  const roundTo = Number(cfg.roundTo ?? 1);

  let value = min + r * (max - min);
  value *= 1 + bias;

  // Keep results within a readable range for the UI.
  value = clamp(value, 1, 200);

  // Round to nice step (usually 5).
  const rounded = Math.round(value / roundTo) * roundTo;
  const finalCount = clamp(rounded, 1, 200);

  return {
    count: finalCount,
    label: pluralizePerson(finalCount),
  };
}

