// 西暦⇔和暦の変換（年単位）。改元の年は両方の元号を返す。
export const ERAS = [
  { name: '令和', start: 2019, startDate: '5月1日' },
  { name: '平成', start: 1989, startDate: '1月8日' },
  { name: '昭和', start: 1926, startDate: '12月25日' },
  { name: '大正', start: 1912, startDate: '7月30日' },
  { name: '明治', start: 1868, startDate: '1月25日' },
];

export function toWareki(year) {
  const y = Number(year);
  if (!Number.isInteger(y) || y < 1868 || y > 2200) return [];
  const out = [];
  for (let i = 0; i < ERAS.length; i++) {
    const era = ERAS[i];
    const next = ERAS[i - 1];
    const end = next ? next.start : Infinity;
    if (y >= era.start && y <= end) {
      const n = y - era.start + 1;
      out.push(`${era.name}${n === 1 ? '元' : n}年`);
    }
  }
  return out;
}

export function toSeireki(eraName, n) {
  const era = ERAS.find((e) => e.name === eraName);
  const k = Number(n);
  if (!era || !Number.isInteger(k) || k < 1) return null;
  const y = era.start + k - 1;
  const idx = ERAS.indexOf(era);
  const next = ERAS[idx - 1];
  if (next && y > next.start) return null; // その元号には存在しない年
  return y;
}
