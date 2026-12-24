import assert from 'node:assert/strict';
import { validate, checkDigit } from '../src/invoice.js';
import { toWareki, toSeireki } from '../src/wareki.js';

// 国税庁の法人番号 7000012050002
assert.equal(checkDigit('000012050002'), 7);
assert.equal(validate('T7000012050002').ok, true);
assert.equal(validate('Ｔ７０００ー０１２０ー５０００２').ok, true);
assert.equal(validate('7000012050002').hasT, false);
assert.equal(validate('T8000012050002').ok, false);
assert.equal(validate('T70000120500').ok, false);

assert.deepEqual(toWareki(2019), ['令和元年', '平成31年']);
assert.deepEqual(toWareki(2026), ['令和8年']);
assert.deepEqual(toWareki(1989), ['平成元年', '昭和64年']);
assert.equal(toSeireki('令和', 8), 2026);
assert.equal(toSeireki('昭和', 64), 1989);
assert.equal(toSeireki('昭和', 65), null);
console.log('all tests passed');

import { validateCorporate } from '../src/invoice.js';
import { alnumToHan, alnumToZen, kanaToZen, kanaToHan } from '../src/zenkaku.js';
assert.equal(validateCorporate('7000012050002').ok, true);
assert.equal(validateCorporate('T7000012050002').ok, false);
assert.equal(alnumToHan('ＡＢＣ　１２３！'), 'ABC 123!');
assert.equal(alnumToZen('A1 ?'), 'Ａ１　？');
assert.equal(kanaToZen('ｶﾞｷﾞﾊﾟｿｺﾝｳﾞｧｰ'), 'ガギパソコンヴァー');
assert.equal(kanaToHan('ガギパソコン'), 'ｶﾞｷﾞﾊﾟｿｺﾝ');
assert.equal(kanaToZen(kanaToHan('データベース・テスト')), 'データベース・テスト');
console.log('extra tests passed');

import { calcTax } from '../src/tax.js';
{
  const r = calcTax([{ price: 1000, rate: 10 }, { price: 999, rate: 8 }, { price: 1, rate: 8 }]);
  assert.deepEqual(r.rows, [
    { rate: 10, base: 1000, tax: 100, total: 1100 },
    { rate: 8, base: 1000, tax: 80, total: 1080 },
  ]);
  assert.equal(r.total, 2180);
  const inc = calcTax([{ price: 1100, rate: 10 }, { price: 1080, rate: 8 }], 'inclusive');
  assert.deepEqual(inc.rows.map((x) => x.tax), [100, 80]);
  assert.equal(calcTax([{ price: 15, rate: 8 }]).rows[0].tax, 1);
  assert.equal(calcTax([{ price: 15, rate: 8 }], 'exclusive', 'ceil').rows[0].tax, 2);
  assert.throws(() => calcTax([{ price: 100, rate: 5 }]));
}
console.log('tax tests passed');
