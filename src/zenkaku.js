// 全角・半角の変換。英数字と記号、カタカナ、スペースを対象にする。
const HANKANA = 'ｦｧｨｩｪｫｬｭｮｯｰｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ｡｢｣､･';
const ZENKANA = 'ヲァィゥェォャュョッーアイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン。「」、・';
const DAKU = 'ガギグゲゴザジズゼゾダヂヅデドバビブベボヴ';
const DAKU_BASE = 'カキクケコサシスセソタチツテトハヒフヘホウ';
const HANDAKU = 'パピプペポ';
const HANDAKU_BASE = 'ハヒフヘホ';

export function alnumToHan(s) {
  return s.replace(/[！-～]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/　/g, ' ');
}
export function alnumToZen(s) {
  return s.replace(/[!-~]/g, (c) => String.fromCharCode(c.charCodeAt(0) + 0xfee0)).replace(/ /g, '　');
}
export function kanaToZen(s) {
  let out = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    const idx = HANKANA.indexOf(c);
    if (idx < 0) { out += c; continue; }
    let z = ZENKANA[idx];
    const next = s[i + 1];
    if (next === 'ﾞ' && DAKU_BASE.includes(z)) { z = DAKU[DAKU_BASE.indexOf(z)]; i++; }
    else if (next === 'ﾟ' && HANDAKU_BASE.includes(z)) { z = HANDAKU[HANDAKU_BASE.indexOf(z)]; i++; }
    out += z;
  }
  return out.replace(/ﾞ/g, '゛').replace(/ﾟ/g, '゜');
}
export function kanaToHan(s) {
  let out = '';
  for (const c of s) {
    let i = DAKU.indexOf(c);
    if (i >= 0) { out += HANKANA[ZENKANA.indexOf(DAKU_BASE[i])] + 'ﾞ'; continue; }
    i = HANDAKU.indexOf(c);
    if (i >= 0) { out += HANKANA[ZENKANA.indexOf(HANDAKU_BASE[i])] + 'ﾟ'; continue; }
    i = ZENKANA.indexOf(c);
    out += i >= 0 ? HANKANA[i] : c;
  }
  return out;
}
