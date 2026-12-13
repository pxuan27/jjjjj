const $ = document.getElementById('app');
const LS = 'quiz_wrong_v1';
const wrongSet = () => new Set(JSON.parse(localStorage.getItem(LS) || '[]'));
const saveWrong = s => localStorage.setItem(LS, JSON.stringify([...s]));
const key = (b, q) => b + ':' + q.n;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
document.getElementById('home-link').onclick = () => { clearInterval(window._t); home(); };

function allQuestions() {
  return Object.entries(BANKS).flatMap(([b, qs]) => qs.map(q => ({ ...q, bank: b })));
}

function home() {
  const w = wrongSet();
  const banks = Object.keys(BANKS);
  const all = allQuestions();
  document.getElementById('stats').textContent = `${all.length} câu · ${w.size} câu sai`;
  $.innerHTML = `
  <div class="card"><h3>Chế độ</h3>
   <div class="row">
    <label>Số câu: <input id="cnt" type="number" value="40" min="5" max="500" style="width:80px"></label>
    <label><input type="checkbox" id="shuf" checked> Trộn câu</label>
    <label><input type="checkbox" id="shufo"> Trộn đáp án</label>
   </div>
   <div class="row" style="margin-top:10px">
    <button id="exam">🎯 Thi thử (tất cả đề, có giờ)</button>
    <button id="mix" class="sec">Luyện ngẫu nhiên</button>
    <button id="wrong" class="sec" ${w.size ? '' : 'disabled'}>❌ Ôn câu đã sai (${w.size})</button>
   </div></div>
  <div class="grid">${banks.map(b => `
   <div class="card bank"><h3>Ngân hàng đề ${b}</h3><div class="meta">${BANKS[b].length} câu</div>
   <div class="row"><button data-b="${b}" data-m="study">Luyện (xem đáp án ngay)</button>
   <button class="sec" data-b="${b}" data-m="test">Thi thử</button></div></div>`).join('')}</div>
  <div class="card"><button class="sec" id="reset">Xóa lịch sử câu sai</button></div>`;
  const opts = () => ({ n: +document.getElementById('cnt').value, shuf: document.getElementById('shuf').checked, shufo: document.getElementById('shufo').checked });
  document.querySelectorAll('[data-b]').forEach(el => el.onclick = () => {
    const o = opts(), qs = BANKS[el.dataset.b].map(q => ({ ...q, bank: el.dataset.b }));
    start(el.dataset.m === 'test' ? 'test' : 'study', o.shuf ? shuffle(qs) : qs, o.shufo);
  });
  document.getElementById('exam').onclick = () => { const o = opts(); start('test', shuffle(all).slice(0, o.n), o.shufo, o.n * 45); };
  document.getElementById('mix').onclick = () => { const o = opts(); start('study', shuffle(all).slice(0, o.n), o.shufo); };
  document.getElementById('wrong').onclick = () => { const o = opts(); start('study', shuffle(all.filter(q => w.has(key(q.bank, q)))), o.shufo); };
  document.getElementById('reset').onclick = () => { if (confirm('Xóa hết?')) { saveWrong(new Set()); home(); } };
}

