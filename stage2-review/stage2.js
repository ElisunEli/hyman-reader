/* Stage 2 review UI; no text correction, no external resources. */
(() => {
  'use strict';
  const anchors = [...document.querySelectorAll('a.card-scan[href]')];
  if (!anchors.length || !document.createElement('dialog').showModal) return;
  const keys = { mode: 'hyman.stage2.mode.v1', b: 'hyman.stage2.showB.v1' };
  const modes = ['all', 'important', 'hide'];
  const classes = {
    likely: 'חשד גבוה לשגיאת OCR', disputed: 'קריאה שנויה במחלוקת',
    unlikely: 'חשד נמוך לשגיאת OCR', unknown: 'אין הערכה'
  };
  const read = (key, fallback) => { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } };
  const write = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
  const classify = p => {
    if (typeof p === 'string' && /^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(p.trim())) p = Number(p);
    if (typeof p !== 'number' || !Number.isFinite(p) || p < 0 || p > 1) return 'unknown';
    return p < .15 ? 'likely' : p <= .85 ? 'disputed' : 'unlikely';
  };
  const element = (tag, text, parent, cls) => {
    const e = document.createElement(tag);
    if (text != null) e.textContent = text;
    if (cls) e.className = cls;
    if (parent) parent.append(e);
    return e;
  };
  const cardsFor = a => {
    if (a.hasAttribute('data-stage2-cards')) {
      try {
        const rows = JSON.parse(a.getAttribute('data-stage2-cards'));
        if (Array.isArray(rows) && rows.every(x => x && typeof x === 'object' && !Array.isArray(x))) return rows;
      } catch {}
      return [];
    }
    // Support only explicitly named p_A/A/B attributes, never infer a score.
    if (a.hasAttribute('data-p-a') || a.hasAttribute('data-b') || a.hasAttribute('data-a')) {
      return [{p_A: a.getAttribute('data-p-a'), A: a.getAttribute('data-a'), B: a.getAttribute('data-b')}];
    }
    return [];
  };
  const marks = new Map(anchors.map(a => {
    const cards = cardsFor(a), types = cards.length ? cards.map(c => classify(c.p_A)) : ['unknown'];
    // One mark may cover several cards: never hide a mark containing an uncertain/missing score.
    const type = ['likely', 'disputed', 'unknown', 'unlikely'].find(t => types.includes(t));
    const region = a.closest('.card-region');
    const original = { tabindex: a.getAttribute('tabindex'), title: a.getAttribute('title'), disabled: a.getAttribute('aria-disabled') };
    return [a, {a, cards, type, region, original}];
  }));
  const initialMode = read(keys.mode, 'important');
  let mode = modes.includes(initialMode) ? initialMode : 'important';
  let showB = read(keys.b, 'false') === 'true';
  const panel = element('section', null, null, 's2-panel');
  panel.id = 's2-controls'; panel.dir = 'rtl'; panel.setAttribute('aria-label', 'הגדרות סימוני OCR');
  element('h2', 'בדיקת קריאות OCR', panel);
  const label = element('label', 'תצוגה: ', panel);
  const select = element('select', null, label); select.id = 's2-mode';
  for (const [v, t] of [['all','כל הסימונים'],['important','חשובים בלבד'],['hide','הסתרת הסימונים']]) {
    const option = element('option', t, select); option.value = v;
  }
  select.value = mode;
  const bLabel = element('label', null, panel, 's2-checkbox');
  const checkbox = element('input', null, bLabel); checkbox.type = 'checkbox'; checkbox.id = 's2-b'; checkbox.checked = showB;
  bLabel.append(' הצגת קריאה חלופית (B)');
  const details = element('details', null, panel); details.open = true;
  element('summary', 'מקרא לסימונים', details);
  const legend = element('ul', null, details, 's2-legend');
  for (const [key, value] of Object.entries(classes)) {
    const item = element('li', null, legend);
    element('span', value, item, `s2-swatch s2-${key}`);
  }
  element('p', 'ללא הערכה: נשאר גלוי במצב חשובים בלבד. הסימונים אינם תיקונים מאומתים. סימני השאלה הישנים אינם חלק ממסנן זה.', details, 's2-note');
  const status = element('p', '', panel, 's2-note'); status.setAttribute('aria-live','polite');
  const main = document.querySelector('main') || document.body;
  main.prepend(panel);
  const dialog = element('dialog', null, document.body, 's2-dialog');
  dialog.id = 's2-review'; dialog.dir = 'rtl'; dialog.setAttribute('aria-labelledby','s2-heading');
  const heading = element('h2', 'בדיקת קריאה', dialog); heading.id = 's2-heading';
  element('p', 'מועמד לבדיקה, לא מאומת', dialog, 's2-warning');
  const content = element('div', null, dialog);
  const scan = element('a', 'פתיחת קטע הסריקה', dialog, 's2-open-scan');
  const close = element('button', 'סגירה', dialog); close.type = 'button'; close.autofocus = true;
  let active = null;
  const restoreAttr = (a, key, value) => value === null ? a.removeAttribute(key) : a.setAttribute(key, value);
  const suppressed = mark => mode === 'hide' || (mode === 'important' && mark.type === 'unlikely');
  function apply() {
    let shown = 0, unknown = 0;
    for (const mark of marks.values()) {
      const {a, type, original} = mark;
      if (type === 'unknown' || mark.cards.some(c => classify(c.p_A) === 'unknown')) unknown++;
      const hide = suppressed(mark);
      a.classList.add('s2-mark', `s2-${type}`);
      a.classList.toggle('s2-suppressed', hide);
      if (hide) { a.setAttribute('tabindex','-1'); a.setAttribute('aria-disabled','true'); a.removeAttribute('title'); }
      else { restoreAttr(a, 'tabindex', original.tabindex); restoreAttr(a,'aria-disabled',original.disabled); a.setAttribute('title', `${classes[type]} · מועמד לבדיקה, לא מאומת`); shown++; }
    }
    for (const region of new Set([...marks.values()].map(x => x.region).filter(Boolean))) {
      const children = [...marks.values()].filter(m => m.region === region);
      region.classList.toggle('s2-region-suppressed', children.every(suppressed));
    }
    status.textContent = `סימונים מוצגים: ${shown} מתוך ${marks.size} · סימונים הכוללים הערכה חסרה: ${unknown}`;
  }
  function fill(mark) {
    content.replaceChildren();
    element('p', classes[mark.type], content, `s2-swatch s2-${mark.type}`);
    if (mark.region) element('p', 'סימון ברמת אזור בלבד; מיקום מילה לא נקבע.', content);
    else {
      const p = element('p','קריאה בטקסט (A): ',content);
      element('bdi',mark.a.textContent,p);
    }
    if (mark.cards.length) {
      const list = element('ul',null,content,'s2-cards');
      for (const card of mark.cards) {
        const row = element('li',null,list);
        element('span',classes[classify(card.p_A)],row,`s2-swatch s2-${classify(card.p_A)}`);
        if (typeof card.A === 'string' && card.A.trim() && (mark.region || card.A !== mark.a.textContent)) {
          const p = element('p','A בכרטיס: ',row); element('bdi',card.A,p);
        }
        if (showB && typeof card.B === 'string' && card.B.trim()) {
          const p = element('p','קריאה חלופית (B), לא תיקון: ',row,'s2-alternative'); element('bdi',card.B,p);
        }
      }
    }
    // Use the unchanged link, including relative path/hash. Never build a crop URL from metadata.
    scan.setAttribute('href', mark.a.getAttribute('href'));
  }
  select.addEventListener('change', () => { mode = select.value; write(keys.mode,mode); apply(); });
  checkbox.addEventListener('change', () => { showB = checkbox.checked; write(keys.b,String(showB)); if (active) fill(active); });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('close', () => { const previous = active; active = null; if (previous && !suppressed(previous)) previous.a.focus({preventScroll:true}); });
  document.addEventListener('click', e => {
    const a = e.target instanceof Element ? e.target.closest('a.card-scan') : null;
    const mark = marks.get(a); if (!mark || e.defaultPrevented) return;
    if (suppressed(mark)) { e.preventDefault(); return; }
    if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || a.hasAttribute('download')) return;
    e.preventDefault(); active = mark; fill(mark); dialog.showModal();
  });
  apply();
})();
