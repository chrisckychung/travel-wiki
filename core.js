/* 검색·옷 계산·달력 파일 */
const CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
const norm = s => String(s || '').normalize('NFC').toLowerCase().replace(/[\s·.,()\-]/g, '');
const cho = s => [...String(s || '')].map(c => { const n = c.charCodeAt(0) - 0xAC00; return n >= 0 && n < 11172 ? CHO[Math.floor(n / 588)] : c; }).join('');
function searchAll(q, C, T) {
  const k = norm(q), out = { c: [], t: [], x: [], ct: [] }; if (!k) return out;
  /* "태국 팁"처럼 나라와 낱말을 함께 쓴 경우 */
  const ws = String(q).trim().split(/\s+/).filter(norm);
  if (ws.length > 1) { const rs = ws.map(w => searchAll(w, C, T)), cs = [...new Set(rs.flatMap(r => r.c.map(x => x[0])))], ts = [...new Set(rs.flatMap(r => r.c.length ? [] : r.t))]; if (cs.length && ts.length) { cs.forEach(c => ts.forEach(t => out.ct.push([c, t]))); return out; } if (cs.length && /준비물|짐|챙길/.test(q)) { cs.forEach(c => out.ct.push([c, 'pack'])); return out; } }
  const only = [...k].every(c => CHO.includes(c));
  const hit = w => { const n = norm(w); return only ? cho(n).startsWith(k) : n.includes(k); };
  C.forEach(c => { const nm = [c.ko, c.en].some(hit) || c.alias.split(' ').some(w => w && hit(w)), ct = c.city.split(' ').find(w => /[가-힣]/.test(w) || !only ? hit(w) : false); if (nm) out.c.push([c, '']); else if (ct && (k.length > 1 || /[가-힣]/.test(k))) out.c.push([c, ct]); });
  Object.keys(T).forEach(id => { if ((T[id][1] + ' ' + T[id][2]).split(/[ ·]/).some(w => w && (hit(w) || (!only && norm(w).length > 1 && k.includes(norm(w)))))) out.t.push(id); });
  if (k.length > 1 && !only) C.forEach(c => { c.food.forEach(f => { if (hit(f[0]) || hit(f[1])) out.x.push([c, '🍜', f[0], 'food']); }); c.place.forEach(p => { if (hit(p[0]) || hit(p[1])) out.x.push([c, '📍', p[0], 'place']); }); });
  if (!only && k.length > 2 && typeof REGIONS !== 'undefined') REGIONS.filter(r => norm(r[1]).includes(k)).forEach(r => C.filter(x => x.r.includes(r[0]) && !out.c.some(y => y[0] === x)).forEach(x => out.c.push([x, r[1]])));
  return out;
}
/* 옷 수량: 날수 d, 빨래 주기 7일 */
function clothes(d) { d = Math.max(1, Math.min(365, Math.round(+d) || 1)); const w = Math.min(d, 7); return [['속옷', w + 1], ['양말', w + 1], ['윗옷', Math.min(w, 6)], ['아래옷', Math.max(1, Math.ceil(w / 2))], ['잠옷', d > 7 ? 2 : 1]]; }
const p2 = n => String(n).padStart(2, '0');
const utc = t => { const d = new Date(t); return d.getUTCFullYear() + p2(d.getUTCMonth() + 1) + p2(d.getUTCDate()) + 'T' + p2(d.getUTCHours()) + p2(d.getUTCMinutes()) + '00Z'; };
const ALM = first => [[first, '탑승구 위치를 확인하세요'], [30, '탑승구로 출발하세요'], [10, '탑승구 앞에 계셔야 해요']];
function boardIcs(t, first, where, gate, now) {
  const esc = s => String(s || '').replace(/\\/g, '\\\\').replace(/[;,]/g, m => '\\' + m).replace(/\r?\n/g, '\\n');
  const enc = new TextEncoder(), fold = s => { let o = '', n = 0; for (const c of s) { const b = enc.encode(c).length; if (n + b > 73) { o += '\r\n '; n = 1; } o += c; n += b; } return o; };
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//travel-wiki//KO', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT', 'UID:board-' + t + '-' + now + '@travel-wiki', 'DTSTAMP:' + utc(now), 'DTSTART:' + utc(t), 'DTEND:' + utc(t + 18e5), 'SUMMARY:' + esc('✈️ 비행기 탑승' + (gate ? ' · 탑승구 ' + gate : '')), 'LOCATION:' + esc(where), 'DESCRIPTION:' + esc('지연되거나 탑승구가 바뀌면 이 알림은 자동으로 바뀌지 않아요. 전광판을 확인하세요.')];
  ALM(first).forEach(a => L.push('BEGIN:VALARM', 'ACTION:DISPLAY', 'DESCRIPTION:' + esc(a[1]), 'TRIGGER:-PT' + a[0] + 'M', 'END:VALARM'));
  L.push('END:VEVENT', 'END:VCALENDAR'); return L.map(fold).join('\r\n') + '\r\n';
}
const leftText = ms => { if (ms <= 0) return '탑승 시간이 됐어요'; const m = Math.ceil(ms / 6e4), h = Math.floor(m / 60); return '탑승까지 ' + (h ? h + '시간 ' : '') + (m % 60 || !h ? m % 60 + '분 ' : '') + '남았어요'; };
if (typeof module !== 'undefined') module.exports = { searchAll, clothes, boardIcs, leftText, cho, norm };
