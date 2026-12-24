// 消費税の計算（10%と8%の混在）。インボイスでは税率ごとに合計してから端数を1回処理する。
const RATES = { 10: 10, 8: 8 }; // 小数の誤差を避けるため、整数のまま計算する
const round = (x, mode) => (mode === 'ceil' ? Math.ceil(x) : mode === 'round' ? Math.round(x) : Math.floor(x));

// items: [{ price: 税抜または税込の金額, rate: 10|8 }]
// kind: 'exclusive'（税抜の金額を入力）| 'inclusive'（税込の金額を入力）
export function calcTax(items, kind = 'exclusive', mode = 'floor') {
  const byRate = {};
  for (const { price, rate } of items) {
    if (!(rate in RATES)) throw new Error('税率は10%か8%です');
    const p = Number(price);
    if (!Number.isFinite(p) || p < 0 || !Number.isInteger(p)) throw new Error('金額は0以上の整数で入力してください');
    byRate[rate] = (byRate[rate] || 0) + p;
  }
  const rows = Object.keys(byRate).map(Number).sort((a, b) => b - a).map((rate) => {
    const sum = byRate[rate];
    const r = RATES[rate];
    let tax, base;
    if (kind === 'inclusive') {
      tax = round((sum * r) / (100 + r), mode);
      base = sum - tax;
    } else {
      base = sum;
      tax = round((sum * r) / 100, mode);
    }
    return { rate, base, tax, total: base + tax };
  });
  const total = rows.reduce((a, x) => a + x.total, 0);
  return { rows, total };
}
