// 適格請求書発行事業者の登録番号（T+13桁）の形式チェック。
// 13桁の先頭1桁がチェックデジット。法人は法人番号そのもの。
// 個人事業者の番号は国税庁が計算方法を公表していないが、公表データでは法人番号と同じ計算に一致すると報告されている。
// 形式が正しくても登録済みとは限らないので、実在確認は国税庁の公表サイトで行う。
export function normalize(input) {
  return String(input)
    .replace(/[０-９Ｔｔ]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/[\s\-‐－ー]/g, '')
    .toUpperCase();
}

export function checkDigit(base12) {
  let sum = 0;
  for (let n = 1; n <= 12; n++) {
    const p = Number(base12[12 - n]); // 下の桁から数えてn番目
    sum += p * (n % 2 === 1 ? 1 : 2);
  }
  return 9 - (sum % 9);
}

export function validate(input) {
  const s = normalize(input);
  if (!/^T?\d{13}$/.test(s)) {
    return { ok: false, reason: 'T＋13桁の数字の形ではありません。' };
  }
  const digits = s.replace(/^T/, '');
  const expected = checkDigit(digits.slice(1));
  if (Number(digits[0]) !== expected) {
    return { ok: false, reason: `チェックデジットが合いません（先頭は ${expected} のはずです）。入力ミスの可能性が高いので、元の書類を見直してください。` };
  }
  return { ok: true, number: 'T' + digits, hasT: s.startsWith('T') };
}

// 法人番号（13桁）の形式チェック。計算方法は登録番号と同じ。
export function validateCorporate(input) {
  const s = normalize(input);
  if (!/^\d{13}$/.test(s)) return { ok: false, reason: '13桁の数字の形ではありません。' };
  const expected = checkDigit(s.slice(1));
  if (Number(s[0]) !== expected) {
    return { ok: false, reason: `チェックデジットが合いません（先頭は ${expected} のはずです）。` };
  }
  return { ok: true, number: s };
}