function start(mode, qs, shufo, seconds) {
  qs = qs.map(q => {
    let ks = Object.keys(q.o);
    if (shufo) {
      const sh = shuffle(ks), map = {}, o = {};
      ks.forEach((k, i) => { const nk = 'ABCD'[i]; o[nk] = q.o[sh[i]]; if (sh[i] === q.a) map.a = nk; });
      return { ...q, o, a: map.a };
    }
    return q;
  });
  const S = { mode, qs, i: 0, ans: {}, left: seconds };
  if (seconds) {
    clearInterval(window._t);
    window._t = setInterval(() => {
      S.left--; const t = document.getElementById('tm'); if (t) t.textContent = fmt(S.left);
      if (S.left <= 0) { clearInterval(window._t); finish(S); }
    }, 1000);
  }
  render(S);
}
const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function render(S) {
  const q = S.qs[S.i], sel = S.ans[S.i], study = S.mode === 'study', shown = study && sel;
  const done = Object.keys(S.ans).length;
  $.innerHTML = `
  <div class="card">
   <div class="row" style="justify-content:space-between"><div class="meta">Câu ${S.i + 1}/${S.qs.length} · Đề ${q.bank} (câu ${q.n})</div>
   ${S.left != null ? `<div class="timer">⏱ <span id="tm">${fmt(S.left)}</span></div>` : ''}</div>
   <div class="bar"><i style="width:${done / S.qs.length * 100}%"></i></div>
   <div class="q">${esc(q.q)}</div>
   ${Object.entries(q.o).map(([k, v]) => {
     let c = 'opt';
     if (shown) c += k === q.a ? ' ok' : (k === sel ? ' bad' : '');
     else if (k === sel) c += ' sel';
     return `<button class="${c}" data-k="${k}" ${shown ? 'disabled' : ''}><b>${k}.</b> ${esc(v)}</button>`;
   }).join('')}
   ${shown && q.source === 'ai' ? '<div class="note">⚠ Đáp án do AI giải (đề gốc không có đáp án) – hãy kiểm tra lại.</div>' : ''}
   <div class="row" style="margin-top:12px">
    <button class="sec" id="prev" ${S.i ? '' : 'disabled'}>← Trước</button>
    <button class="sec" id="next" ${S.i < S.qs.length - 1 ? '' : 'disabled'}>Sau →</button>
    <button id="end" style="margin-left:auto">Nộp bài</button>
   </div>
   <div class="nav">${S.qs.map((x, i) => {
     const a = S.ans[i]; let c = i === S.i ? 'cur ' : '';
     if (a) c += study ? (a === x.a ? 'ok' : 'bad') : 'done';
     return `<b class="${c}" data-i="${i}">${i + 1}</b>`;
   }).join('')}</div>
  </div>`;
  $.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    S.ans[S.i] = b.dataset.k;
    if (study) {
      const w = wrongSet(), k = key(q.bank, q);
      b.dataset.k === q.a ? w.delete(k) : w.add(k); saveWrong(w);
    }
    render(S);
  });
  document.getElementById('prev').onclick = () => { S.i--; render(S); };
  document.getElementById('next').onclick = () => { S.i++; render(S); };
  document.getElementById('end').onclick = () => { if (Object.keys(S.ans).length === S.qs.length || confirm('Chưa làm hết, vẫn nộp?')) finish(S); };
  $.querySelectorAll('.nav b').forEach(b => b.onclick = () => { S.i = +b.dataset.i; render(S); });
}

function finish(S) {
  clearInterval(window._t);
  const w = wrongSet();
  let ok = 0;
  S.qs.forEach((q, i) => { const k = key(q.bank, q); if (S.ans[i] === q.a) { ok++; if (S.mode === 'test') w.delete(k); } else w.add(k); });
  saveWrong(w);
  const total = S.qs.length;
  $.innerHTML = `<div class="card"><div class="score">${ok}/${total}</div>
   <p>Điểm: ${(ok / total * 10).toFixed(2)}/10 (${Math.round(ok / total * 100)}%)</p>
   <div class="row"><button id="home">Về trang chủ</button></div></div>
   ${S.qs.map((q, i) => ({ q, i })).filter(({ q, i }) => S.ans[i] !== q.a).map(({ q, i }) => `
   <div class="card"><div class="meta">Câu ${i + 1} · Đề ${q.bank} (câu ${q.n})</div><div class="q">${esc(q.q)}</div>
   ${Object.entries(q.o).map(([k, v]) => `<div class="opt ${k === q.a ? 'ok' : k === S.ans[i] ? 'bad' : ''}"><b>${k}.</b> ${esc(v)}</div>`).join('')}
   ${S.ans[i] ? '' : '<div class="note">Chưa trả lời</div>'}</div>`).join('')}`;
  document.getElementById('home').onclick = home;
}

home();
