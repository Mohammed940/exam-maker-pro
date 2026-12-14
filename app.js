/* صانع الامتحانات Pro — المنطق الرئيسي */
'use strict';

const $ = (id) => document.getElementById(id);
const esc = (x) => String(x ?? '').replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

// تنقية HTML مع السماح بجداول الشعر وتنسيقات النص الآمنة
const cleanHTML = (h) => {
  const t = document.createElement('template');
  t.innerHTML = h || '';
  t.content.querySelectorAll('script,iframe,object,embed,link,style,svg').forEach((x) => x.remove());
  t.content.querySelectorAll('*').forEach((x) => {
    [...x.attributes].forEach((a) => {
      if (a.name.startsWith('on') || /javascript:|vbscript:/i.test(a.value) || a.name === 'srcdoc') {
        x.removeAttribute(a.name);
      }
    });
  });
  return t.innerHTML;
};

const stripHTML = (h) => {
  const d = document.createElement('div');
  d.innerHTML = cleanHTML(h);
  return (d.textContent || d.innerText || '').replace(/\s+/g, ' ').trim();
};

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

// قوائم المنهاج السوري
const GRADES = [
  'الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس',
  'السابع', 'الثامن', 'التاسع',
  'الأول الثانوي', 'الثاني الثانوي العلمي', 'الثاني الثانوي الأدبي',
  'الثالث الثانوي العلمي', 'الثالث الثانوي الأدبي'
];

const SUBJECTS = [
  'اللغة العربية', 'الرياضيات', 'التربية الإسلامية', 'التربية المسيحية',
  'اللغة الإنكليزية', 'اللغة الفرنسية', 'العلوم', 'الفيزياء', 'الكيمياء',
  'علم الأحياء', 'الدراسات الاجتماعية', 'التاريخ', 'الجغرافيا',
  'الفلسفة', 'المعلوماتية', 'التربية الفنية',
  'الموسيقا', 'التربية الرياضية'
];

const Q_TYPES = [
  'مقالي', 'اختيار من متعدد', 'صح أو خطأ', 'أكمل الفراغ', 'مزاوجة',
  'مسألة', 'علل', 'قارن', 'إعراب', 'تحليل نص', 'رسم', 'خارطة مفاهيم'
];

const DIFFICULTIES = ['سهل', 'متوسط', 'صعب'];
const ARABIC_LETTERS = ['أ', 'ب', 'ج', 'د', 'هـ', 'و'];
const LATIN_LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const AUTO_NO_LINE_TYPES = new Set(['اختيار من متعدد', 'صح أو خطأ', 'مزاوجة']);

function isEnglishExam(subject = s?.meta?.subject) {
  return subject === 'اللغة الإنكليزية';
}
function isFrenchExam(subject = s?.meta?.subject) {
  return subject === 'اللغة الفرنسية';
}
function isLatinLangExam(subject = s?.meta?.subject) {
  return isEnglishExam(subject) || isFrenchExam(subject);
}
function optionLetters(subject = s?.meta?.subject) {
  return isLatinLangExam(subject) ? LATIN_LETTERS : ARABIC_LETTERS;
}
function questionTypeLabel(type, subject = s?.meta?.subject) {
  if (isEnglishExam(subject)) {
    const map = {
      'اختيار من متعدد': 'Multiple Choice',
      'صح أو خطأ': 'True / False',
      'أكمل الفراغ': 'Fill in the blanks',
      'مقالي': 'Writing',
      'تحليل نص': 'Reading Comprehension',
      'مزاوجة': 'Matching',
      'مسألة': 'Problem',
      'علل': 'Explain',
      'قارن': 'Compare',
      'إعراب': 'Grammar analysis',
      'رسم': 'Diagram',
      'خارطة مفاهيم': 'Concept map'
    };
    return map[type] || type;
  }
  if (isFrenchExam(subject)) {
    const map = {
      'اختيار من متعدد': 'QCM',
      'صح أو خطأ': 'Vrai / Faux',
      'أكمل الفراغ': 'Compléter',
      'مقالي': 'Expression écrite',
      'تحليل نص': 'Compréhension',
      'مزاوجة': 'Appariement',
      'مسألة': 'Exercice',
      'علل': 'Expliquer',
      'قارن': 'Comparer',
      'إعراب': 'Analyse',
      'رسم': 'Schéma',
      'خارطة مفاهيم': 'Carte mentale'
    };
    return map[type] || type;
  }
  return type;
}
function marksLabel(mark, subject = s?.meta?.subject) {
  if (isEnglishExam(subject)) return `(${mark} marks)`;
  if (isFrenchExam(subject)) return `(${mark} points)`;
  return `(${mark} درجة)`;
}
function questionHeading(i, type, subject = s?.meta?.subject) {
  if (isEnglishExam(subject)) return `Question ${i + 1}: ${questionTypeLabel(type, subject)}`;
  if (isFrenchExam(subject)) return `Question ${i + 1} : ${questionTypeLabel(type, subject)}`;
  return `السؤال ${i + 1}: ${type}`;
}
function modelAnswerLabel(subject = s?.meta?.subject) {
  if (isEnglishExam(subject)) return 'Model answer:';
  if (isFrenchExam(subject)) return 'Corrigé :';
  return 'الإجابة النموذجية:';
}
const SY_DISTRICTS = [
  'دمشق', 'ريف دمشق', 'حلب', 'حمص', 'حماة', 'اللاذقية', 'طرطوس',
  'إدلب', 'دير الزور', 'الحسكة', 'الرقة', 'درعا', 'السويداء', 'القنيطرة'
];

function defaultState() {
  return {
    meta: {
      country: 'الجمهورية العربية السورية',
      ministry: 'وزارة التربية والتعليم',
      district: '',
      school: '',
      grade: 'الأول',
      subject: 'اللغة العربية',
      lessonId: '',
      lessonTitle: '',
      unitIds: [],
      division: '',
      semester: 'الأول',
      year: '2026-2027',
      type: 'امتحان الفصل الأول',
      date: '',
      duration: 'ساعة ونصف',
      total: 100,
      teacher: '',
      reviewer: ''
    },
    style: {
      size: 15,
      font: 'Cairo',
      color: '#111111',
      lines: 2,
      border: 'syrian',
      columns: '1',
      footer: 'مع تمنياتنا بالتوفيق',
      note: ''
    },
    q: [],
    logo: ''
  };
}

function stripExamMetaBanners(html) {
  return String(html || '')
    .replace(/<div class="exam-lesson-tag">[\s\S]*?<\/div>\s*(?:<br\s*\/?>)?/gi, '')
    .trim();
}

function normalizeQuestion(q = {}) {
  return {
    id: q.id || uid(),
    type: Q_TYPES.includes(q.type) ? q.type : 'مقالي',
    mark: Number.isFinite(Number(q.mark)) ? Number(q.mark) : 10,
    difficulty: DIFFICULTIES.includes(q.difficulty) ? q.difficulty : 'متوسط',
    lines: q.lines === null || q.lines === undefined || q.lines === '' ? null : Math.max(0, Math.min(30, Number(q.lines) || 0)),
    text: stripExamMetaBanners(q.text),
    answer: String(q.answer || ''),
    options: Array.isArray(q.options) && q.options.length >= 2 ? q.options.map(String) : ['', '', '', ''],
    correctIndex: Number.isInteger(q.correctIndex) ? q.correctIndex : 0,
    tfAnswer: q.tfAnswer === 'خطأ' ? 'خطأ' : 'صح',
    pairs: Array.isArray(q.pairs) && q.pairs.length >= 1
      ? q.pairs.map((p) => ({ left: String(p?.left || ''), right: String(p?.right || '') }))
      : [{ left: '', right: '' }, { left: '', right: '' }],
    sideImage: String(q.sideImage || ''),
    sideImagePos: q.sideImagePos === 'right' ? 'right' : 'left',
    sideImageWidth: ['25%', '32%', '40%'].includes(q.sideImageWidth) ? q.sideImageWidth : '32%',
    sideCaption: String(q.sideCaption || ''),
    figure: q.figure ? String(q.figure) : ''
  };
}

/** مصدر الشكل الحي من المكتبة (يتجاوز النسخ القديمة ذات المسميات) */
function liveQuestionFigureSrc(q) {
  if (!q) return '';
  if (q.figure && typeof getFigureSrc === 'function') {
    const fresh = getFigureSrc(q.figure);
    if (fresh) return fresh;
  }
  if (typeof refreshStaleFigureSrc === 'function') {
    const fixed = refreshStaleFigureSrc(q);
    if (fixed && fixed.sideImage) return fixed.sideImage;
  }
  return q.sideImage || '';
}

const BUILTIN_FIGURES = {
  triangle: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 130"><polygon points="30,105 150,105 30,25" fill="none" stroke="#111" stroke-width="2"/><rect x="30" y="93" width="12" height="12" fill="none" stroke="#111" stroke-width="1.5"/><text x="20" y="22" font-size="14" font-family="Arial">A</text><text x="18" y="118" font-size="14" font-family="Arial">B</text><text x="152" y="118" font-size="14" font-family="Arial">C</text></svg>'),
  circle: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 140"><circle cx="80" cy="70" r="52" fill="none" stroke="#111" stroke-width="2"/><circle cx="80" cy="70" r="2.5" fill="#111"/><line x1="28" y1="70" x2="132" y2="70" stroke="#111" stroke-width="1.5"/><line x1="80" y1="70" x2="115" y2="32" stroke="#111" stroke-width="1.5" stroke-dasharray="4,3"/><text x="76" y="85" font-size="12" font-family="Arial">O</text></svg>'),
  circuit: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 120"><rect x="30" y="25" width="120" height="70" fill="none" stroke="#111" stroke-width="2"/><rect x="70" y="17" width="40" height="16" fill="#fff" stroke="#111" stroke-width="2"/><line x1="86" y1="85" x2="86" y2="105" stroke="#111" stroke-width="3"/><line x1="94" y1="90" x2="94" y2="100" stroke="#111" stroke-width="2"/><text x="84" y="29" font-size="11" font-family="Arial">R</text></svg>'),
  incline: 'data:image/svg+xml;utf8,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 120"><polygon points="25,95 155,95 155,35" fill="none" stroke="#111" stroke-width="2"/><rect x="85" y="45" width="24" height="16" transform="rotate(-25 97 53)" fill="#e2e8f0" stroke="#111" stroke-width="1.5"/><text x="45" y="90" font-size="12" font-family="Arial">α</text></svg>')
};

let s = defaultState();
let bank = [];
let archives = [];
let activeTab = 'setup';
let activeQIndex = 0;
let savedRange = null;
let quranLocal = [];
let quranResults = [];
let previewAnswers = false;
let splitView = false;

// Undo / Redo للأسئلة
let undoStack = [];
let redoStack = [];
function pushUndo() {
  undoStack.push(JSON.stringify(s.q));
  if (undoStack.length > 40) undoStack.shift();
  redoStack = [];
  updateUndoButtons();
}
function undo() {
  if (!undoStack.length) return;
  redoStack.push(JSON.stringify(s.q));
  s.q = JSON.parse(undoStack.pop()).map(normalizeQuestion);
  saveAll();
  drawQuestions();
  updateUndoButtons();
  toast('تم التراجع', 'ok');
}
function redo() {
  if (!redoStack.length) return;
  undoStack.push(JSON.stringify(s.q));
  s.q = JSON.parse(redoStack.pop()).map(normalizeQuestion);
  saveAll();
  drawQuestions();
  updateUndoButtons();
  toast('تمت الإعادة', 'ok');
}
function updateUndoButtons() {
  if ($('btn-undo')) $('btn-undo').disabled = !undoStack.length;
  if ($('btn-redo')) $('btn-redo').disabled = !redoStack.length;
}

// =========================================
// IndexedDB Storage with localStorage fallback
// =========================================
const DB_NAME = 'ExamMakerProDB';
const DB_STORE = 'kv';
let dbPromise = null;

function openDB() {
  if (dbPromise) return dbPromise;
  dbPromise = new Promise((resolve) => {
    if (!('indexedDB' in window)) return resolve(null);
    try {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(DB_STORE)) {
          req.result.createObjectStore(DB_STORE);
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

async function dbGet(key) {
  const db = await openDB();
  if (!db) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch { return null; }
  }
  return new Promise((resolve) => {
    const tx = db.transaction(DB_STORE, 'readonly');
    const req = tx.objectStore(DB_STORE).get(key);
    req.onsuccess = () => resolve(req.result ?? null);
    req.onerror = () => resolve(null);
  });
}

async function dbSet(key, val) {
  const db = await openDB();
  if (!db) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch { toast('مساحة التخزين ممتلئة؛ صدّر نسخة JSON', 'err'); }
    return;
  }
  return new Promise((resolve) => {
    const tx = db.transaction(DB_STORE, 'readwrite');
    tx.objectStore(DB_STORE).put(val, key);
    tx.oncomplete = () => resolve(true);
    tx.onerror = () => resolve(false);
  });
}

let saveTimer = null;
function saveAll() {
  updateStats();
  if (splitView) renderLivePane();
  const badge = $('stat-save');
  if (badge) { badge.textContent = 'جاري الحفظ...'; badge.className = 'stat-save is-warn'; }
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    await dbSet('examPro', s);
    await dbSet('examBank', bank);
    await dbSet('examArchives', archives);
    if (badge) { badge.textContent = 'محفوظ'; badge.className = 'stat-save is-ok'; }
  }, 250);
}

async function loadAll() {
  let savedExam = await dbGet('examPro');
  let savedBank = await dbGet('examBank');
  let savedArchives = await dbGet('examArchives');

  // ترحيل تلقائي من localStorage القديم إن وجد
  if (!savedExam && localStorage.getItem('examPro')) {
    try { savedExam = JSON.parse(localStorage.getItem('examPro')); } catch {}
  }
  if (!savedBank && localStorage.getItem('examBank')) {
    try { savedBank = JSON.parse(localStorage.getItem('examBank')); } catch {}
  }
  if (!savedArchives && localStorage.getItem('examArchives')) {
    try { savedArchives = JSON.parse(localStorage.getItem('examArchives')); } catch {}
  }

  const schoolProfile = await dbGet('sySchoolProfile');

  if (savedExam && typeof savedExam === 'object') {
    const def = defaultState();
    s = {
      meta: { ...def.meta, ...(savedExam.meta || {}) },
      style: { ...def.style, ...(savedExam.style || {}) },
      q: Array.isArray(savedExam.q) ? savedExam.q.map(normalizeQuestion) : [],
      logo: savedExam.logo || ''
    };
    if (!Array.isArray(s.meta.unitIds)) s.meta.unitIds = [];
    if (s.style.note && String(s.style.note).includes('يشمل الامتحان الوحدات')) s.style.note = '';
    // استبدال الأشكال القديمة ذات المسميات بالنسخ الحالية (أرقام فقط)
    if (typeof refreshStaleFigureSrc === 'function') {
      let changed = false;
      s.q = s.q.map((q) => {
        const next = refreshStaleFigureSrc(q);
        if (next.sideImage !== q.sideImage || next.figure !== q.figure) changed = true;
        return normalizeQuestion(next);
      });
      if (changed) {
        // يُحفظ لاحقاً مع أول saveAll بعد الإقلاع
        setTimeout(() => { try { saveAll(); } catch {} }, 0);
      }
    }
  } else if (schoolProfile) {
    Object.assign(s.meta, schoolProfile.meta || {});
    s.logo = schoolProfile.logo || '';
  }
  if (Array.isArray(savedBank)) bank = savedBank.map((q) => ({ ...normalizeQuestion(q), grade: q.grade || '', subject: q.subject || '' }));
  if (Array.isArray(savedArchives)) archives = savedArchives;

  if (!s.q.length) s.q.push(normalizeQuestion());
}

// =========================================
// Toast & Custom Modal (No native alert/prompt/confirm)
// =========================================
function toast(msg, type = 'info') {
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.textContent = msg;
  $('toast-container').appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

function openModal({ title, bodyHTML, buttons = [], wide = false }) {
  $('modal-title').textContent = title;
  $('modal-body').innerHTML = bodyHTML;
  const foot = $('modal-foot');
  foot.innerHTML = '';
  buttons.forEach((b) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = b.className || 'secondary';
    btn.textContent = b.text;
    btn.onclick = () => b.onClick?.();
    foot.appendChild(btn);
  });
  $('modal')?.classList.toggle('modal-wide', !!wide);
  $('modal-backdrop').hidden = false;
}

function closeModal() {
  $('modal-backdrop').hidden = true;
  $('modal-body').innerHTML = '';
  $('modal-foot').innerHTML = '';
  $('modal')?.classList.remove('modal-wide');
}

function confirmModal(title, message, onConfirm) {
  openModal({
    title,
    bodyHTML: `<p>${esc(message)}</p>`,
    buttons: [
      { text: 'إلغاء', className: 'secondary', onClick: closeModal },
      { text: 'تأكيد', className: 'danger', onClick: () => { closeModal(); onConfirm(); } }
    ]
  });
}

// ضغط الصور تلقائياً قبل التخزين
function compressImage(file, maxW = 1000, quality = 0.82) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => resolve(reader.result);
      img.onload = () => {
        let { width, height } = img;
        if (width > maxW) {
          height = Math.round((height * maxW) / width);
          width = maxW;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/webp', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// =========================================
// Navigation & Stats
// =========================================
const NAV_ICONS = {
  setup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>',
  questions: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>',
  library: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
  format: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="13.5" cy="6.5" r=".5"/><circle cx="17.5" cy="10.5" r=".5"/><circle cx="8.5" cy="7.5" r=".5"/><circle cx="6.5" cy="12.5" r=".5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/></svg>',
  marks: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>',
  bank: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>',
  preview: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
  archive: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="21 8 21 21 3 21 3 8"/><rect x="1" y="3" width="22" height="5"/><line x1="10" y1="12" x2="14" y2="12"/></svg>'
};

const TABS = [
  ['setup', '1. بيانات الامتحان'],
  ['questions', '2. محرر الأسئلة'],
  ['library', '3. القرآن والشعر'],
  ['format', '4. تنسيق الورقة'],
  ['marks', '5. الدرجات'],
  ['bank', '6. بنك الأسئلة'],
  ['preview', '7. المعاينة والتصدير'],
  ['archive', '8. الأرشيف']
];

const MORE_TABS = new Set(['library', 'marks', 'bank', 'archive']);
const BOTTOM_ITEMS = [
  ['setup', 'الامتحان'],
  ['questions', 'الأسئلة'],
  ['format', 'التنسيق'],
  ['preview', 'المعاينة'],
  ['more', 'المزيد']
];
const MORE_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>';

function initNav() {
  const nav = $('nav');
  nav.innerHTML = '';
  TABS.forEach(([id, label]) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.innerHTML = `${NAV_ICONS[id] || ''}<span>${esc(label)}</span>`;
    b.dataset.tab = id;
    b.className = id === activeTab ? 'active' : '';
    b.onclick = () => showTab(id);
    nav.appendChild(b);
  });

  // شريط التنقل السفلي للأندرويد
  const bnav = $('bottom-nav');
  if (bnav) {
    bnav.innerHTML = '';
    BOTTOM_ITEMS.forEach(([id, label]) => {
      const b = document.createElement('button');
      b.type = 'button';
      const icon = id === 'more' ? MORE_ICON : (NAV_ICONS[id] || '');
      b.innerHTML = `<span class="bnav-icon">${icon}</span><span>${esc(label)}</span>`;
      b.dataset.btab = id;
      b.onclick = () => (id === 'more' ? openMoreSheet() : showTab(id));
      bnav.appendChild(b);
    });
  }

  // قائمة المزيد السفلية (Bottom Sheet)
  const sgrid = $('more-sheet-grid');
  if (sgrid) {
    sgrid.innerHTML = '';
    TABS.filter(([id]) => MORE_TABS.has(id)).forEach(([id, label]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = `${NAV_ICONS[id] || ''}<span>${esc(label.replace(/^\d+\.\s*/, ''))}</span>`;
      b.dataset.stab = id;
      b.onclick = () => { closeMoreSheet(); showTab(id); };
      sgrid.appendChild(b);
    });
  }

  $('btn-split').onclick = () => {
    splitView = !splitView;
    $('workspace').classList.toggle('split-active', splitView);
    $('live-pane').hidden = !splitView;
    $('btn-split').classList.toggle('active', splitView);
    if (splitView) renderLivePane();
  };
}

function openMoreSheet() {
  $('more-sheet-backdrop').hidden = false;
}
function closeMoreSheet() {
  $('more-sheet-backdrop').hidden = true;
}

function showTab(id) {
  activeTab = id;
  document.querySelectorAll('main>section').forEach((sec) => { sec.hidden = sec.id !== id; });
  document.querySelectorAll('#nav button').forEach((btn) => {
    btn.className = btn.dataset.tab === id ? 'active' : '';
  });
  document.querySelectorAll('#bottom-nav button').forEach((btn) => {
    const bt = btn.dataset.btab;
    btn.classList.toggle('active', bt === id || (bt === 'more' && MORE_TABS.has(id)));
  });
  document.querySelectorAll('#more-sheet-grid button').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.stab === id);
  });
  if ($('fab-add')) $('fab-add').hidden = id !== 'questions';
  if (window.innerWidth <= 960) window.scrollTo({ top: 0, behavior: 'smooth' });
  if (id === 'questions') drawQuestions();
  if (id === 'preview') renderPaper($('paper'), previewAnswers);
  if (id === 'marks') drawMarks();
  if (id === 'bank') drawBank();
  if (id === 'archive') drawArchives();
}

function updateStats() {
  const sum = s.q.reduce((a, q) => a + (Number(q.mark) || 0), 0);
  const total = Number(s.meta.total) || 0;
  $('stat-questions').textContent = `${s.q.length} سؤال`;
  const mBadge = $('stat-marks');
  mBadge.textContent = `${sum} / ${total} درجة`;
  mBadge.className = `stat-marks ${sum === total ? 'is-ok' : 'is-warn'}`;
}

// =========================================
// 1. Setup & Format Fields
// =========================================
function optionsHTML(arr, val) {
  return arr.map((x) => `<option value="${esc(x)}" ${x === val ? 'selected' : ''}>${esc(x)}</option>`).join('');
}

function renderFields() {
  const renderGroup = (list) => list.map(([k, label, arr, inputType]) => `
    <div>
      <label>${esc(label)}</label>
      ${arr
        ? `<select data-m="${k}">${optionsHTML(arr, s.meta[k])}</select>`
        : `<input type="${inputType || 'text'}" ${k === 'district' ? 'list="sy-districts"' : ''} data-m="${k}" value="${esc(s.meta[k])}">`
      }
    </div>
  `).join('');

  const schoolFields = [
    ['district', 'مديرية التربية'],
    ['school', 'المدرسة'],
    ['country', 'الدولة'],
    ['ministry', 'الوزارة']
  ];
  const classFields = [
    ['grade', 'الصف', GRADES],
    ['subject', 'المادة', SUBJECTS],
    ['division', 'الشعبة'],
    ['semester', 'الفصل الدراسي', ['الأول', 'الثاني', 'الثالث', 'نهائي']],
    ['year', 'العام الدراسي']
  ];
  const examFields = [
    ['type', 'نوع الامتحان'],
    ['date', 'التاريخ', null, 'date'],
    ['duration', 'المدة الزمنية'],
    ['total', 'الدرجة الكلية', null, 'number'],
    ['teacher', 'المدرس / واضع الأسئلة'],
    ['reviewer', 'مدقق الورقة / رئيس القسم']
  ];

  const lessons = getCurriculumLessonsSafe(s.meta.grade, s.meta.subject);
  const lessonOptions = [{ id: '', title: '— بدون درس محدد —', unit: '' }, ...lessons];
  if (s.meta.lessonId && !lessons.some((l) => l.id === s.meta.lessonId)) {
    s.meta.lessonId = '';
    s.meta.lessonTitle = '';
  }
  if (!Array.isArray(s.meta.unitIds)) s.meta.unitIds = [];
  const allUnitsList = (typeof getAllUnits === 'function') ? getAllUnits(s.meta.grade, s.meta.subject) : [];
  const semesterUnits = syncUnitIdsToSemester(!s.meta.unitIds.length);
  const semKey = (typeof normalizeSemesterKey === 'function') ? normalizeSemesterKey(s.meta.semester) : s.meta.semester;
  const selectedCount = s.meta.unitIds.length;
  const unitsBySem = {
    الأول: allUnitsList.filter((u) => u.semester === 'الأول' || u.semester === 'سنوي'),
    الثاني: allUnitsList.filter((u) => u.semester === 'الثاني' || u.semester === 'سنوي'),
    أخرى: allUnitsList.filter((u) => !['الأول', 'الثاني', 'سنوي'].includes(u.semester))
  };

  const renderUnitGroup = (title, list, emphasize) => {
    if (!list.length) return '';
    return `
      <div class="units-group ${emphasize ? 'is-active-sem' : ''}">
        <div class="units-group-title">${esc(title)}</div>
        <div class="units-grid">
          ${list.map((u) => `
            <label class="unit-check">
              <input type="checkbox" data-unit-id="${esc(u.id)}" ${s.meta.unitIds.includes(u.id) ? 'checked' : ''}>
              <span>
                <strong>${esc(u.name)}</strong>
                <small>${esc([u.book, u.semester === 'سنوي' ? 'طوال العام' : ''].filter(Boolean).join(' • '))}</small>
              </span>
            </label>
          `).join('')}
        </div>
      </div>
    `;
  };

  $('fields').className = 'grouped-fields';
  $('fields').innerHTML = `
    <div class="form-group">
      <div class="form-group-title">الصف والمادة والفصل</div>
      <div class="grid-compact">${renderGroup(classFields)}</div>
      <div class="lesson-picker-row">
        <div class="units-panel">
          <div class="units-panel-head">
            <label>الوحدات المضمّنة في الامتحان</label>
            <div class="units-actions">
              <button type="button" class="secondary small-btn" id="units-select-sem">وحدات الفصل الحالي</button>
              <button type="button" class="secondary small-btn" id="units-select-all">كل الوحدات</button>
              <button type="button" class="secondary small-btn" id="units-clear">مسح</button>
            </div>
          </div>
          ${allUnitsList.length ? `
            ${renderUnitGroup(`فصل الأول${semKey === 'الأول' ? ' (الفصل المحدد)' : ''}`, unitsBySem.الأول, semKey === 'الأول')}
            ${renderUnitGroup(`فصل الثاني${semKey === 'الثاني' ? ' (الفصل المحدد)' : ''}`, unitsBySem.الثاني.filter((u) => u.semester !== 'سنوي'), semKey === 'الثاني')}
            ${renderUnitGroup('وحدات أخرى', unitsBySem.أخرى, false)}
            <p class="muted" style="margin:8px 0 0;font-size:12px">محدد للامتحان: <strong>${selectedCount}</strong> وحدة — الفصل الحالي «${esc(s.meta.semester)}» يقترح تلقائياً وحداته عند التغيير.</p>
          ` : `
            <p class="muted" style="margin:8px 0 0">لا يوجد فهرس وحدات لهذه المادة/الصف بعد. سيُستخدم النموذج العام للمادة.</p>
          `}
        </div>
        <div style="margin-top:12px">
          <label for="meta-lesson">تركيز على درس محدد (اختياري)</label>
          <select id="meta-lesson" data-m-lesson="1">
            ${lessonOptions.map((l) => `
              <option value="${esc(l.id)}" ${l.id === (s.meta.lessonId || '') ? 'selected' : ''}>
                ${esc(l.id ? `${l.unit}: ${l.title}` : l.title)}
              </option>
            `).join('')}
          </select>
        </div>
      </div>
    </div>
    <div class="form-group">
      <div class="form-group-title">تفاصيل الاختبار واللجنة</div>
      <div class="grid-compact">${renderGroup(examFields)}</div>
    </div>
    <details class="form-group" ${!s.meta.school ? 'open' : ''}>
      <summary class="form-group-title" style="cursor:pointer;margin-bottom:0">بيانات المدرسة والمديرية (${esc(s.meta.school || 'غير محددة')})</summary>
      <div class="grid-compact" style="margin-top:10px">${renderGroup(schoolFields)}</div>
    </details>
  `;

  if ($('sy-districts')) {
    $('sy-districts').innerHTML = SY_DISTRICTS.map((d) => `<option value="${esc(d)}">`).join('');
  }

  document.querySelectorAll('[data-m]').forEach((el) => {
    el.oninput = el.onchange = () => {
      const key = el.dataset.m;
      s.meta[key] = el.value;
      if (key === 'grade' || key === 'subject' || key === 'semester') {
        s.meta.lessonId = '';
        s.meta.lessonTitle = '';
        s.meta.unitIds = [];
        syncUnitIdsToSemester(true);
        if (key === 'semester' && s.meta.semester === 'الأول') s.meta.type = 'امتحان الفصل الأول';
        if (key === 'semester' && s.meta.semester === 'الثاني') s.meta.type = 'امتحان الفصل الثاني';
        if (key === 'semester' && (s.meta.semester === 'نهائي' || s.meta.semester === 'الثالث')) {
          s.meta.type = s.meta.semester === 'نهائي' ? 'امتحان نهائي' : s.meta.type;
        }
        saveAll();
        renderFields();
        return;
      }
      saveAll();
    };
  });

  const lessonSel = document.querySelector('[data-m-lesson]');
  if (lessonSel) {
    lessonSel.onchange = () => {
      const lesson = findCurriculumLessonSafe(s.meta.grade, s.meta.subject, lessonSel.value);
      s.meta.lessonId = lessonSel.value || '';
      s.meta.lessonTitle = lesson ? lesson.title : '';
      saveAll();
      if ($('q-context-info')) drawQuestions();
    };
  }

  const bindUnitChecks = () => {
    document.querySelectorAll('[data-unit-id]').forEach((inp) => {
      inp.onchange = () => {
        const id = inp.getAttribute('data-unit-id');
        const set = new Set(s.meta.unitIds || []);
        if (inp.checked) set.add(id); else set.delete(id);
        s.meta.unitIds = [...set];
        saveAll();
        if ($('q-context-info')) drawQuestions();
      };
    });
  };
  bindUnitChecks();

  $('units-select-sem')?.addEventListener('click', () => {
    s.meta.unitIds = getUnitsForSemesterSafe(s.meta.grade, s.meta.subject, s.meta.semester).map((u) => u.id);
    saveAll();
    renderFields();
  });
  $('units-select-all')?.addEventListener('click', () => {
    s.meta.unitIds = allUnitsList.map((u) => u.id);
    saveAll();
    renderFields();
  });
  $('units-clear')?.addEventListener('click', () => {
    s.meta.unitIds = [];
    saveAll();
    renderFields();
  });

  // شعار المدرسة
  if (s.logo) {
    $('logo-preview').src = s.logo;
    $('logo-preview-wrap').hidden = false;
  } else {
    $('logo-preview-wrap').hidden = true;
  }

  // خيارات التنسيق مقسمة لبطاقات منظمة
  const renderStyleGroup = (list) => list.map(([k, label, arr, inputType]) => {
    if (Array.isArray(arr) && Array.isArray(arr[0])) {
      return `<div><label>${esc(label)}</label><select data-s="${k}">${
        arr.map(([v, t]) => `<option value="${v}" ${s.style[k] === v ? 'selected' : ''}>${esc(t)}</option>`).join('')
      }</select></div>`;
    }
    if (Array.isArray(arr)) {
      return `<div><label>${esc(label)}</label><select data-s="${k}">${optionsHTML(arr, s.style[k])}</select></div>`;
    }
    if (inputType === 'color') {
      return `<div><label>${esc(label)}</label><div class="color-field"><input type="color" data-s="${k}" value="${esc(s.style[k])}"><span id="color-hex-${k}">${esc(s.style[k])}</span></div></div>`;
    }
    return `<div><label>${esc(label)}</label><input type="${inputType || 'text'}" data-s="${k}" value="${esc(s.style[k])}"></div>`;
  }).join('');

  const fontGroup = [
    ['font', 'نوع الخط', ['Cairo', 'Arial', 'Tahoma', 'Segoe UI', 'Traditional Arabic', 'Amiri', 'Times New Roman']],
    ['size', 'حجم الخط (px)', null, 'number'],
    ['color', 'لون النص', null, 'color'],
    ['lines', 'سطور الإجابة الافتراضية', null, 'number']
  ];
  const textLayoutGroup = [
    ['footer', 'نص التذييل'],
    ['note', 'ملاحظة / تعليمات للطالب']
  ];

  const borderCards = [
    ['syrian', 'الإطار السوري', 'vp-syrian'],
    ['simple', 'إطار بسيط', 'vp-simple'],
    ['double', 'إطار مزدوج', 'vp-double'],
    ['none', 'بدون إطار', 'vp-none']
  ].map(([v, lbl, cls]) => `
    <button type="button" class="visual-pick-card ${s.style.border === v ? 'active' : ''}" onclick="setStyleVal('border','${v}')">
      <div class="vp-thumb ${cls}"><div class="vp-line"></div><div class="vp-line" style="width:70%"></div></div>
      <span>${lbl}</span>
    </button>
  `).join('');

  const colCards = `
    <button type="button" class="visual-pick-card ${s.style.columns === '1' ? 'active' : ''}" onclick="setStyleVal('columns','1')">
      <div class="vp-thumb vp-simple"><div class="vp-line"></div><div class="vp-line"></div><div class="vp-line"></div></div>
      <span>عمود واحد</span>
    </button>
    <button type="button" class="visual-pick-card ${s.style.columns === '2' ? 'active' : ''}" onclick="setStyleVal('columns','2')">
      <div class="vp-thumb vp-simple vp-thumb-cols"><div class="vp-line"></div><div class="vp-line"></div><div class="vp-line"></div><div class="vp-line"></div></div>
      <span>عمودان</span>
    </button>
  `;

  $('styles').className = 'grouped-fields';
  $('styles').innerHTML = `
    <div class="form-group">
      <div class="form-group-title">الخط والألوان والسطور</div>
      <div class="grid-compact">${renderStyleGroup(fontGroup)}</div>
    </div>
    <div class="form-group">
      <div class="form-group-title">إطار الورقة</div>
      <div class="visual-picker-grid">${borderCards}</div>
    </div>
    <div class="form-group">
      <div class="form-group-title">تخطيط الأسئلة والتذييل</div>
      <div class="visual-picker-grid" style="margin-bottom:12px">${colCards}</div>
      <div class="grid-compact">${renderStyleGroup(textLayoutGroup)}</div>
    </div>
  `;

  document.querySelectorAll('[data-s]').forEach((el) => {
    el.oninput = el.onchange = () => {
      s.style[el.dataset.s] = el.value;
      const hex = $(`color-hex-${el.dataset.s}`);
      if (hex) hex.textContent = el.value;
      saveAll();
    };
  });
}

function removeLogo() {
  s.logo = '';
  $('logo').value = '';
  renderFields();
  saveAll();
  toast('تمت إزالة الشعار');
}

async function saveSchoolProfile() {
  const profile = {
    meta: {
      country: s.meta.country,
      ministry: s.meta.ministry,
      district: s.meta.district,
      school: s.meta.school,
      teacher: s.meta.teacher,
      reviewer: s.meta.reviewer
    },
    logo: s.logo || ''
  };
  await dbSet('sySchoolProfile', profile);
  toast('تم حفظ بيانات المدرسة والمدرس كإعداد افتراضي دائم', 'ok');
}

function getOfficialSyrianMark(presetKey, subject) {
  if (presetKey === 'ninth') {
    const map = {
      'اللغة العربية': 600, 'الرياضيات': 600, 'العلوم': 400, 'الفيزياء': 400,
      'الكيمياء': 400, 'اللغة الإنكليزية': 400, 'اللغة الفرنسية': 400,
      'التربية الإسلامية': 300, 'التربية المسيحية': 300, 'التاريخ': 200,
      'الجغرافيا': 200
    };
    return map[subject] || 400;
  }
  if (presetKey === 'bac_sci') {
    const map = {
      'الرياضيات': 600, 'اللغة العربية': 400, 'الفيزياء': 400, 'الكيمياء': 300,
      'علم الأحياء': 300, 'اللغة الإنكليزية': 300, 'اللغة الفرنسية': 200,
      'التربية الإسلامية': 200, 'التربية المسيحية': 200
    };
    return map[subject] || 400;
  }
  if (presetKey === 'bac_lit') {
    const map = {
      'اللغة العربية': 600, 'الفلسفة': 300, 'التاريخ': 300, 'الجغرافيا': 300,
      'اللغة الإنكليزية': 300, 'اللغة الفرنسية': 200,
      'التربية الإسلامية': 200, 'التربية المسيحية': 200
    };
    return map[subject] || 300;
  }
  return 100;
}

function setStyleVal(key, val) {
  s.style[key] = val;
  saveAll();
  renderFields();
}

function applyExamPreset(val) {
  if (!val) return;
  const presets = {
    quiz: { type: 'مذاكرة صفية', total: 20, duration: '30 دقيقة' },
    midterm: { type: 'امتحان الفصل الأول', total: 100, duration: 'ساعة ونصف' },
    ninth: { type: 'امتحان شهادة التعليم الأساسي', grade: 'التاسع', total: getOfficialSyrianMark('ninth', s.meta.subject), duration: 'ساعتان' },
    bac_sci: { type: 'امتحان الشهادة الثانوية العامة', grade: 'الثالث الثانوي العلمي', total: getOfficialSyrianMark('bac_sci', s.meta.subject), duration: '3 ساعات' },
    bac_lit: { type: 'امتحان الشهادة الثانوية العامة', grade: 'الثالث الثانوي الأدبي', total: getOfficialSyrianMark('bac_lit', s.meta.subject), duration: 'ساعتان ونصف' }
  };
  const p = presets[val];
  if (!p) return;
  Object.assign(s.meta, p);
  document.querySelectorAll('.preset-chip').forEach((c) => c.classList.toggle('active', c.dataset.preset === val));
  saveAll();
  renderFields();
  toast(`تم تطبيق النموذج السوري (${p.total} درجة لمادة ${s.meta.subject})`, 'ok');
}

/* واجهات آمنة لفهرس الدروس (curriculum.js) */
function getCurriculumLessonsSafe(grade, subject) {
  return (typeof getCurriculumLessons === 'function') ? getCurriculumLessons(grade, subject) : [];
}
function findCurriculumLessonSafe(grade, subject, lessonId) {
  return (typeof findCurriculumLesson === 'function') ? findCurriculumLesson(grade, subject, lessonId) : null;
}
function getUnitsForSemesterSafe(grade, subject, semester) {
  return (typeof getUnitsForSemester === 'function') ? getUnitsForSemester(grade, subject, semester) : [];
}
function syncUnitIdsToSemester(resetIfEmpty = false) {
  const available = getUnitsForSemesterSafe(s.meta.grade, s.meta.subject, s.meta.semester);
  const availIds = new Set(available.map((u) => u.id));
  let ids = Array.isArray(s.meta.unitIds) ? s.meta.unitIds.filter((id) => availIds.has(id)) : [];
  if (!ids.length && (resetIfEmpty || !s.meta.unitIds || !s.meta.unitIds.length)) {
    ids = available.map((u) => u.id);
  }
  s.meta.unitIds = ids;
  return available;
}

function getGradeStage(grade) {
  if (['الأول', 'الثاني', 'الثالث', 'الرابع'].includes(grade)) return 'cycle1';
  if (['الخامس', 'السادس', 'السابع', 'الثامن'].includes(grade)) return 'cycle2';
  if (grade === 'التاسع') return 'ninth';
  if (['الثالث الثانوي العلمي', 'الثالث الثانوي الأدبي'].includes(grade)) return 'bac';
  return 'sec';
}

function getSyrianTemplate(grade, subject) {
  const stage = getGradeStage(grade);
  const isLit = grade.includes('الأدبي');

  if (subject === 'اللغة العربية') {
    if (stage === 'cycle1') {
      return [
        { type: 'تحليل نص', weight: 30, text: 'أولاً: اقرأ النص الآتي قراءة متأنية ثم أجب عن الأسئلة:' },
        { type: 'أكمل الفراغ', weight: 25, text: 'ثانياً: أكمل الفراغات الآتية بالكلمة المناسبة مما بين القوسين:' },
        { type: 'مزاوجة', weight: 20, text: 'ثالثاً: صل الكلمة في العمود (أ) بضدها أو مرادفها في العمود (ب):' },
        { type: 'مقالي', weight: 25, text: 'رابعاً: الإملاء والخط — اكتب الجملة الآتية بخط واضح ومرتب:' }
      ];
    }
    if (stage === 'cycle2') {
      return [
        { type: 'تحليل نص', weight: 25, text: 'أولاً: القراءة والنصوص — اقرأ الأبيات أو النص الآتي ثم أجب:' },
        { type: 'إعراب', weight: 30, text: 'ثانياً: القواعد والإعراب — أعرب ما تحته خط إعراباً تاماً:' },
        { type: 'اختيار من متعدد', weight: 20, text: 'ثالثاً: الإملاء والصرف — اختر الإجابة الصحيحة مما يأتي:' },
        { type: 'مقالي', weight: 25, text: 'رابعاً: التعبير الكتابي — اكتب موضوعاً مترابطاً حول:' }
      ];
    }
    if (stage === 'ninth') {
      return [
        { type: 'تحليل نص', weight: 30, text: 'أولاً: النصوص الأدبية والقراءة — اقرأ النص الشعري الآتي ثم أجب عن الأسئلة (الفكرة، الشعور، الصورة البيانية):' },
        { type: 'إعراب', weight: 30, text: 'ثانياً: قواعد اللغة العربية — أعرب ما تحته خط إعراب مفردات وما بين قوسين إعراب جمل، ثم استخرج:' },
        { type: 'اختيار من متعدد', weight: 15, text: 'ثالثاً: الإملاء والتطبيقات اللغوية — اختر الإجابة الصحيحة:' },
        { type: 'مقالي', weight: 25, text: 'رابعاً: التعبير الكتابي (الوظيفي أو الإبداعي) — اكتب في الموضوع الآتي:' }
      ];
    }
    return [
      { type: 'تحليل نص', weight: 30, text: `أولاً: البنية الفكرية والعاطفية والفنية (${isLit ? 'تخصص أدبي موسع' : 'المنهاج الثانوي'}) — اقرأ النص الآتي ثم أجب:` },
      { type: 'إعراب', weight: 25, text: 'ثانياً: القواعد النحوية والصرفية — أعرب ما تحته خط مفردات وما بين قوسين جملاً، وعلل:' },
      { type: 'تحليل نص', weight: 20, text: 'ثالثاً: القراءة والمطالعة أو البلاغة والموسيقا الشعرية:' },
      { type: 'مقالي', weight: 25, text: 'رابعاً: التعبير الأدبي أو الإبداعي — اكتب مقالاً أدبياً متكاملاً في الموضوع الآتي:' }
    ];
  }

  if (subject === 'الرياضيات') {
    if (stage === 'cycle1') {
      return [
        { type: 'أكمل الفراغ', weight: 25, text: 'أولاً: أوجد ناتج العمليات الحسابية الآتية:' },
        { type: 'اختيار من متعدد', weight: 25, text: 'ثانياً: اختر الإجابة الصحيحة مما يأتي:' },
        { type: 'مزاوجة', weight: 20, text: 'ثالثاً: صل كل عملية حسابية بناتجها الصحيح:' },
        { type: 'مسألة', weight: 30, text: 'رابعاً: حل المسألة الحياتية الآتية:' }
      ];
    }
    if (stage === 'cycle2') {
      return [
        { type: 'اختيار من متعدد', weight: 25, text: 'أولاً: اختر الإجابة الصحيحة مما يأتي:' },
        { type: 'مسألة', weight: 25, text: 'ثانياً: تمرين جبر (بسط العبارات / حل المعادلة الآتية):' },
        { type: 'مسألة', weight: 25, text: 'ثالثاً: تمرين هندسة (احسب الأطوال والزوايا وبرهن أن):' },
        { type: 'مسألة', weight: 25, text: 'رابعاً: حل المسألة الآتية:' }
      ];
    }
    if (stage === 'ninth') {
      return [
        { type: 'اختيار من متعدد', weight: 20, text: 'أولاً: الأسئلة الموضوعية — اختر الإجابة الصحيحة في كل مما يأتي:' },
        { type: 'مسألة', weight: 30, text: 'ثانياً: تمارين الجبر والهندسة (أجب عن التمارين الأربعة الآتية):' },
        { type: 'مسألة', weight: 25, text: 'ثالثاً: المسألة الأولى (جبر — جملة معادلتين / تابع / نسب):' },
        { type: 'مسألة', weight: 25, text: 'رابعاً: المسألة الثانية (هندسة — دائرة / تشابه / فيثاغورس):' }
      ];
    }
    return [
      { type: 'اختيار من متعدد', weight: 20, text: 'أولاً: اختر الإجابة الصحيحة في كل مما يأتي:' },
      { type: 'مسألة', weight: 25, text: isLit ? 'ثانياً: تمرين متتاليات / احتمالات:' : 'ثانياً: تمرين تحليل رياضي (نهايات / متتاليات / تكامل):' },
      { type: 'مسألة', weight: 25, text: isLit ? 'ثالثاً: تمرين إحصاء / معادلات:' : 'ثالثاً: تمرين هندسة تحليلية / أشعة في الفراغ / أعداد عقدية:' },
      { type: 'مسألة', weight: 30, text: 'رابعاً: المسألة الشاملة (ادرس تغيرات التابع ونظم جدولاً بها ثم ارسم خطه البياني):' }
    ];
  }

  if (subject === 'الفيزياء' || subject === 'الكيمياء') {
    if (stage === 'cycle2' || stage === 'ninth') {
      return [
        { type: 'اختيار من متعدد', weight: 25, text: 'أولاً: اختر الإجابة الصحيحة مما يأتي:' },
        { type: 'علل', weight: 25, text: 'ثانياً: أعطِ تفسيراً علمياً لكل مما يأتي:' },
        { type: 'مقالي', weight: 20, text: subject === 'الكيمياء' ? 'ثالثاً: اكتب المعادلات الكيميائية الموزونة الآتية:' : 'ثالثاً: أجب عن الأسئلة النظرية الآتية:' },
        { type: 'مسألة', weight: 30, text: 'رابعاً: حل المسألة الآتية مع كتابة القوانين والواحدات:' }
      ];
    }
    return [
      { type: 'اختيار من متعدد', weight: 20, text: 'أولاً: اختر الإجابة الصحيحة مما يأتي:' },
      { type: 'علل', weight: 25, text: subject === 'الكيمياء' ? 'ثانياً: علل واكتب المعادلات الكيميائية المعبرة عن التفاعلات الآتية:' : 'ثانياً: أجب عن الأسئلة النظرية الآتية (استنتاج / تعليل):' },
      { type: 'مسألة', weight: 25, text: 'ثالثاً: المسألة الأولى:' },
      { type: 'مسألة', weight: 30, text: 'رابعاً: المسألة الثانية:' }
    ];
  }

  if (subject === 'العلوم' || subject === 'علم الأحياء') {
    if (stage === 'cycle1') {
      return [
        { type: 'صح أو خطأ', weight: 25, text: 'أولاً: ضع إشارة (✓) أو (✗) أمام العبارات الآتية:' },
        { type: 'مزاوجة', weight: 25, text: 'ثانياً: صل كل صورة أو عبارة بما يناسبها:' },
        { type: 'أكمل الفراغ', weight: 25, text: 'ثالثاً: اختر الكلمة المناسبة وأكمل الفراغ:' },
        { type: 'رسم', weight: 25, text: 'رابعاً: سمِّ الأجزاء المشار إليها على الرسم الآتي:' }
      ];
    }
    return [
      { type: 'اختيار من متعدد', weight: 25, text: 'أولاً: اختر الإجابة الصحيحة مما يأتي:' },
      { type: 'علل', weight: 25, text: 'ثانياً: أعطِ تفسيراً علمياً دقيقاً لما يأتي:' },
      { type: 'قارن', weight: 25, text: 'ثالثاً: قارن بين ما يأتي (أو اذكر موقع ووظيفة كل مما يأتي):' },
      { type: subject === 'علم الأحياء' && stage === 'bac' ? 'مسألة' : 'مقالي', weight: 25, text: subject === 'علم الأحياء' && stage === 'bac' ? 'رابعاً: حل مسألة الوراثة الآتية:' : 'رابعاً: رتب المراحل أو سمِّ المسميات على الشكل:' }
    ];
  }

  if (subject === 'اللغة الإنكليزية' || subject === 'اللغة الفرنسية') {
    const isFr = subject === 'اللغة الفرنسية';
    if (stage === 'cycle1') {
      return [
        { type: 'مزاوجة', weight: 30, text: isFr ? '1. Reliez les mots aux images / traductions:' : '1. Match the words with their meanings:' },
        { type: 'أكمل الفراغ', weight: 35, text: isFr ? '2. Complétez avec le mot convenable:' : '2. Fill in the missing letters / words:' },
        { type: 'اختيار من متعدد', weight: 35, text: isFr ? '3. Choisissez la bonne réponse:' : '3. Choose the correct answer:' }
      ];
    }
    return [
      { type: 'تحليل نص', weight: 30, text: isFr ? 'I. Compréhension écrite (Lisez le texte puis répondez):' : 'I. Read the following text then answer the questions:' },
      { type: 'اختيار من متعدد', weight: 25, text: isFr ? 'II. Grammaire (Choisissez la bonne réponse):' : 'II. Grammar — Choose the correct answer:' },
      { type: 'أكمل الفراغ', weight: 20, text: isFr ? 'III. Vocabulaire et dialogue — Complétez:' : 'III. Vocabulary & Dialogue — Fill in the blanks:' },
      { type: 'مقالي', weight: 25, text: isFr ? 'IV. Expression écrite (Rédigez un paragraphe):' : 'IV. Writing — Write a well-organized paragraph about:' }
    ];
  }

  if (subject === 'التربية الإسلامية' || subject === 'التربية المسيحية') {
    return [
      { type: 'أكمل الفراغ', weight: 25, text: subject === 'التربية الإسلامية' ? 'أولاً: القرآن الكريم — أكمل الآيات الكريمة الآتية مع الضبط:' : 'أولاً: النصوص الدينية — أكمل النص الآتي:' },
      { type: 'مقالي', weight: 25, text: 'ثانياً: الفهم والتفسير — اشرح المفردات والمعنى الإجمالي:' },
      { type: 'اختيار من متعدد', weight: 25, text: 'ثالثاً: العقيدة والأحكام — اختر الإجابة الصحيحة:' },
      { type: 'علل', weight: 25, text: 'رابعاً: القيم والسيرة — علل واستنتج الدروس المستفادة:' }
    ];
  }

  if (['التاريخ', 'الجغرافيا', 'الفلسفة', 'الدراسات الاجتماعية'].includes(subject)) {
    return [
      { type: 'اختيار من متعدد', weight: 25, text: 'أولاً: اختر الإجابة الصحيحة مما يأتي:' },
      { type: 'علل', weight: 25, text: 'ثانياً: علل ما يأتي تعليلاً علمياً (أو تاريخياً / جغرافياً) دقيقاً:' },
      { type: 'قارن', weight: 25, text: 'ثالثاً: قارن بين ما يأتي (أو حلل النص / الخريطة الآتية):' },
      { type: 'مقالي', weight: 25, text: 'رابعاً: أجب عن الموضوع المقالي الآتي:' }
    ];
  }

  if (subject === 'المعلوماتية') {
    return [
      { type: 'اختيار من متعدد', weight: 25, text: 'أولاً: اختر الإجابة الصحيحة مما يأتي:' },
      { type: 'صح أو خطأ', weight: 25, text: 'ثانياً: ضع إشارة (✓) أو (✗) أمام العبارات البرمجية/التقنية الآتية:' },
      { type: 'مقالي', weight: 25, text: 'ثالثاً: تتبع الخوارزمية أو المقطع البرمجي الآتي واكتب المخرجات:' },
      { type: 'مسألة', weight: 25, text: 'رابعاً: اكتب خوارزمية أو برنامجاً يقوم بما يلي:' }
    ];
  }

  return [
    { type: 'اختيار من متعدد', weight: 25, text: 'أولاً: اختر الإجابة الصحيحة مما يأتي:' },
    { type: 'صح أو خطأ', weight: 25, text: 'ثانياً: ضع إشارة (✓) أمام العبارة الصحيحة وإشارة (✗) أمام العبارة المغلوطة:' },
    { type: 'علل', weight: 25, text: 'ثالثاً: علل ما يأتي:' },
    { type: 'مقالي', weight: 25, text: 'رابعاً: أجب عن السؤال الآتي:' }
  ];
}

function resolveSelectedLesson(lessonId) {
  if (!lessonId) return null;
  return findCurriculumLessonSafe(s.meta.grade, s.meta.subject, lessonId);
}

function withExamFigures(items) {
  if (typeof attachFiguresToExamItems === 'function') {
    return attachFiguresToExamItems(items, s.meta.subject);
  }
  return items;
}

function buildTemplateItems(lesson) {
  const unitIds = Array.isArray(s.meta.unitIds) ? s.meta.unitIds : [];
  let items = null;
  if (unitIds.length && typeof composeExamFromUnits === 'function') {
    items = composeExamFromUnits(s.meta.grade, s.meta.subject, unitIds, { lesson });
  }
  if ((!items || !items.length) && typeof getOfficialStyleExam === 'function') {
    items = getOfficialStyleExam(s.meta.grade, s.meta.subject, lesson);
  }
  if ((!items || !items.length) && lesson && typeof getLessonBoundTemplate === 'function') {
    items = getLessonBoundTemplate(s.meta.grade, s.meta.subject, lesson);
  }
  if (!items || !items.length) items = getSyrianTemplate(s.meta.grade, s.meta.subject);
  return withExamFigures(items);
}

function applyTemplateFromItems(items, lesson) {
  pushUndo();
  const total = Math.max(0, Math.round(Number(s.meta.total) || 0));
  const markSum = items.reduce((a, it) => a + (Number(it.mark) > 0 ? Number(it.mark) : 0), 0);
  const weightSum = items.reduce((a, it) => a + (it.weight || 1), 0);
  let assigned = 0;

  s.meta.lessonId = lesson?.id || '';
  s.meta.lessonTitle = lesson?.title || '';

  // لا تُدرج ملاحظة الوحدات تلقائياً على ورقة الامتحان
  if (s.style.note && String(s.style.note).includes('يشمل الامتحان الوحدات')) {
    s.style.note = '';
  }
  // ورقة الإنكليزي/الفرنسي عمود واحد واتجاه LTR أوضح للأسئلة
  if (isLatinLangExam(s.meta.subject)) {
    s.style.columns = '1';
  }
  // مواءمة الدرجة الكلية مع مجموع الورقة الوزارية عند التوليد
  const paperMarks = items.reduce((a, it) => a + (Number(it.mark) > 0 ? Number(it.mark) : (Number(it.weight) || 0)), 0);
  if (paperMarks >= 80 && paperMarks <= 120) {
    s.meta.total = Math.round(paperMarks);
  }

  s.q = items.map((it, idx) => {
    // sideImage يأتي من withExamFigures بعد فلترة المادة — لا تخلط أشكالاً
    const figOk = !it.figure || (typeof figureAllowedForSubject === 'function' && figureAllowedForSubject(it.figure, s.meta.subject));
    const finalSrc = (figOk && it.sideImage) ? it.sideImage : '';
    const figKey = (figOk && it.figure) ? String(it.figure) : '';
    const freshSrc = (figKey && typeof getFigureSrc === 'function' && getFigureSrc(figKey)) || finalSrc;
    const q = normalizeQuestion({
      type: it.type,
      text: it.text,
      answer: it.answer || '',
      options: it.options,
      correctIndex: it.correctIndex,
      tfAnswer: it.tfAnswer,
      pairs: it.pairs,
      difficulty: it.difficulty || 'متوسط',
      figure: figKey,
      sideImage: freshSrc,
      sideImagePos: freshSrc ? (it.sideImagePos || 'left') : 'left',
      sideImageWidth: freshSrc ? (it.sideImageWidth || '32%') : '32%',
      sideCaption: freshSrc ? (it.sideCaption || '') : ''
    });
    const raw = markSum > 0 ? (Number(it.mark) || 0) : (it.weight || 1);
    const denom = markSum > 0 ? markSum : weightSum;
    if (idx === items.length - 1) {
      q.mark = Math.max(0, total - assigned);
    } else {
      q.mark = denom ? Math.round((total * raw) / denom) : 0;
      assigned += q.mark;
    }
    return q;
  });

  saveAll();
  renderFields();
  drawQuestions();
  showTab('questions');
  const nUnits = (s.meta.unitIds || []).length;
  const label = lesson
    ? `${s.meta.subject} — ${lesson.title}`
    : `${s.meta.subject} — الصف ${s.meta.grade}`;
  toast(nUnits
    ? `تم توليد نموذج احترافي من ${nUnits} وحدة: ${label}`
    : `تم إنشاء نموذج: ${label}`, 'ok');
}

function applyTemplate() {
  const unitIds = Array.isArray(s.meta.unitIds) ? [...s.meta.unitIds] : [];
  const units = unitIds
    .map((id) => (typeof getUnitById === 'function' ? getUnitById(s.meta.grade, s.meta.subject, id) : null))
    .filter(Boolean);
  const unitsLabel = units.length
    ? units.map((u) => u.name).join('، ')
    : 'كل النموذج العام للمادة';

  const runGenerate = (lessonId) => {
    const lesson = resolveSelectedLesson(lessonId);
    const items = buildTemplateItems(lesson);
    const run = () => applyTemplateFromItems(items, lesson);
    if (s.q.length && s.q.some((q) => stripHTML(q.text))) {
      confirmModal(
        'توليد نموذج امتحان',
        `سيتم استبدال الأسئلة الحالية بنموذج (${s.meta.subject} — فصل ${s.meta.semester}) يشمل: ${unitsLabel}. هل أنت متأكد؟`,
        run
      );
    } else {
      run();
    }
  };

  openModal({
    title: `توليد نموذج احترافي — ${s.meta.subject}`,
    wide: true,
    bodyHTML: `
      <p style="margin-top:0"><strong>الصف:</strong> ${esc(s.meta.grade)} — <strong>الفصل:</strong> ${esc(s.meta.semester)}</p>
      <p class="muted">الوحدات المحددة (${units.length}): ${esc(unitsLabel)}</p>
      <p class="muted" style="font-size:12px">عدّل الوحدات من شاشة البيانات إن لزم، ثم أكّد التوليد. الأسئلة بأسلوب وزاري ومربوطة بالوحدات — قابلة للتعديل.</p>
      <div class="starter-list" id="lesson-pick-list">
        <button type="button" class="starter-btn" data-lesson-id="">
          <strong>توليد الآن من الوحدات المحددة</strong>
          <span>ورقة كاملة: اختيار • صح/غلط • مقالي • مسائل</span>
        </button>
        ${getCurriculumLessonsSafe(s.meta.grade, s.meta.subject).slice(0, 8).map((l) => `
          <button type="button" class="starter-btn" data-lesson-id="${esc(l.id)}">
            <strong>توليد + تركيز درس: ${esc(l.title)}</strong>
            <span>${esc(l.unit)}</span>
          </button>
        `).join('')}
      </div>
    `,
    buttons: [
      { text: 'إلغاء', className: 'secondary', onClick: closeModal },
      {
        text: 'وحدات الفصل الحالي ثم توليد',
        onClick: () => {
          s.meta.unitIds = getUnitsForSemesterSafe(s.meta.grade, s.meta.subject, s.meta.semester).map((u) => u.id);
          saveAll();
          closeModal();
          runGenerate(s.meta.lessonId || '');
          renderFields();
        }
      }
    ]
  });

  document.querySelectorAll('#lesson-pick-list [data-lesson-id]').forEach((btn) => {
    btn.onclick = () => {
      closeModal();
      runGenerate(btn.getAttribute('data-lesson-id') || '');
    };
  });
}

// =========================================
// 2. Questions Editor & Rich Toolbar
// =========================================
function getQuestionStarters(grade, subject) {
  const stage = getGradeStage(grade);
  const lesson = resolveSelectedLesson(s.meta.lessonId);
  const templateItems = lesson
    ? getLessonBoundTemplate(grade, subject, lesson)
    : getSyrianTemplate(grade, subject);
  const base = templateItems.map((it) => ({
    title: lesson
      ? `${it.type} — ${lesson.title}`
      : `${it.type} — قالب ${subject} (${grade})`,
    type: it.type,
    text: it.text
  }));

  const extras = [];
  if (lesson) {
    extras.push({
      title: `سؤال حر عن «${lesson.title}»`,
      type: 'مقالي',
      text: `أجب عن السؤال الآتي المتعلق بدرس «${lesson.title}»:`
    });
  }
  if (subject === 'اللغة العربية') {
    extras.push(
      { title: 'علل إملاءً (همزة / تاء / ألف لينة)', type: 'علل', text: 'علّل كتابة الهمزة (أو التاء / الألف اللينة) في الكلمات الآتية:' },
      { title: 'صورة بيانية ومحسن بديعي', type: 'تحليل نص', text: 'استخرج من البيت الآتي صورة بيانية وحدد نوعها، ثم استخرج محسناً بديعياً:' }
    );
  } else if (subject === 'الرياضيات') {
    extras.push(
      { title: 'اختر الإجابة الصحيحة (4 خيارات)', type: 'اختيار من متعدد', text: 'اختر الإجابة الصحيحة مما يأتي:' },
      { title: stage === 'cycle1' ? 'أوجد ناتج العمليات' : 'برهن / أثبت صحة العلاقة', type: 'مسألة', text: stage === 'cycle1' ? 'أوجد ناتج العمليات الحسابية الآتية:' : 'أثبت صحة العلاقة الآتية:' }
    );
  } else if (subject === 'الفيزياء' || subject === 'الكيمياء') {
    extras.push(
      { title: 'قارن بين مفهومين أو ظاهرتين', type: 'قارن', text: 'قارن في جدول بين كل مما يأتي من حيث:' },
      { title: 'تفسير علمي (علل)', type: 'علل', text: 'أعطِ تفسيراً علمياً دقيقاً لما يأتي:' }
    );
  } else if (subject === 'اللغة الإنكليزية' || subject === 'اللغة الفرنسية') {
    extras.push(
      { title: 'True / False', type: 'صح أو خطأ', text: subject === 'اللغة الفرنسية' ? 'Dites si les phrases suivantes sont vraies ou fausses:' : 'Decide whether the following statements are True or False:' }
    );
  }
  return [...base, ...extras];
}

function openAddQuestionModal() {
  const starters = getQuestionStarters(s.meta.grade, s.meta.subject);
  openModal({
    title: `إضافة سؤال — ${s.meta.subject} (${s.meta.grade})`,
    bodyHTML: `
      <p class="muted" style="margin-top:0">اختر قالباً جاهزاً متوافقاً مع المادة والصف، أو أضف سؤالاً فارغاً:</p>
      <div class="starter-list">
        ${starters.map((st, idx) => `
          <button type="button" class="starter-btn" onclick="pickStarter(${idx})">
            <strong>${esc(st.title)}</strong>
            <span>${esc(st.text)}</span>
          </button>
        `).join('')}
      </div>
    `,
    buttons: [
      { text: 'إلغاء', className: 'secondary', onClick: closeModal },
      {
        text: '+ سؤال فارغ سريع',
        className: 'primary',
        onClick: () => {
          closeModal();
          addQuestion({ type: starters[0]?.type || 'مقالي' });
        }
      }
    ]
  });
}

function pickStarter(idx) {
  const starters = getQuestionStarters(s.meta.grade, s.meta.subject);
  const st = starters[idx];
  closeModal();
  if (!st) return addQuestion();
  addQuestion({ type: st.type, text: st.text });
}

function addQuestion(qData = {}) {
  pushUndo();
  s.q.push(normalizeQuestion(qData));
  activeQIndex = s.q.length - 1;
  saveAll();
  drawQuestions();
  const cards = document.querySelectorAll('#qs .question');
  cards[cards.length - 1]?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function moveQuestion(idx, dir) {
  const target = idx + dir;
  if (target < 0 || target >= s.q.length) return;
  pushUndo();
  [s.q[idx], s.q[target]] = [s.q[target], s.q[idx]];
  activeQIndex = target;
  saveAll();
  drawQuestions();
}

function duplicateQuestion(idx) {
  pushUndo();
  const copy = normalizeQuestion(JSON.parse(JSON.stringify(s.q[idx])));
  copy.id = uid();
  s.q.splice(idx + 1, 0, copy);
  activeQIndex = idx + 1;
  saveAll();
  drawQuestions();
  toast('تم نسخ السؤال', 'ok');
}

function deleteQuestion(idx) {
  if (s.q.length === 1) {
    toast('يجب أن يحتوي الامتحان على سؤال واحد على الأقل', 'warn');
    return;
  }
  pushUndo();
  s.q.splice(idx, 1);
  activeQIndex = Math.max(0, Math.min(activeQIndex, s.q.length - 1));
  saveAll();
  drawQuestions();
}

function drawQuestions() {
  if ($('q-context-info')) {
    const unitBit = (s.meta.unitIds || []).length ? ` · ${s.meta.unitIds.length} وحدة` : '';
    $('q-context-info').textContent = `${s.meta.subject} · ${s.meta.grade} · فصل ${s.meta.semester}${unitBit}`;
  }
  $('qs').innerHTML = s.q.map((q, i) => `
    <div class="question" data-qidx="${i}">
      <div class="q-header">
        <div class="q-title-row">
          <span class="q-num-pill">${i + 1}</span>
          <div class="q-actions">
            <button type="button" class="icon-chip" onclick="moveQuestion(${i},-1)" ${i === 0 ? 'disabled' : ''} title="لأعلى" aria-label="لأعلى">↑</button>
            <button type="button" class="icon-chip" onclick="moveQuestion(${i},1)" ${i === s.q.length - 1 ? 'disabled' : ''} title="لأسفل" aria-label="لأسفل">↓</button>
            <button type="button" class="icon-chip" onclick="duplicateQuestion(${i})" title="نسخ" aria-label="نسخ">⧉</button>
            <button type="button" class="icon-chip danger-chip" onclick="deleteQuestion(${i})" title="حذف" aria-label="حذف">✕</button>
          </div>
        </div>
        <div class="q-meta-controls">
          <div><label>النوع</label><select title="نوع السؤال" onchange="changeQType(${i}, this.value)">${optionsHTML(Q_TYPES, q.type)}</select></div>
          <div><label>الدرجة</label><input type="number" min="0" step="0.5" value="${esc(q.mark)}" oninput="s.q[${i}].mark=Number(this.value)||0;saveAll()"></div>
        </div>
        <details class="q-advanced">
          <summary>خيارات إضافية</summary>
          <div class="q-meta-controls q-meta-advanced">
            <div><label>الصعوبة</label><select title="الصعوبة" onchange="s.q[${i}].difficulty=this.value;saveAll()">${optionsHTML(DIFFICULTIES, q.difficulty)}</select></div>
            <div><label>سطور الإجابة</label><input type="number" min="0" max="30" placeholder="${AUTO_NO_LINE_TYPES.has(q.type) ? 0 : s.style.lines}" value="${q.lines === null ? '' : esc(q.lines)}" oninput="s.q[${i}].lines=this.value===''?null:Math.max(0,Number(this.value)||0);saveAll()"></div>
          </div>
        </details>
      </div>

      <label>نص السؤال</label>
      <div class="edit" contenteditable="true" spellcheck="true" data-i="${i}" data-k="text">${cleanHTML(q.text)}</div>

      ${renderStructuredInputs(q, i)}

      <details class="side-fig-box" ${liveQuestionFigureSrc(q) ? 'open' : ''}>
        <summary>رسمة / شكل جانبي (رياضيات، علوم، فيزياء)</summary>
        <div class="side-fig-controls">
          <div>
            <label>رفع صورة شكل</label>
            <input type="file" accept="image/*" onchange="uploadSideImage(${i}, this)">
          </div>
          <div>
            <label>أو شكل جاهز (امتحاني)</label>
            <select onchange="pickBuiltinFigure(${i}, this.value); this.value=''">
              <option value="">— اختر شكلاً —</option>
              ${getFigurePickerOptionsHTML(s.meta.subject)}
            </select>
          </div>
          <div>
            <label>موضع الشكل</label>
            <select onchange="s.q[${i}].sideImagePos=this.value;saveAll()">
              <option value="left" ${q.sideImagePos === 'left' ? 'selected' : ''}>على اليسار</option>
              <option value="right" ${q.sideImagePos === 'right' ? 'selected' : ''}>على اليمين</option>
            </select>
          </div>
          <div>
            <label>العرض</label>
            <select onchange="s.q[${i}].sideImageWidth=this.value;saveAll()">
              <option value="25%" ${q.sideImageWidth === '25%' ? 'selected' : ''}>صغير (25%)</option>
              <option value="32%" ${q.sideImageWidth === '32%' ? 'selected' : ''}>متوسط (32%)</option>
              <option value="40%" ${q.sideImageWidth === '40%' ? 'selected' : ''}>كبير (40%)</option>
            </select>
          </div>
          <div>
            <label>تسمية الشكل</label>
            <input type="text" placeholder="مثال: الشكل (1)" value="${esc(q.sideCaption)}" oninput="s.q[${i}].sideCaption=this.value;saveAll()">
          </div>
        </div>
        ${liveQuestionFigureSrc(q) ? `
          <div class="side-fig-preview">
            <img src="${liveQuestionFigureSrc(q)}" alt="الشكل الجانبي">
            <button type="button" class="danger small-btn" onclick="removeSideImage(${i})">حذف الرسمة</button>
          </div>
        ` : ''}
      </details>

      <label>${q.type === 'اختيار من متعدد' || q.type === 'صح أو خطأ' || q.type === 'مزاوجة' ? 'توضيح إضافي في سلّم التصحيح (اختياري)' : 'الإجابة النموذجية'}</label>
      <div class="edit" contenteditable="true" spellcheck="true" data-i="${i}" data-k="answer">${cleanHTML(q.answer)}</div>
    </div>
  `).join('');

  document.querySelectorAll('#qs .edit').forEach((el) => {
    el.oninput = () => {
      s.q[el.dataset.i][el.dataset.k] = cleanHTML(el.innerHTML);
      saveAll();
    };
    el.onfocus = () => { activeQIndex = Number(el.dataset.i); };
    el.onmouseup = el.onkeyup = () => {
      const sel = getSelection();
      if (sel.rangeCount) savedRange = sel.getRangeAt(0).cloneRange();
    };
  });
}

function renderStructuredInputs(q, i) {
  if (q.type === 'اختيار من متعدد') {
    return `
      <div class="structured-box">
        <label>الخيارات (حدد الدائرة بجانب الإجابة الصحيحة)</label>
        ${q.options.map((opt, oi) => `
          <div class="option-row">
            <input type="radio" name="mcq-${i}" ${q.correctIndex === oi ? 'checked' : ''} onchange="s.q[${i}].correctIndex=${oi};saveAll()">
            <strong>${ARABIC_LETTERS[oi] || oi + 1}-</strong>
            <input type="text" value="${esc(opt)}" placeholder="نص الخيار ${ARABIC_LETTERS[oi] || oi + 1}" oninput="s.q[${i}].options[${oi}]=this.value;saveAll()">
            ${q.options.length > 2 ? `<button type="button" class="secondary small-btn" onclick="removeMcqOption(${i},${oi})">✕</button>` : ''}
          </div>
        `).join('')}
        ${q.options.length < 6 ? `<button type="button" class="secondary small-btn" onclick="addMcqOption(${i})">+ إضافة خيار</button>` : ''}
      </div>
    `;
  }

  if (q.type === 'صح أو خطأ') {
    return `
      <div class="structured-box">
        <label>الإجابة الصحيحة</label>
        <div class="inline-row">
          <select onchange="s.q[${i}].tfAnswer=this.value;saveAll()">
            <option value="صح" ${q.tfAnswer === 'صح' ? 'selected' : ''}>صح (✓)</option>
            <option value="خطأ" ${q.tfAnswer === 'خطأ' ? 'selected' : ''}>خطأ (✗)</option>
          </select>
        </div>
      </div>
    `;
  }

  if (q.type === 'مزاوجة') {
    return `
      <div class="structured-box">
        <label>أزواج المزاوجة (العمود أ يقابله العمود ب — يتم خلط العمود ب تلقائياً في ورقة الطالب)</label>
        ${q.pairs.map((p, pi) => `
          <div class="pair-row">
            <strong>${pi + 1}.</strong>
            <input type="text" value="${esc(p.left)}" placeholder="العمود (أ)" oninput="s.q[${i}].pairs[${pi}].left=this.value;saveAll()">
            <span>⟷</span>
            <input type="text" value="${esc(p.right)}" placeholder="ما يقابله في (ب)" oninput="s.q[${i}].pairs[${pi}].right=this.value;saveAll()">
            ${q.pairs.length > 2 ? `<button type="button" class="secondary small-btn" onclick="removePair(${i},${pi})">✕</button>` : ''}
          </div>
        `).join('')}
        <button type="button" class="secondary small-btn" onclick="addPair(${i})">+ إضافة زوج</button>
      </div>
    `;
  }

  return '';
}

function changeQType(i, newType) {
  pushUndo();
  s.q[i].type = newType;
  saveAll();
  drawQuestions();
}
function addMcqOption(i) {
  s.q[i].options.push('');
  saveAll();
  drawQuestions();
}
function removeMcqOption(i, oi) {
  s.q[i].options.splice(oi, 1);
  if (s.q[i].correctIndex >= s.q[i].options.length) s.q[i].correctIndex = 0;
  saveAll();
  drawQuestions();
}
function addPair(i) {
  s.q[i].pairs.push({ left: '', right: '' });
  saveAll();
  drawQuestions();
}
function removePair(i, pi) {
  s.q[i].pairs.splice(pi, 1);
  saveAll();
  drawQuestions();
}

async function uploadSideImage(i, input) {
  const file = input.files?.[0];
  if (!file) return;
  s.q[i].sideImage = await compressImage(file, 700, 0.85);
  saveAll();
  drawQuestions();
  toast('تمت إضافة الرسمة الجانبية', 'ok');
}

function getFigurePickerOptionsHTML(subject) {
  const list = (typeof listFiguresForSubject === 'function')
    ? listFiguresForSubject(subject)
    : [];
  if (!list.length) {
    return '<option value="" disabled>لا أشكال جاهزة لهذه المادة</option>';
  }
  return list.map((o) => `<option value="${esc(o.key)}">${esc(o.label)}</option>`).join('');
}

function pickBuiltinFigure(i, key) {
  const src = (typeof resolveBuiltinFigureSrc === 'function' && resolveBuiltinFigureSrc(key))
    || BUILTIN_FIGURES[key]
    || '';
  if (!key || !src) return;
  s.q[i].figure = key;
  s.q[i].sideImage = src;
  if (typeof getFigure === 'function' && getFigure(key) && !s.q[i].sideCaption) {
    s.q[i].sideCaption = getFigure(key).caption || getFigure(key).label;
  }
  saveAll();
  drawQuestions();
  toast('تم إدراج الشكل الهندسي/العلمي', 'ok');
}

function removeSideImage(i) {
  s.q[i].sideImage = '';
  s.q[i].figure = '';
  s.q[i].sideCaption = '';
  saveAll();
  drawQuestions();
}

function insertAtCursor(html) {
  let target = document.querySelector(`.edit[data-i="${activeQIndex}"][data-k="text"]`);
  if (!target) {
    addQuestion();
    target = document.querySelector('.edit[data-i="0"][data-k="text"]');
  }
  if (savedRange && savedRange.startContainer.isConnected && savedRange.startContainer.parentElement?.closest('.edit')) {
    target = savedRange.startContainer.parentElement.closest('.edit');
    savedRange.deleteContents();
    const frag = savedRange.createContextualFragment(cleanHTML(html));
    savedRange.insertNode(frag);
    savedRange.collapse(false);
  } else {
    target.insertAdjacentHTML('beforeend', cleanHTML(html));
  }
  target.oninput();
}

function execFmt(cmd, val = null) {
  document.execCommand(cmd, false, val);
  document.activeElement?.oninput?.();
}

function initToolbar() {
  const primary = [
    ['ع', () => execFmt('bold'), 'عريض'],
    ['م', () => execFmt('italic'), 'مائل'],
    ['ت', () => execFmt('underline'), 'تسطير'],
    ['صورة', openImageModal, 'إدراج صورة'],
    ['فراغ', () => insertAtCursor(' ........................ '), 'فراغ إجابة'],
    ['إملاء', startVoiceDictation, 'إملاء صوتي']
  ];
  const more = [
    ['x²', () => execFmt('superscript'), 'أس'],
    ['x₂', () => execFmt('subscript'), 'دليل'],
    ['مسح تنسيق', () => execFmt('removeFormat'), 'مسح التنسيق'],
    ['رموز', openSymbolsModal, 'رموز علمية'],
    ['معادلة', () => openMathEqModal('math'), 'معادلة رياضية'],
    ['فيزياء', () => openMathEqModal('physics'), 'معادلة فيزيائية'],
    ['كيمياء', openChemEqModal, 'معادلة كيميائية'],
    ['جدول', openTableModal, 'جدول'],
    ['لون', openColorModal, 'لون النص']
  ];

  const fillToolbar = (el, items, compact) => {
    if (!el) return;
    el.innerHTML = '';
    items.forEach(([label, fn, title]) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = compact ? 'tool-chip' : 'secondary small-btn';
      b.textContent = label;
      b.title = title || label;
      b.onmousedown = (e) => e.preventDefault();
      b.onclick = fn;
      el.appendChild(b);
    });
  };

  fillToolbar($('toolbar'), primary, true);
  fillToolbar($('toolbar-more'), more, false);

  const marks = ['َ', 'ُ', 'ِ', 'ْ', 'ّ', 'ً', 'ٌ', 'ٍ', 'آ', 'أ', 'إ', 'ة', 'ى'];
  const bar = $('tashkeel-bar');
  if (!bar) return;
  bar.innerHTML = '';
  marks.forEach((m) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tashkeel-btn';
    b.textContent = m;
    b.onmousedown = (e) => e.preventDefault();
    b.onclick = () => insertAtCursor(m);
    bar.appendChild(b);
  });
}

function openSymbolsModal() {
  const syms = [
    'π', '√', '∛', '∫', '∑', '∏', '∆', 'Ω', 'α', 'β', 'γ', 'θ', 'λ', 'μ', 'σ', 'ω', 'φ', 'ψ',
    '≤', '≥', '≠', '≈', '≡', '∞', '±', '×', '÷', '·', '°', '∠', '⊥', '∥', '△', '□',
    '∈', '∉', '⊂', '⊆', '∪', '∩', '∅', '⇒', '⇔', '→', '←', '⇌', '↑', '↓', '∂', '∇', '✓', '✗'
  ];
  openModal({
    title: 'إدراج رمز رياضي أو علمي',
    bodyHTML: `<div class="symbol-grid">${syms.map((x) => `<button type="button" class="symbol-btn" data-sym="${esc(x)}">${esc(x)}</button>`).join('')}</div>`,
    buttons: [{ text: 'إغلاق', className: 'secondary', onClick: closeModal }]
  });
  document.querySelectorAll('.symbol-btn').forEach((b) => {
    b.onclick = () => { insertAtCursor(esc(b.dataset.sym)); closeModal(); };
  });
}

/* ========== معادلات رياضية / فيزيائية / كيميائية ========== */
const SUB_DIGITS = '₀₁₂₃₄₅₆₇₈₉';
const toSubDigits = (s) => String(s).replace(/\d/g, (d) => SUB_DIGITS[d]);
const toSupDigits = (s) => String(s).replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d])
  .replace(/\+/g, '⁺').replace(/-/g, '⁻');

function wrapEq(inner, kind = 'math', block = false) {
  const cls = block ? `eq eq-${kind} eq-block` : `eq eq-${kind}`;
  return `<span class="${cls}" dir="ltr">${inner}</span>`;
}

function eqFrac(num, den) {
  return `<span class="eq-frac"><span class="eq-frac-num">${num || '1'}</span><span class="eq-frac-den">${den || '2'}</span></span>`;
}

function eqRoot(body, index = '') {
  const idx = index ? `<sup class="eq-root-idx">${index}</sup>` : '';
  return `<span class="eq-root">${idx}<span class="eq-root-sign">√</span><span class="eq-root-body">${body || 'x'}</span></span>`;
}

function eqPow(base, exp) {
  return `<span class="eq-pow"><span class="eq-base">${base || 'x'}</span><sup>${exp || '2'}</sup></span>`;
}

function eqSub(base, sub) {
  return `<span class="eq-pow"><span class="eq-base">${base || 'x'}</span><sub>${sub || '1'}</sub></span>`;
}

function eqLimits(op, low, high, body) {
  return `<span class="eq-limits"><span class="eq-op">${op}</span><span class="eq-limit-stack"><span class="eq-lim-hi">${high || ''}</span><span class="eq-lim-lo">${low || ''}</span></span>${body ? `<span class="eq-lim-body">${body}</span>` : ''}</span>`;
}

/** تنسيق صيغة كيميائية: H2SO4 → H₂SO₄ ، Fe^3+ → Fe³⁺ */
function formatChemFormula(raw) {
  let s = String(raw || '').trim();
  if (!s) return '';
  s = s.replace(/<=>/g, ' ⇌ ').replace(/->/g, ' → ');
  const states = [];
  s = s.replace(/\((s|l|g|aq)\)/gi, (_, st) => {
    states.push(st);
    return `\uE000${states.length - 1}\uE001`;
  });
  s = s.replace(/\^(\d*[+-]|[+-]\d*)/g, (_, ch) => toSupDigits(ch));
  s = s.replace(/([A-Za-z\)])(\d+)/g, (_, a, d) => a + toSubDigits(d));
  s = s.replace(/\uE000(\d+)\uE001/g, (_, i) => `(${states[Number(i)]})`);
  return s
    .replace(/\s*→\s*/g, ' → ')
    .replace(/\s*⇌\s*/g, ' ⇌ ')
    .replace(/\s*\+\s*/g, ' + ')
    .replace(/\s*=\s*/g, ' = ')
    .replace(/\s+/g, ' ')
    .trim();
}

function chemHTML(raw, block = false) {
  return wrapEq(esc(formatChemFormula(raw)), 'chem', block);
}

const MATH_PRESETS = [
  { label: 'كسر بسيط', html: () => wrapEq(eqFrac('a', 'b')) },
  { label: 'الجذر التربيعي', html: () => wrapEq(eqRoot('x')) },
  { label: 'الجذر النوني', html: () => wrapEq(eqRoot('x', 'n')) },
  { label: 'قوة', html: () => wrapEq(eqPow('x', 'n')) },
  { label: 'الدرجة الثانية', html: () => wrapEq(`x = ${eqFrac(`-b ± ${eqRoot('b² − 4ac')}`, '2a')}`, 'math', true) },
  { label: 'فيثاغورث', html: () => wrapEq('a² + b² = c²', 'math', true) },
  { label: 'مجموع ∑', html: () => wrapEq(eqLimits('∑', 'i=1', 'n', 'aᵢ')) },
  { label: 'تكامل ∫', html: () => wrapEq(eqLimits('∫', 'a', 'b', 'f(x) dx')) },
  { label: 'نهاية', html: () => wrapEq('lim<sub>x→∞</sub> f(x)') },
  { label: 'اشتقاق', html: () => wrapEq(eqFrac('dy', 'dx')) },
  { label: 'لوغاريتم', html: () => wrapEq('log<sub>a</sub> b = c') },
  { label: 'متباينة', html: () => wrapEq('a ≤ x ≤ b') }
];

const PHYSICS_PRESETS = [
  { label: 'نيوتن الثاني', html: () => wrapEq('F = m a', 'physics', true) },
  { label: 'الطاقة الحركية', html: () => wrapEq(`K = ${eqFrac('1', '2')} m v²`, 'physics', true) },
  { label: 'طاقة الوضع', html: () => wrapEq('U = m g h', 'physics', true) },
  { label: 'آينشتاين', html: () => wrapEq('E = m c²', 'physics', true) },
  { label: 'الحركة المنتظمة', html: () => wrapEq('v = u + a t', 'physics', true) },
  { label: 'المسافة', html: () => wrapEq(`s = u t + ${eqFrac('1', '2')} a t²`, 'physics', true) },
  { label: 'أوم', html: () => wrapEq('V = I R', 'physics', true) },
  { label: 'القدرة', html: () => wrapEq('P = V I = I² R', 'physics', true) },
  { label: 'الضغط', html: () => wrapEq(`P = ${eqFrac('F', 'A')}`, 'physics', true) },
  { label: 'الكثافة', html: () => wrapEq(`ρ = ${eqFrac('m', 'V')}`, 'physics', true) },
  { label: 'الشغل', html: () => wrapEq('W = F d cos θ', 'physics', true) },
  { label: 'التردد', html: () => wrapEq(`f = ${eqFrac('1', 'T')}`, 'physics', true) },
  { label: 'الموجة', html: () => wrapEq('v = f λ', 'physics', true) },
  { label: 'العدسة', html: () => wrapEq(`${eqFrac('1', 'f')} = ${eqFrac('1', 'u')} + ${eqFrac('1', 'v')}`, 'physics', true) },
  { label: 'الجذب العام', html: () => wrapEq(`F = G ${eqFrac('m₁ m₂', 'r²')}`, 'physics', true) },
  { label: 'كولوم', html: () => wrapEq(`F = k ${eqFrac('q₁ q₂', 'r²')}`, 'physics', true) }
];

const CHEM_PRESETS = [
  { label: 'ماء', raw: 'H2O' },
  { label: 'حمض الكبريت', raw: 'H2SO4' },
  { label: 'هيدروكسيد الكالسيوم', raw: 'Ca(OH)2' },
  { label: 'أيون الكبريتات', raw: 'SO4^2-' },
  { label: 'احتراق الميثان', raw: 'CH4 + 2O2 -> CO2 + 2H2O' },
  { label: 'تكوين الماء', raw: '2H2 + O2 -> 2H2O' },
  { label: 'تعادل', raw: 'HCl + NaOH -> NaCl + H2O' },
  { label: 'البناء الضوئي', raw: '6CO2 + 6H2O -> C6H12O6 + 6O2' },
  { label: 'تفكك كربونات', raw: 'CaCO3(s) -> CaO(s) + CO2(g)' },
  { label: 'اتزان الأمونيا', raw: 'N2 + 3H2 <=> 2NH3' },
  { label: 'صدأ الحديد', raw: '4Fe + 3O2 -> 2Fe2O3' },
  { label: 'خلية غلفانية', raw: 'Zn(s) + Cu^2+(aq) -> Zn^2+(aq) + Cu(s)' }
];

function openMathEqModal(mode = 'math') {
  const isPhysics = mode === 'physics';
  const kind = isPhysics ? 'physics' : 'math';
  const presets = isPhysics ? PHYSICS_PRESETS : MATH_PRESETS;
  openModal({
    title: isPhysics ? 'إدراج معادلة فيزيائية رسمية' : 'إدراج معادلة رياضية رسمية',
    bodyHTML: `
      <div class="eq-modal">
        <div class="form-group-title">قوالب جاهزة</div>
        <div class="eq-presets" id="eq-presets">
          ${presets.map((p, i) => `<button type="button" class="secondary small-btn eq-preset-btn" data-i="${i}">${esc(p.label)}</button>`).join('')}
        </div>
        <div class="form-group-title" style="margin-top:14px">بناء مخصص</div>
        <div class="grid-compact" style="margin-bottom:10px">
          <div><label>البسط</label><input id="eq-num" placeholder="a + b"></div>
          <div><label>المقام</label><input id="eq-den" placeholder="c"></div>
        </div>
        <div class="tools" style="margin-bottom:10px">
          <button type="button" class="secondary small-btn" id="eq-ins-frac">إدراج كسر</button>
          <button type="button" class="secondary small-btn" id="eq-ins-root">جذر √</button>
          <button type="button" class="secondary small-btn" id="eq-ins-nroot">جذر نوني</button>
          <button type="button" class="secondary small-btn" id="eq-ins-pow">أس / قوة</button>
          <button type="button" class="secondary small-btn" id="eq-ins-sub">دليل سفلي</button>
          <button type="button" class="secondary small-btn" id="eq-ins-sum">مجموع ∑</button>
          <button type="button" class="secondary small-btn" id="eq-ins-int">تكامل ∫</button>
        </div>
        <div class="grid-compact">
          <div><label>الأساس / داخل الجذر</label><input id="eq-base" placeholder="x أو 2a"></div>
          <div><label>الأس / الدليل / قرين الجذر</label><input id="eq-exp" placeholder="2 أو n"></div>
        </div>
        <label style="margin-top:10px">معادلة حرّة (اتجاه LTR رسمي)</label>
        <input id="eq-free" placeholder="${isPhysics ? 'مثال: F = m a' : 'مثال: (a+b)² = a² + 2ab + b²'}">
        <label class="eq-check"><input type="checkbox" id="eq-block"> عرض في سطر مستقل (مركّز)</label>
        <div class="eq-preview-box">
          <div class="muted">معاينة</div>
          <div id="eq-preview" class="eq-preview" dir="ltr">—</div>
        </div>
      </div>
    `,
    buttons: [
      { text: 'إلغاء', className: 'secondary', onClick: closeModal },
      {
        text: 'إدراج المعادلة',
        onClick: () => {
          const free = $('eq-free').value.trim();
          if (!free) return toast('اختر قالباً جاهزاً أو اكتب معادلة حرّة', 'warn');
          insertAtCursor(wrapEq(esc(free), kind, $('eq-block').checked));
          closeModal();
          toast('تم إدراج المعادلة', 'ok');
        }
      }
    ]
  });

  $('modal')?.classList.add('modal-wide');

  const setPreview = (html) => { $('eq-preview').innerHTML = html || '—'; };

  document.querySelectorAll('.eq-preset-btn').forEach((btn) => {
    btn.onclick = () => {
      insertAtCursor(presets[Number(btn.dataset.i)].html());
      closeModal();
      toast('تم إدراج المعادلة', 'ok');
    };
  });

  const insertBuilt = (inner) => {
    const html = wrapEq(inner, kind, $('eq-block').checked);
    setPreview(html);
    insertAtCursor(html);
    closeModal();
    toast('تم إدراج المعادلة', 'ok');
  };

  $('eq-ins-frac').onclick = () => insertBuilt(eqFrac(esc($('eq-num').value || 'a'), esc($('eq-den').value || 'b')));
  $('eq-ins-root').onclick = () => insertBuilt(eqRoot(esc($('eq-base').value || 'x')));
  $('eq-ins-nroot').onclick = () => insertBuilt(eqRoot(esc($('eq-base').value || 'x'), esc($('eq-exp').value || 'n')));
  $('eq-ins-pow').onclick = () => insertBuilt(eqPow(esc($('eq-base').value || 'x'), esc($('eq-exp').value || '2')));
  $('eq-ins-sub').onclick = () => insertBuilt(eqSub(esc($('eq-base').value || 'x'), esc($('eq-exp').value || '1')));
  $('eq-ins-sum').onclick = () => insertBuilt(eqLimits('∑', esc($('eq-exp').value || 'i=1'), 'n', esc($('eq-base').value || 'aᵢ')));
  $('eq-ins-int').onclick = () => insertBuilt(eqLimits('∫', 'a', 'b', esc(($('eq-base').value || 'f(x)') + ' dx')));

  $('eq-free').oninput = () => {
    const v = $('eq-free').value.trim();
    setPreview(v ? wrapEq(esc(v), kind, $('eq-block').checked) : '—');
  };
  $('eq-block').onchange = () => $('eq-free').dispatchEvent(new Event('input'));
}

function openChemEqModal() {
  openModal({
    title: 'إدراج معادلة / صيغة كيميائية رسمية',
    bodyHTML: `
      <div class="eq-modal">
        <div class="form-group-title">قوالب جاهزة</div>
        <div class="eq-presets">
          ${CHEM_PRESETS.map((p, i) => `<button type="button" class="secondary small-btn chem-preset-btn" data-i="${i}">${esc(p.label)}</button>`).join('')}
        </div>
        <div class="form-group-title" style="margin-top:14px">كتابة المعادلة</div>
        <p class="muted" style="margin:0 0 8px">الأرقام بعد الرموز تصبح سفلية. للشق: <code>^2+</code>. الأسهم: <code>-&gt;</code> أو <code>&lt;=&gt;</code>. الحالات: (s) (l) (g) (aq)</p>
        <label>الصيغة أو المعادلة</label>
        <textarea id="chem-in" rows="3" placeholder="2H2 + O2 -> 2H2O">H2SO4</textarea>
        <div class="tools" style="margin:10px 0">
          <button type="button" class="secondary small-btn" data-chem-ins=" → ">→</button>
          <button type="button" class="secondary small-btn" data-chem-ins=" ⇌ ">⇌</button>
          <button type="button" class="secondary small-btn" data-chem-ins=" + ">＋</button>
          <button type="button" class="secondary small-btn" data-chem-ins="(s)">(s)</button>
          <button type="button" class="secondary small-btn" data-chem-ins="(l)">(l)</button>
          <button type="button" class="secondary small-btn" data-chem-ins="(g)">(g)</button>
          <button type="button" class="secondary small-btn" data-chem-ins="(aq)">(aq)</button>
          <button type="button" class="secondary small-btn" data-chem-ins="^2+">²⁺</button>
          <button type="button" class="secondary small-btn" data-chem-ins="^2-">²⁻</button>
          <button type="button" class="secondary small-btn" data-chem-ins="↑">↑</button>
          <button type="button" class="secondary small-btn" data-chem-ins="↓">↓</button>
          <button type="button" class="secondary small-btn" data-chem-ins="Δ ">Δ</button>
        </div>
        <label class="eq-check"><input type="checkbox" id="chem-block" checked> عرض في سطر مستقل (مركّز)</label>
        <div class="eq-preview-box">
          <div class="muted">المعاينة الرسمية</div>
          <div id="chem-prev" class="eq-preview eq eq-chem" dir="ltr">H₂SO₄</div>
        </div>
      </div>
    `,
    buttons: [
      { text: 'إلغاء', className: 'secondary', onClick: closeModal },
      {
        text: 'إدراج',
        onClick: () => {
          const raw = $('chem-in').value.trim();
          if (!raw) return toast('اكتب صيغة أو معادلة أولاً', 'warn');
          insertAtCursor(chemHTML(raw, $('chem-block').checked));
          closeModal();
          toast('تم إدراج المعادلة الكيميائية', 'ok');
        }
      }
    ]
  });

  $('modal')?.classList.add('modal-wide');

  const refreshChem = () => {
    $('chem-prev').textContent = formatChemFormula($('chem-in').value);
  };
  $('chem-in').oninput = refreshChem;
  refreshChem();

  document.querySelectorAll('[data-chem-ins]').forEach((b) => {
    b.onclick = () => {
      const ta = $('chem-in');
      const ins = b.dataset.chemIns;
      const start = ta.selectionStart ?? ta.value.length;
      const end = ta.selectionEnd ?? ta.value.length;
      ta.value = ta.value.slice(0, start) + ins + ta.value.slice(end);
      ta.focus();
      const pos = start + ins.length;
      ta.setSelectionRange(pos, pos);
      refreshChem();
    };
  });

  document.querySelectorAll('.chem-preset-btn').forEach((btn) => {
    btn.onclick = () => {
      $('chem-in').value = CHEM_PRESETS[Number(btn.dataset.i)].raw;
      refreshChem();
    };
  });
}

function openFractionModal() { openMathEqModal('math'); }
function openChemModal() { openChemEqModal(); }

function openTableModal() {
  openModal({
    title: 'إدراج جدول',
    bodyHTML: `
      <div class="grid">
        <div><label>عدد الصفوف</label><input id="tbl-r" type="number" min="1" max="12" value="3"></div>
        <div><label>عدد الأعمدة</label><input id="tbl-c" type="number" min="1" max="8" value="3"></div>
      </div>
    `,
    buttons: [
      { text: 'إلغاء', className: 'secondary', onClick: closeModal },
      {
        text: 'إدراج الجدول',
        className: 'primary',
        onClick: () => {
          const r = Math.min(12, Math.max(1, Number($('tbl-r').value) || 3));
          const c = Math.min(8, Math.max(1, Number($('tbl-c').value) || 3));
          const rows = ('<tr>' + '<td>…</td>'.repeat(c) + '</tr>').repeat(r);
          insertAtCursor(`<table>${rows}</table>`);
          closeModal();
        }
      }
    ]
  });
}

function openImageModal() {
  openModal({
    title: 'إدراج صورة في السؤال',
    bodyHTML: `
      <label>اختر صورة</label>
      <input id="img-file" type="file" accept="image/*">
      <label>عرض الصورة في الورقة</label>
      <select id="img-width">
        <option value="25%">صغيرة (25%)</option>
        <option value="45%" selected>متوسطة (45%)</option>
        <option value="75%">كبيرة (75%)</option>
        <option value="100%">كامل العرض (100%)</option>
      </select>
    `,
    buttons: [
      { text: 'إلغاء', className: 'secondary', onClick: closeModal },
      {
        text: 'إدراج',
        className: 'primary',
        onClick: async () => {
          const file = $('img-file').files[0];
          if (!file) return toast('اختر ملف صورة أولاً', 'warn');
          const dataUrl = await compressImage(file, 900, 0.82);
          const w = $('img-width').value;
          insertAtCursor(`<img src="${dataUrl}" style="width:${w};display:block;margin:6px auto">`);
          closeModal();
          toast('تم إدراج الصورة وضغطها بنجاح', 'ok');
        }
      }
    ]
  });
}

function openColorModal() {
  openModal({
    title: 'تغيير لون النص المحدد',
    bodyHTML: `<label>اختر اللون</label><input id="txt-color" type="color" value="#146c78">`,
    buttons: [
      { text: 'إلغاء', className: 'secondary', onClick: closeModal },
      {
        text: 'تطبيق',
        className: 'primary',
        onClick: () => { execFmt('foreColor', $('txt-color').value); closeModal(); }
      }
    ]
  });
}

const voiceState = {
  rec: null,
  listening: false,
  wantListen: false,
  draft: '',
  interim: ''
};

function startVoiceDictation() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return toast('المتصفح لا يدعم الإملاء الصوتي (جرّب Chrome / Edge)', 'warn');
  openVoicePanel();
}

function openVoicePanel() {
  const panel = $('voice-panel');
  if (!panel) return;
  panel.hidden = false;
  updateVoiceUI();
}

function closeVoicePanel() {
  stopVoiceDictation();
  const panel = $('voice-panel');
  if (panel) panel.hidden = true;
}

function onVoiceLangChange() {
  if (voiceState.wantListen) {
    stopVoiceDictation();
    startVoiceListening();
  }
}

function toggleVoiceDictation() {
  if (voiceState.wantListen) stopVoiceDictation(false);
  else startVoiceListening();
}

function startVoiceListening() {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) return toast('المتصفح لا يدعم الإملاء الصوتي', 'warn');

  // أعد إنشاء الجلسة دائماً لاستقرار المتصفح
  try { voiceState.rec?.abort?.(); } catch (_) {}
  const rec = new SR();
  voiceState.rec = rec;
  voiceState.wantListen = true;
  rec.lang = ($('voice-lang')?.value) || 'ar-SY';
  rec.continuous = true;
  rec.interimResults = true;
  rec.maxAlternatives = 1;

  rec.onstart = () => {
    voiceState.listening = true;
    updateVoiceUI();
  };

  rec.onresult = (e) => {
    let interim = '';
    let finalized = '';
    for (let i = e.resultIndex; i < e.results.length; i++) {
      const t = e.results[i][0]?.transcript || '';
      if (e.results[i].isFinal) finalized += t;
      else interim += t;
    }
    if (finalized) {
      voiceState.draft = `${voiceState.draft}${voiceState.draft && !/\s$/.test(voiceState.draft) ? ' ' : ''}${finalized.trim()} `.replace(/\s+/g, ' ');
    }
    voiceState.interim = interim.trim();
    updateVoiceUI();
  };

  rec.onerror = (ev) => {
    const err = ev?.error || '';
    if (err === 'aborted' || err === 'no-speech') return;
    if (err === 'not-allowed') {
      voiceState.wantListen = false;
      toast('يرجى السماح باستخدام الميكروفون', 'err');
      updateVoiceUI();
      return;
    }
    toast('تعذر التعرف على الصوت — يمكنك إعادة البدء', 'warn');
  };

  // Chrome يوقف الجلسة أحياناً بعد صمت؛ نعيد التشغيل طالما المستخدم لم يوقف
  rec.onend = () => {
    voiceState.listening = false;
    if (voiceState.wantListen) {
      setTimeout(() => {
        if (!voiceState.wantListen) return;
        try { voiceState.rec?.start(); } catch (_) {}
      }, 180);
    }
    updateVoiceUI();
  };

  try {
    rec.start();
    toast('الاستماع مستمر — أوقف عند الانتهاء', 'ok');
  } catch (_) {
    voiceState.wantListen = false;
    toast('تعذر بدء الإملاء الصوتي', 'err');
  }
  updateVoiceUI();
}

function stopVoiceDictation() {
  voiceState.wantListen = false;
  voiceState.listening = false;
  voiceState.interim = '';
  try { voiceState.rec?.stop?.(); } catch (_) {}
  try { voiceState.rec?.abort?.(); } catch (_) {}
  updateVoiceUI();
}

function clearVoiceDraft() {
  voiceState.draft = '';
  voiceState.interim = '';
  updateVoiceUI();
  toast('تم مسح نص الإملاء', 'info');
}

function insertVoiceDraft() {
  const text = `${voiceState.draft}${voiceState.interim ? ' ' + voiceState.interim : ''}`.trim();
  if (!text) return toast('لا يوجد نص لإدراجه بعد', 'warn');
  insertAtCursor(esc(text) + ' ');
  voiceState.draft = '';
  voiceState.interim = '';
  updateVoiceUI();
  toast('تم إدراج النص في السؤال', 'ok');
}

function updateVoiceUI() {
  const panel = $('voice-panel');
  if (!panel || panel.hidden) return;
  const pulse = $('voice-pulse');
  const label = $('voice-status-label');
  const hint = $('voice-hint');
  const live = $('voice-live');
  const btn = $('btn-voice-toggle');

  if (pulse) pulse.classList.toggle('is-on', !!voiceState.wantListen);
  if (label) label.textContent = voiceState.wantListen
    ? (voiceState.listening ? 'يستمع الآن…' : 'يعيد الاتصال…')
    : 'الإملاء الصوتي';
  if (hint) {
    hint.textContent = voiceState.wantListen
      ? 'تحدّث بحرية. النص يظهر أدناه، والجلسة لا تتوقف إلا بزر «إيقاف».'
      : 'اضغط «ابدأ الاستماع» ثم تحدّث. يمكنك الإيقاف والإدراج متى شئت.';
  }
  if (live) {
    const finalPart = esc(voiceState.draft.trim());
    const interimPart = voiceState.interim ? `<span class="voice-interim">${esc(voiceState.interim)}</span>` : '';
    live.innerHTML = (finalPart || interimPart)
      ? `${finalPart}${finalPart && interimPart ? ' ' : ''}${interimPart}`
      : '<span class="muted">النص المباشر سيظهر هنا…</span>';
  }
  if (btn) {
    btn.textContent = voiceState.wantListen ? 'إيقاف الاستماع' : 'ابدأ الاستماع';
    btn.classList.toggle('primary', !voiceState.wantListen);
    btn.classList.toggle('danger', !!voiceState.wantListen);
  }
}

// =========================================
// 3. Quran & Poetry Library
// =========================================
async function searchQuran() {
  const q = $('query').value.trim();
  if (!q) return;
  $('results').textContent = 'جارٍ البحث...';
  try {
    if (quranLocal.length) {
      quranResults = quranLocal.filter((x) => x.ref === q || x.text.includes(q)).slice(0, 50);
    } else {
      const exact = /^\d+:\d+$/.test(q);
      const url = exact
        ? `https://api.alquran.cloud/v1/ayah/${q}/quran-uthmani`
        : `https://api.alquran.cloud/v1/search/${encodeURIComponent(q)}/all/quran-uthmani`;
      const res = await fetch(url);
      const d = await res.json();
      const arr = exact ? [d.data] : (d.data?.matches || []);
      quranResults = arr.slice(0, 50).map((x) => ({
        text: x.text,
        ref: `${x.surah.name} : ${x.numberInSurah}`
      }));
    }
    $('results').innerHTML = quranResults.map((x, i) => `
      <div class="question">
        <div>${esc(x.text)} <small class="muted">(${esc(x.ref)})</small></div>
        <div class="tools" style="margin-top:8px">
          <button type="button" class="small-btn" onclick="insertQuran(${i})">إدراج في السؤال النشط</button>
        </div>
      </div>
    `).join('') || '<p class="muted">لا توجد نتائج مطابقة.</p>';
  } catch {
    $('results').innerHTML = '<p class="muted">تعذر الاتصال بالإنترنت. يمكنك استيراد ملف Tanzil النصي للعمل محلياً.</p>';
  }
}

function insertQuran(idx) {
  const item = quranResults[idx];
  if (!item) return;
  insertAtCursor(`﴿${esc(item.text)}﴾ <small>(${esc(item.ref)})</small>`);
  showTab('questions');
  toast('تم إدراج الآية الكريمة', 'ok');
}

/* ========== شعر: شاعر → قصيدة → أبيات (قافية API) ========== */
const QAF_API = 'https://api.qafiyah.com/v1';
const poemState = {
  poetSlug: '',
  poetName: '',
  poemsNext: null,
  verses: [],
  poemTitle: ''
};

async function qafFetch(path) {
  const res = await fetch(`${QAF_API}${path}`, { headers: { Accept: 'application/json' } });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.detail || `خطأ من خدمة الشعر (${res.status})`);
  }
  return res.json();
}

function buildPoemHtml(verses, poet, mode) {
  // verses: array of [sadr, ajuz?] or string lines with //
  let html = '';
  if (mode === 'hemistich') {
    const rows = verses.map((v) => {
      let sadr = '';
      let ajz = '';
      if (Array.isArray(v)) {
        sadr = esc((v[0] || '').trim());
        ajz = esc((v[1] || '').trim());
      } else {
        const parts = String(v).split(/\/\/|\*\*\*/);
        sadr = esc((parts[0] || '').trim());
        ajz = esc((parts[1] || '').trim());
      }
      return `<tr><td>${sadr}</td><td style="width:18px"></td><td>${ajz}</td></tr>`;
    }).join('');
    html = `<table class="poem-table">${rows}</table>`;
  } else {
    const lines = verses.map((v) => {
      if (Array.isArray(v)) return esc([v[0], v[1]].filter(Boolean).join(' — '));
      return esc(String(v));
    });
    html = `<div style="text-align:center">${lines.join('<br>')}</div>`;
  }
  if (poet) html += `<div style="text-align:left;font-size:0.9em"><em>— ${esc(poet)}</em></div>`;
  return html;
}

function insertPoem() {
  const lines = $('poem').value.split('\n').map((l) => l.trim()).filter(Boolean);
  if (!lines.length) return toast('أدخل الأبيات أولاً أو اختر من ديوان الشاعر', 'warn');
  const poet = $('poet').value.trim();
  const mode = $('poem-style').value;
  insertAtCursor(buildPoemHtml(lines, poet, mode));
  showTab('questions');
  toast('تم إدراج الأبيات الشعرية', 'ok');
}

function resetPoemPanels() {
  poemState.verses = [];
  poemState.poemTitle = '';
  poemState.poemsNext = null;
  if ($('poet-match-box')) $('poet-match-box').hidden = true;
  if ($('poem-list-box')) $('poem-list-box').hidden = true;
  if ($('verse-list-box')) $('verse-list-box').hidden = true;
  if ($('btn-poems-more')) $('btn-poems-more').hidden = true;
  if ($('verse-list')) $('verse-list').innerHTML = '';
  if ($('poem-pick')) $('poem-pick').innerHTML = '<option value="">— اختر قصيدة —</option>';
  if ($('poem-preview-box')) $('poem-preview-box').hidden = true;
  if ($('poem-preview')) $('poem-preview').innerHTML = '';
  if ($('poem-preview-count')) $('poem-preview-count').textContent = '';
}

async function searchPoetPoems() {
  const q = $('poet').value.trim();
  if (!q) return toast('اكتب اسم الشاعر أولاً', 'warn');
  if (!navigator.onLine) return toast('يحتاج جلب القصائد اتصالاً بالإنترنت', 'warn');

  const btn = $('btn-poet-search');
  if (btn) { btn.disabled = true; btn.textContent = 'جاري البحث...'; }
  resetPoemPanels();

  try {
    const data = await qafFetch(`/search?q=${encodeURIComponent(q)}&types=poets`);
    const poets = data.poets?.data || [];
    if (!poets.length) {
      toast('لم يُعثر على شاعر بهذا الاسم', 'warn');
      return;
    }

    // تطابق دقيق أولاً ثم أعلى صلة
    const exact = poets.find((p) => p.name === q || p.name.replace(/^ال/, '') === q.replace(/^ال/, ''));
    const ranked = exact ? [exact, ...poets.filter((p) => p.slug !== exact.slug)] : poets;

    if (ranked.length === 1) {
      await selectPoetAndLoadPoems(ranked[0].slug, ranked[0].name);
    } else {
      $('poet-match-box').hidden = false;
      $('poet-pick').innerHTML = ranked.slice(0, 25).map((p) =>
        `<option value="${esc(p.slug)}" data-name="${esc(p.name)}">${esc(p.name)}${p.era?.name ? ` — ${esc(p.era.name)}` : ''}</option>`
      ).join('');
      $('poet-pick').onchange = async () => {
        const opt = $('poet-pick').selectedOptions[0];
        if (!opt) return;
        await selectPoetAndLoadPoems(opt.value, opt.dataset.name || opt.textContent);
      };
      await selectPoetAndLoadPoems(ranked[0].slug, ranked[0].name);
    }
  } catch (e) {
    toast(e.message || 'تعذر الاتصال بخدمة الشعر', 'err');
  } finally {
    if (btn) { btn.disabled = false; btn.textContent = 'بحث'; }
  }
}

async function selectPoetAndLoadPoems(slug, name) {
  poemState.poetSlug = slug;
  poemState.poetName = name || slug;
  $('poet').value = poemState.poetName;
  $('poem-list-box').hidden = false;
  $('verse-list-box').hidden = true;
  $('poem-pick').innerHTML = '<option value="">جاري تحميل القصائد...</option>';

  try {
    const data = await qafFetch(`/poems?poet=${encodeURIComponent(slug)}`);
    fillPoemsSelect(data.data || [], true);
    poemState.poemsNext = data.next || null;
    $('btn-poems-more').hidden = !poemState.poemsNext;
    if (!(data.data || []).length) toast('لا توجد قصائد متاحة لهذا الشاعر', 'warn');
  } catch (e) {
    $('poem-pick').innerHTML = '<option value="">—</option>';
    toast(e.message || 'تعذر جلب القصائد', 'err');
  }
}

function fillPoemsSelect(poems, replace) {
  const sel = $('poem-pick');
  if (replace) sel.innerHTML = '<option value="">— اختر قصيدة —</option>';
  poems.forEach((p) => {
    const opt = document.createElement('option');
    opt.value = p.slug;
    opt.textContent = p.title || p.slug;
    sel.appendChild(opt);
  });
  sel.onchange = () => {
    if (sel.value) loadPoemVerses(sel.value);
  };
}

async function loadMorePoetPoems() {
  if (!poemState.poetSlug || !poemState.poemsNext) return;
  try {
    const data = await qafFetch(`/poems?poet=${encodeURIComponent(poemState.poetSlug)}&cursor=${encodeURIComponent(poemState.poemsNext)}`);
    fillPoemsSelect(data.data || [], false);
    poemState.poemsNext = data.next || null;
    $('btn-poems-more').hidden = !poemState.poemsNext;
  } catch (e) {
    toast(e.message || 'تعذر تحميل المزيد', 'err');
  }
}

async function loadPoemVerses(slug) {
  $('verse-list-box').hidden = false;
  $('verse-list').innerHTML = '<p class="muted">جاري تحميل الأبيات...</p>';
  try {
    const data = await qafFetch(`/poems/${encodeURIComponent(slug)}`);
    const poem = data.data || data;
    poemState.poemTitle = poem.title || '';
    poemState.verses = Array.isArray(poem.verses) ? poem.verses : [];
    if (poem.poet?.name) {
      poemState.poetName = poem.poet.name;
      $('poet').value = poemState.poetName;
    }
    renderVerseChecklist(poemState.verses);
  } catch (e) {
    $('verse-list').innerHTML = '';
    toast(e.message || 'تعذر تحميل أبيات القصيدة', 'err');
  }
}

function getSelectedPoemVerses() {
  return [...document.querySelectorAll('.verse-check:checked')]
    .map((c) => poemState.verses[Number(c.dataset.i)])
    .filter(Boolean);
}

function updatePoemPreview() {
  const box = $('poem-preview-box');
  const host = $('poem-preview');
  const countEl = $('poem-preview-count');
  if (!box || !host) return;

  const selected = getSelectedPoemVerses();
  if (!selected.length || !poemState.verses.length) {
    box.hidden = true;
    host.innerHTML = '';
    if (countEl) countEl.textContent = '';
    return;
  }

  const mode = $('poem-style')?.value || 'hemistich';
  const poet = poemState.poetName || $('poet')?.value.trim() || '';
  const title = poemState.poemTitle ? `<div class="poem-preview-title">${esc(poemState.poemTitle)}</div>` : '';
  box.hidden = false;
  if (countEl) countEl.textContent = `${selected.length} من ${poemState.verses.length} بيت`;
  host.innerHTML = title + buildPoemHtml(selected, poet, mode);
}

function renderVerseChecklist(verses) {
  if (!verses.length) {
    $('verse-list').innerHTML = '<p class="muted">لا أبيات في هذه القصيدة</p>';
    updatePoemPreview();
    return;
  }
  $('verse-list').innerHTML = verses.map((v, i) => {
    const sadr = Array.isArray(v) ? (v[0] || '') : String(v);
    const ajz = Array.isArray(v) ? (v[1] || '') : '';
    const label = ajz ? `${sadr}  …  ${ajz}` : sadr;
    return `<label class="verse-item">
      <input type="checkbox" class="verse-check" data-i="${i}" checked>
      <span><b>${i + 1}.</b> ${esc(label)}</span>
    </label>`;
  }).join('');
  document.querySelectorAll('.verse-check').forEach((c) => {
    c.addEventListener('change', updatePoemPreview);
  });
  updatePoemPreview();
}

function toggleAllVerses(on) {
  document.querySelectorAll('.verse-check').forEach((c) => { c.checked = !!on; });
  updatePoemPreview();
}

function insertSelectedPoemVerses() {
  const selected = getSelectedPoemVerses();
  if (!selected.length) return toast('حدّد بيتاً واحداً على الأقل', 'warn');
  const mode = $('poem-style').value;
  const poet = poemState.poetName || $('poet').value.trim();
  insertAtCursor(buildPoemHtml(selected, poet, mode));
  showTab('questions');
  toast(`تم إدراج ${selected.length} بيتاً من «${poemState.poemTitle || 'القصيدة'}»`, 'ok');
}

function initPoetryUI() {
  const poetInput = $('poet');
  if (!poetInput) return;
  poetInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      searchPoetPoems();
    }
  });
  $('poem-style')?.addEventListener('change', updatePoemPreview);
  // اقتراحات شائعة في المنهاج
  const common = [
    'المتنبي', 'أبو تمام', 'البحتري', 'أبو العلاء المعري', 'عنترة بن شداد',
    'امرؤ القيس', 'الخنساء', 'أحمد شوقي', 'حافظ إبراهيم', 'إيليا أبو ماضي',
    'جبران خليل جبران', 'نزار قباني', 'محمود درويش', 'بدر شاكر السياب',
    'أبو نواس', 'الفرزدق', 'جرير', 'ابن زيدون', 'الشابّي'
  ];
  const dl = $('poet-suggestions');
  if (dl) dl.innerHTML = common.map((n) => `<option value="${esc(n)}"></option>`).join('');
}

// =========================================
// 4. Marks & Rubric
// =========================================
function syncTotalFromSum() {
  const sum = s.q.reduce((a, q) => a + (Number(q.mark) || 0), 0);
  s.meta.total = sum;
  saveAll();
  renderFields();
  drawMarks();
  toast(`تم اعتماد ${sum} كدرجة كلية للامتحان`, 'ok');
}

function distributeMarks(silent = false) {
  const n = s.q.length;
  if (!n) return;
  const total = Math.max(0, Math.round(Number(s.meta.total) || 0));
  s.q.forEach((q, i) => {
    q.mark = Math.floor(total / n) + (i < total % n ? 1 : 0);
  });
  saveAll();
  drawQuestions();
  if (activeTab === 'marks') drawMarks();
  if (!silent) toast('تم توزيع الدرجات بالتساوي', 'ok');
}

function drawMarks() {
  const sum = s.q.reduce((a, q) => a + (Number(q.mark) || 0), 0);
  const total = Number(s.meta.total) || 0;
  const diff = total - sum;
  const pct = total > 0 ? Math.min(100, Math.round((sum / total) * 100)) : 0;
  const diffBadges = DIFFICULTIES.map((d) =>
    `<span class="meta-chip">${d}: ${s.q.filter((q) => q.difficulty === d).length}</span>`
  ).join('');

  $('marks-summary').className = `marks-summary ${diff === 0 ? 'ok' : 'warn'}`;
  $('marks-summary').innerHTML = `
    <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
      <span>المجموع الحالي: ${sum} / ${total} درجة</span>
      <span>${diff === 0 ? '✓ متطابق تماماً' : `الفرق: ${diff > 0 ? '+' + diff : diff}`}</span>
    </div>
    <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
    <div class="meta-chips-row">${diffBadges}</div>
  `;

  $('marklist').innerHTML = s.q.map((q, i) => `
    <div class="mark-row">
      <span><span class="q-num-pill">س ${i + 1}</span> <strong>${esc(q.type)}</strong> <span class="meta-chip">${esc(q.difficulty)}</span></span>
      <input type="number" min="0" step="0.5" value="${esc(q.mark)}" oninput="s.q[${i}].mark=Number(this.value)||0;saveAll();drawMarks();drawQuestions()">
    </div>
  `).join('');
}

// =========================================
// 5. Question Bank
// =========================================
function initBankFilters() {
  $('bank-grade').innerHTML = '<option value="">كل الصفوف</option>' + optionsHTML(GRADES, '');
  $('bank-subject').innerHTML = '<option value="">كل المواد</option>' + optionsHTML(SUBJECTS, '');
  $('bank-type').innerHTML = '<option value="">كل الأنواع</option>' + optionsHTML(Q_TYPES, '');
}

function saveBank() {
  let added = 0;
  const existingKeys = new Set(bank.map((b) => `${b.grade}|${b.subject}|${b.type}|${stripHTML(b.text)}`));
  s.q.forEach((q) => {
    const plain = stripHTML(q.text);
    if (!plain) return;
    const key = `${s.meta.grade}|${s.meta.subject}|${q.type}|${plain}`;
    if (!existingKeys.has(key)) {
      existingKeys.add(key);
      bank.push({
        ...JSON.parse(JSON.stringify(q)),
        id: uid(),
        grade: s.meta.grade,
        subject: s.meta.subject
      });
      added++;
    }
  });
  saveAll();
  drawBank();
  toast(added ? `تم حفظ ${added} سؤال جديد في البنك` : 'الأسئلة موجودة مسبقاً في البنك', added ? 'ok' : 'info');
}

function drawBank() {
  const search = ($('bank-search')?.value || '').trim().toLowerCase();
  const fGrade = $('bank-grade')?.value || '';
  const fSubj = $('bank-subject')?.value || '';
  const fType = $('bank-type')?.value || '';

  const filtered = bank.map((q, idx) => ({ q, idx })).filter(({ q }) => {
    if (fGrade && q.grade !== fGrade) return false;
    if (fSubj && q.subject !== fSubj) return false;
    if (fType && q.type !== fType) return false;
    if (search && !stripHTML(q.text).toLowerCase().includes(search)) return false;
    return true;
  });

  $('banklist').innerHTML = filtered.map(({ q, idx }) => `
    <div class="question">
      <div class="meta-chips-row" style="margin-bottom:8px">
        <span class="meta-chip">${esc(q.grade)}</span>
        <span class="meta-chip">${esc(q.subject)}</span>
        <span class="meta-chip">${esc(q.type)}</span>
        <span class="meta-chip">${esc(q.difficulty)}</span>
      </div>
      <div style="margin:6px 0">${cleanHTML(q.text)}</div>
      <div class="tools" style="margin-top:10px">
        <button type="button" class="small-btn" onclick="insertFromBank(${idx})">+ إدراج في الامتحان</button>
        <button type="button" class="danger small-btn" onclick="deleteFromBank(${idx})">حذف من البنك</button>
      </div>
    </div>
  `).join('') || '<div class="empty-state">لا توجد أسئلة مطابقة في البنك حالياً.</div>';
}

function insertFromBank(idx) {
  const item = normalizeQuestion(JSON.parse(JSON.stringify(bank[idx])));
  item.id = uid();
  addQuestion(item);
  showTab('questions');
  toast('تمت إضافة السؤال من البنك', 'ok');
}

function deleteFromBank(idx) {
  bank.splice(idx, 1);
  saveAll();
  drawBank();
}

function openGenerateModal() {
  const matching = bank.filter((q) => q.grade === s.meta.grade && q.subject === s.meta.subject);
  if (!matching.length) return toast('لا توجد أسئلة مطابقة للصف والمادة الحالية في البنك', 'warn');

  openModal({
    title: 'توليد امتحان عشوائي من البنك',
    bodyHTML: `
      <p>عدد الأسئلة المتوفرة لـ <strong>${esc(s.meta.subject)} (${esc(s.meta.grade)})</strong>: ${matching.length}</p>
      <label>عدد الأسئلة المطلوب اختيارها</label>
      <input id="gen-count" type="number" min="1" max="${matching.length}" value="${Math.min(5, matching.length)}">
    `,
    buttons: [
      { text: 'إلغاء', className: 'secondary', onClick: closeModal },
      {
        text: 'توليد الامتحان',
        className: 'primary',
        onClick: () => {
          const n = Math.min(matching.length, Math.max(1, Number($('gen-count').value) || 5));
          pushUndo();
          s.q = shuffleArray(matching).slice(0, n).map((q) => normalizeQuestion(JSON.parse(JSON.stringify(q))));
          saveAll();
          drawQuestions();
          closeModal();
          showTab('questions');
          toast(`تم اختيار ${n} أسئلة عشوائية`, 'ok');
        }
      }
    ]
  });
}

// =========================================
// 6. A4 Rendering, Variants & Exports
// =========================================
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderQuestionBody(q, ans, forWord = false) {
  const latin = isLatinLangExam();
  const letters = optionLetters();
  const dir = latin ? 'ltr' : 'rtl';
  const align = latin ? 'left' : 'right';
  let html = cleanHTML(q.text);

  if (q.type === 'اختيار من متعدد') {
    if (forWord) {
      const rows = [];
      for (let idx = 0; idx < q.options.length; idx += 2) {
        const cell = (k) => {
          if (k >= q.options.length) return '<td style="width:50%;border:0"></td>';
          const isRight = ans && k === q.correctIndex;
          const mark = isRight ? ' <strong>(✓)</strong>' : '';
          const st = isRight ? 'font-weight:bold;color:#15803d;' : '';
          return `<td align="${align}" style="width:50%;border:0;padding:3px 6px;text-align:${align};${st}">${letters[k] || k + 1}. ${esc(q.options[k])}${mark}</td>`;
        };
        rows.push(`<tr>${cell(idx)}${cell(idx + 1)}</tr>`);
      }
      html += `<table dir="${dir}" cellpadding="2" cellspacing="0" style="width:100%;border-collapse:collapse;margin-top:4px">${rows.join('')}</table>`;
    } else {
      const items = q.options.map((opt, idx) => {
        const isRight = ans && idx === q.correctIndex;
        const mark = isRight ? ' <strong>(✓)</strong>' : '';
        const style = isRight ? 'style="font-weight:bold;color:#15803d"' : '';
        return `<div ${style}>${letters[idx] || idx + 1}. ${esc(opt)}${mark}</div>`;
      }).join('');
      html += `<div class="mcq-grid" dir="${dir}" style="text-align:${align}">${items}</div>`;
    }
  } else if (q.type === 'صح أو خطأ') {
    if (ans) {
      const lab = isEnglishExam() ? 'Correct answer:' : isFrenchExam() ? 'Bonne réponse :' : 'الإجابة الصحيحة:';
      let tf = q.tfAnswer;
      if (isEnglishExam()) tf = (tf === 'خطأ' || tf === 'False') ? 'False' : 'True';
      if (isFrenchExam()) tf = (tf === 'خطأ' || tf === 'Faux') ? 'Faux' : 'Vrai';
      html += `<div class="ans-box" dir="${dir}" style="text-align:${align}"><strong>${lab}</strong> ${esc(tf)}</div>`;
    } else if (isEnglishExam()) {
      html += `<div class="tf-choices" dir="ltr" style="margin-top:6px">☐ True &nbsp;&nbsp; ☐ False</div>`;
    } else if (isFrenchExam()) {
      html += `<div class="tf-choices" dir="ltr" style="margin-top:6px">☐ Vrai &nbsp;&nbsp; ☐ Faux</div>`;
    }
  } else if (q.type === 'مزاوجة') {
    const pairs = q.pairs.filter((p) => p.left || p.right);
    if (pairs.length) {
      const rightCol = ans ? pairs.map((p) => p.right) : shuffleArray(pairs.map((p) => p.right));
      const h1 = isEnglishExam() ? 'Column A' : isFrenchExam() ? 'Colonne A' : 'العمود (أ)';
      const h2 = isEnglishExam() ? 'Column B' : isFrenchExam() ? 'Colonne B' : 'العمود (ب)';
      html += `<table dir="${dir}"><tr><th>${h1}</th><th>${h2}</th></tr>${
        pairs.map((p, idx) => `<tr><td>${idx + 1}. ${esc(p.left)}</td><td>${letters[idx] || idx + 1}. ${esc(rightCol[idx])}</td></tr>`).join('')
      }</table>`;
    }
  }

  if (ans && stripHTML(q.answer)) {
    html += `<div class="ans-box" dir="${dir}" align="${align}" style="text-align:${align}"><strong>${modelAnswerLabel()}</strong><div>${cleanHTML(q.answer)}</div></div>`;
  } else if (!ans) {
    const lineCount = q.lines !== null ? q.lines : (AUTO_NO_LINE_TYPES.has(q.type) ? 0 : Math.min(30, Math.max(0, Number(s.style.lines) || 0)));
    if (forWord) {
      html += `<p dir="${dir}" align="${align}" style="border-bottom:1px dotted #777;margin:10px 0 0;line-height:14px;text-align:${align}">&nbsp;</p>`.repeat(lineCount);
    } else {
      html += '<div class="line"></div>'.repeat(lineCount);
    }
  }

  const figSrc = liveQuestionFigureSrc(q);
  if (figSrc) {
    const capHTML = q.sideCaption ? `<div class="pq-split-cap">${esc(q.sideCaption)}</div>` : '';
    const figHTML = `<img src="${figSrc}" alt="${esc(q.sideCaption || 'شكل')}" style="max-width:100%;height:auto">${capHTML}`;
    if (forWord) {
      const wPct = q.sideImageWidth || '32%';
      const tPct = `${100 - parseInt(wPct, 10)}%`;
      const cells = q.sideImagePos === 'right'
        ? `<td style="width:${wPct};border:0;text-align:center;vertical-align:top">${figHTML}</td><td style="width:${tPct};border:0;vertical-align:top">${html}</td>`
        : `<td style="width:${tPct};border:0;vertical-align:top">${html}</td><td style="width:${wPct};border:0;text-align:center;vertical-align:top">${figHTML}</td>`;
      return `<table style="border-collapse:collapse;width:100%"><tr>${cells}</tr></table>`;
    }
    return `
      <div class="pq-split ${q.sideImagePos === 'right' ? 'fig-right' : ''}">
        <div class="pq-split-body">${html}</div>
        <div class="pq-split-fig" style="width:${esc(q.sideImageWidth || '32%')}">${figHTML}</div>
      </div>
    `;
  }

  return html;
}

function buildFirstPageHeaderHTML(ans = false, formLabel = '', forWord = false) {
  const m = s.meta;
  const t = s.style;
  const assets = window.SYRIAN_ASSETS || {};
  const ornImgs = (!forWord && assets.orn)
    ? `<img class="sy-orn" style="right:0" src="${assets.orn}" alt=""><img class="sy-orn" style="left:0" src="${assets.orn}" alt="">`
    : '';
  const logoImg = assets.logo
    ? `<img class="sy-logo" ${forWord ? 'width="150"' : ''} src="${assets.logo}" alt="شعار">`
    : `<strong>${esc(m.country)}<br>${esc(m.ministry)}</strong>`;
  const bismImg = assets.bism
    ? `<img class="sy-bism" ${forWord ? 'width="85"' : ''} src="${assets.bism}" alt="بسم الله الرحمن الرحيم">`
    : '';

  if (forWord) {
    return `
      <table dir="rtl" width="100%" cellpadding="6" cellspacing="0" style="border:1.5px solid #111;border-collapse:collapse;margin-bottom:4px">
        <tr>
          <td width="35%" align="right" valign="middle" style="border:0;font-size:11px;line-height:1.5">
            ${logoImg}<br>
            مديرية التربية: ${esc(m.district || '................')}<br>
            المدرسة: ${esc(m.school || '................')}
            ${s.logo ? `<br><img height="26" style="margin-top:2px" src="${esc(s.logo)}" alt="شعار المدرسة">` : ''}
          </td>
          <td width="45%" align="center" valign="middle" style="border:0;line-height:1.5">
            ${bismImg}<br>
            <strong style="font-size:15px">اختبار مادة: ${esc(m.subject)} ${formLabel ? `(${esc(formLabel)})` : ''}</strong><br>
            <span>الصف: ${esc(m.grade)} — الفصل: ${esc(m.semester || 'الأول')} (${esc(m.year || '')})</span><br>
            <small>${esc(m.type)} ${m.date ? `— ${esc(m.date)}` : ''} ${ans ? '— نموذج الإجابة' : ''}</small>
          </td>
          <td width="20%" align="center" valign="middle" style="border:0;font-size:13px;font-weight:bold">
            الدرجة: ${esc(m.total)} / .....
          </td>
        </tr>
      </table>
      <table dir="rtl" width="100%" cellpadding="5" cellspacing="0" style="border-collapse:collapse;margin-bottom:10px">
        <tr>
          <td width="38%" align="right" style="border:1px solid #111;font-size:12px">الاسم الثلاثي: ................................</td>
          <td width="24%" align="right" style="border:1px solid #111;font-size:12px">الصف / الشعبة: ${esc(m.division || '.........')}</td>
          <td width="18%" align="right" style="border:1px solid #111;font-size:12px">الرقم: ........</td>
          <td width="20%" align="right" style="border:1px solid #111;font-size:12px">المدة: ${esc(m.duration || '......')}</td>
        </tr>
      </table>
      ${t.note ? `<div dir="rtl" align="right" style="border:1px solid #444;background:#fafafa;padding:6px 10px;margin-bottom:10px;font-size:12px"><strong>ملاحظة:</strong> ${esc(t.note)}</div>` : ''}
    `;
  }

  return `
    <div class="sy-head">
      ${ornImgs}
      <table>
        <tr>
          <td class="sy-office" style="width:34%">
            ${logoImg}<br>
            مديرية التربية: ${esc(m.district || '................')}<br>
            المدرسة: ${esc(m.school || '................')}
            ${s.logo ? `<br><img style="height:24px;margin-top:2px" src="${esc(s.logo)}" alt="شعار المدرسة">` : ''}
          </td>
          <td style="width:44%">
            ${bismImg}
            <div class="sy-title">اختبار مادة: ${esc(m.subject)} ${formLabel ? `(${esc(formLabel)})` : ''}</div>
            <div>الصف: ${esc(m.grade)} — الفصل: ${esc(m.semester || 'الأول')} (${esc(m.year || '')})</div>
            <small>${esc(m.type)} ${m.date ? `— ${esc(m.date)}` : ''} ${ans ? '— نموذج الإجابة' : ''}</small>
          </td>
          <td class="sy-score" style="width:22%">
            الدرجة: <span></span> ${esc(m.total)}
          </td>
        </tr>
      </table>
    </div>
    <table class="sy-student">
      <tr>
        <td style="width:38%">الاسم الثلاثي: ................................</td>
        <td style="width:24%">الصف / الشعبة: ${esc(m.division || '.........')}</td>
        <td style="width:18%">الرقم: ........</td>
        <td style="width:20%">المدة: ${esc(m.duration || '......')}</td>
      </tr>
    </table>
    ${t.note ? `<div class="exam-note"><strong>ملاحظة:</strong> ${esc(t.note)}</div>` : ''}
  `;
}

function buildRubricHTML() {
  return `
    <div class="pq" style="margin-top:10px">
      <h3 style="margin:0 0 6px">سلّم التصحيح وتوزيع الدرجات</h3>
      <table>
        <tr><th>السؤال</th><th>النوع</th><th>الصعوبة</th><th>الدرجة</th></tr>
        ${s.q.map((q, i) => `<tr><td>${i + 1}</td><td>${esc(q.type)}</td><td>${esc(q.difficulty)}</td><td>${esc(q.mark)}</td></tr>`).join('')}
        <tr><th colspan="3">المجموع</th><th>${s.q.reduce((a, q) => a + (Number(q.mark) || 0), 0)} / ${esc(s.meta.total)}</th></tr>
      </table>
    </div>
  `;
}

function buildPaperHTML(ans = false, formLabel = '', forWord = false) {
  const m = s.meta;
  const t = s.style;
  const qHTML = s.q.map((q, i) => `
    <div class="pq${isLatinLangExam() ? ' pq-ltr' : ''}" dir="${isLatinLangExam() ? 'ltr' : 'rtl'}">
      <div class="pq-head">
        <span>${esc(questionHeading(i, q.type))}</span>
        <span class="pq-mark">${esc(marksLabel(q.mark))}</span>
      </div>
      ${renderQuestionBody(q, ans, forWord)}
    </div>
  `).join('');

  return `
    ${buildFirstPageHeaderHTML(ans, formLabel, forWord)}
    <div class="questions-container ${t.columns === '2' ? 'two-cols' : ''}">
      ${qHTML}
    </div>
    ${ans ? buildRubricHTML() : ''}
    <div class="paper-footer">
      <span>المدرس: ${esc(m.teacher || '................')}</span>
      <span>${esc(t.footer)}</span>
      <span>${m.reviewer ? `المدقق: ${esc(m.reviewer)}` : ''}</span>
    </div>
  `;
}

function createSheetElement(isFirst, ans, formLabel) {
  const t = s.style;
  const assets = window.SYRIAN_ASSETS || {};
  const sheet = document.createElement('div');
  sheet.className = 'sheet';
  if (t.border === 'simple') sheet.classList.add('has-border-simple');
  if (t.border === 'double') sheet.classList.add('has-border-double');
  sheet.style.fontFamily = t.font;
  sheet.style.fontSize = `${Number(t.size) || 15}px`;
  sheet.style.color = t.color;

  const frameHTML = (t.border === 'syrian' && assets.frame)
    ? `<img class="exam-frame" src="${assets.frame}" alt="">`
    : '';
  const headHTML = isFirst
    ? buildFirstPageHeaderHTML(ans, formLabel, false)
    : `<div class="sheet-cont-head"><span>تابع اختبار مادة: ${esc(s.meta.subject)} — الصف: ${esc(s.meta.grade)}</span><span>${esc(s.meta.school || s.meta.type)}</span></div>`;

  sheet.innerHTML = `
    ${frameHTML}
    <div class="sheet-body">
      ${headHTML}
      <div class="questions-container ${t.columns === '2' ? 'two-cols' : ''}"></div>
    </div>
    <div class="paper-footer">
      <span>المدرس: ${esc(s.meta.teacher || '................')}</span>
      <span>${esc(t.footer)}</span>
      <span class="page-num"></span>
    </div>
  `;
  return sheet;
}

function fitSheetsInWrapper(wrap) {
  if (!wrap) return;
  const slots = wrap.querySelectorAll('.sheet-slot');
  const availW = wrap.clientWidth - (wrap.id === 'paper-wrap' ? 20 : 0);
  if (availW <= 0) return;
  slots.forEach((slot) => {
    const sheet = slot.querySelector('.sheet');
    if (!sheet) return;
    const sheetW = sheet.offsetWidth || 794;
    const sheetH = sheet.offsetHeight || 1123;
    const scale = Math.min(1, Math.max(0.26, availW / sheetW));
    if (scale < 0.99) {
      const offsetX = Math.max(0, (availW - sheetW * scale) / 2);
      sheet.style.position = 'absolute';
      sheet.style.top = '0';
      sheet.style.right = `${offsetX}px`;
      sheet.style.transform = `scale(${scale})`;
      sheet.style.transformOrigin = 'top right';
      slot.style.height = `${Math.ceil(sheetH * scale)}px`;
    } else {
      sheet.style.position = 'relative';
      sheet.style.top = '';
      sheet.style.right = '';
      sheet.style.transform = '';
      sheet.style.transformOrigin = '';
      slot.style.height = `${sheetH}px`;
    }
  });
}

function renderPaginated(wrap, ans = false, formLabel = '') {
  if (!wrap) return;
  wrap.innerHTML = '';

  // قياس الصفحات على حاوية مخفية بحجم A4 الحقيقي (دون تحجيم المعاينة)
  const measureHost = document.createElement('div');
  measureHost.setAttribute('aria-hidden', 'true');
  measureHost.style.cssText = 'position:fixed;left:-10000px;top:0;width:210mm;visibility:hidden;pointer-events:none;z-index:-1';
  document.body.appendChild(measureHost);

  const temp = document.createElement('div');
  temp.innerHTML = s.q.map((q, i) => `
    <div class="pq${isLatinLangExam() ? ' pq-ltr' : ''}" dir="${isLatinLangExam() ? 'ltr' : 'rtl'}">
      <div class="pq-head">
        <span>${esc(questionHeading(i, q.type))}</span>
        <span class="pq-mark">${esc(marksLabel(q.mark))}</span>
      </div>
      ${renderQuestionBody(q, ans, false)}
    </div>
  `).join('') + (ans ? buildRubricHTML() : '');

  const blocks = [...temp.children];
  const sheets = [];

  const addNewSheet = (isFirst) => {
    const slot = document.createElement('div');
    slot.className = 'sheet-slot';
    const sheet = createSheetElement(isFirst, ans, formLabel);
    sheet.style.position = 'relative';
    sheet.style.transform = 'none';
    sheet.style.top = '';
    sheet.style.right = '';
    slot.appendChild(sheet);
    measureHost.appendChild(slot);
    sheets.push(sheet);
    return sheet;
  };

  let curSheet = addNewSheet(true);
  let curContainer = curSheet.querySelector('.questions-container');
  let curBody = curSheet.querySelector('.sheet-body');

  const overflows = () => curBody.scrollHeight > curBody.clientHeight + 1;

  blocks.forEach((blk) => {
    curContainer.appendChild(blk);
    if (overflows() && curContainer.children.length > 1) {
      curContainer.removeChild(blk);
      curSheet = addNewSheet(false);
      curContainer = curSheet.querySelector('.questions-container');
      curBody = curSheet.querySelector('.sheet-body');
      curContainer.appendChild(blk);
    }
  });

  const totalPages = sheets.length;
  sheets.forEach((sh, idx) => {
    const pn = sh.querySelector('.page-num');
    if (pn) pn.textContent = `صفحة ${idx + 1} من ${totalPages}${s.meta.reviewer ? ' • المدقق: ' + s.meta.reviewer : ''}`;
  });

  while (measureHost.firstChild) wrap.appendChild(measureHost.firstChild);
  measureHost.remove();
  fitSheetsInWrapper(wrap);
}

function renderPaper(container, ans = false, formLabel = '') {
  const wrap = container?.id === 'paper-wrap' ? container : $('paper-wrap');
  if (!wrap) return;
  renderPaginated(wrap, ans, formLabel);
}

function renderLivePane() {
  const host = $('live-paper-host');
  if (!host) return;
  renderPaginated(host, previewAnswers);
}

function setPreviewMode(ans) {
  previewAnswers = ans;
  const btnQ = $('btn-mode-q');
  const btnA = $('btn-mode-a');
  if (btnQ) btnQ.classList.toggle('active', !ans);
  if (btnA) btnA.classList.toggle('active', !!ans);
  if (activeTab === 'preview') renderPaper($('paper'), ans);
  if (splitView) renderLivePane();
}

function collectPrintCssLinks() {
  return [...document.querySelectorAll('link[rel="stylesheet"]')]
    .map((l) => l.href)
    .filter(Boolean)
    .map((href) => `<link rel="stylesheet" href="${href}">`)
    .join('\n');
}

function buildPrintDocumentHtml(sheetsHtml, title) {
  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<title>${esc(title)}</title>
${collectPrintCssLinks()}
<style>
  @page { size: A4 portrait; margin: 0; }
  * { box-sizing: border-box !important; }
  html, body {
    margin: 0 !important;
    padding: 0 !important;
    background: #fff !important;
    width: 210mm;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
  .print-root { margin: 0; padding: 0; }
  .sheet-slot {
    display: block;
    width: 210mm;
    height: 297mm;
    margin: 0;
    padding: 0;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
  }
  .sheet-slot:last-child {
    page-break-after: auto;
    break-after: auto;
  }
  .sheet {
    position: relative !important;
    top: 0 !important;
    right: auto !important;
    left: 0 !important;
    display: block !important;
    width: 210mm !important;
    height: 297mm !important;
    max-height: 297mm !important;
    min-height: 0 !important;
    margin: 0 !important;
    padding: 14mm 15mm 12mm !important;
    overflow: hidden !important;
    box-shadow: none !important;
    background: #fff !important;
    /* Chrome يقصّ 297mm أحياناً → تصغير طفيف يثبت الصفحة كاملة */
    transform: scale(0.96) !important;
    transform-origin: top left !important;
  }
  .exam-frame {
    position: absolute !important;
    inset: 0 !important;
    width: 100% !important;
    height: 100% !important;
    z-index: 0 !important;
    pointer-events: none !important;
    object-fit: fill !important;
  }
  .sheet-body {
    position: relative !important;
    z-index: 1 !important;
    height: calc(100% - 11mm) !important;
    max-height: calc(100% - 11mm) !important;
    overflow: hidden !important;
    padding-bottom: 2mm !important;
  }
  .paper-footer {
    position: absolute !important;
    z-index: 2 !important;
    left: 15mm !important;
    right: 15mm !important;
    bottom: 8mm !important;
    height: 8mm !important;
    margin: 0 !important;
    padding: 2mm 0 0 !important;
    border-top: 1px solid #bbb !important;
    display: flex !important;
    justify-content: space-between !important;
    align-items: center !important;
    font-size: 0.88em !important;
    background: #fff !important;
    page-break-inside: auto !important;
    break-inside: auto !important;
  }
  .pq, .sy-head, .sy-student, .exam-note, .sheet-cont-head {
    page-break-inside: avoid;
    break-inside: avoid;
  }
  @media screen {
    body { background: #525252; }
    .print-root {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 16px;
      padding: 16px 0 32px;
    }
    .sheet-slot {
      page-break-after: auto;
      break-after: auto;
      box-shadow: 0 4px 24px rgba(0,0,0,.35);
    }
  }
  @media print {
    html, body, .print-root { background: #fff !important; padding: 0 !important; gap: 0 !important; margin: 0 !important; }
    .sheet-slot {
      box-shadow: none !important;
      width: 210mm !important;
      height: 297mm !important;
      overflow: hidden !important;
    }
    .sheet {
      transform: scale(0.96) !important;
      transform-origin: top left !important;
    }
  }
</style>
</head>
<body>
  <div class="print-root">${sheetsHtml}</div>
  <script>
    window.addEventListener('load', function () {
      // انتظار تحميل الإطار والخطوط ثم طباعة
      var imgs = Array.prototype.slice.call(document.images || []);
      var wait = imgs.map(function (img) {
        if (img.complete) return Promise.resolve();
        return new Promise(function (res) {
          img.onload = img.onerror = function () { res(); };
        });
      });
      Promise.all(wait).then(function () {
        setTimeout(function () {
          window.focus();
          window.print();
        }, 300);
      });
    });
  <\/script>
</body>
</html>`;
}

function loadScriptOnce(src) {
  return new Promise((resolve, reject) => {
    const id = 'lib-' + src.split('/').pop().replace(/[^a-z0-9]+/gi, '-');
    if (document.getElementById(id)) {
      resolve();
      return;
    }
    const el = document.createElement('script');
    el.id = id;
    el.src = src;
    el.onload = () => resolve();
    el.onerror = () => reject(new Error('تعذر تحميل: ' + src));
    document.head.appendChild(el);
  });
}

async function ensurePdfLibs() {
  if (!window.html2canvas) {
    await loadScriptOnce('https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js');
  }
  if (!window.jspdf && !window.jsPDF) {
    await loadScriptOnce('https://cdn.jsdelivr.net/npm/jspdf@2.5.2/dist/jspdf.umd.min.js');
  }
}

function prepareSheetForCapture(sheet) {
  const clone = sheet.cloneNode(true);
  clone.style.cssText = [
    'position:relative',
    'top:0',
    'right:auto',
    'left:0',
    'transform:none',
    'display:block',
    'width:210mm',
    'height:297mm',
    'max-height:297mm',
    'margin:0',
    'padding:14mm 15mm 12mm',
    'overflow:hidden',
    'box-sizing:border-box',
    'background:#fff',
    'box-shadow:none'
  ].join(';');
  const body = clone.querySelector('.sheet-body');
  if (body) {
    body.style.cssText = 'position:relative;z-index:1;height:calc(100% - 11mm);max-height:calc(100% - 11mm);overflow:hidden;';
  }
  const foot = clone.querySelector('.paper-footer');
  if (foot) {
    foot.style.cssText = [
      'position:absolute',
      'z-index:2',
      'left:15mm',
      'right:15mm',
      'bottom:8mm',
      'height:8mm',
      'margin:0',
      'padding:2mm 0 0',
      'border-top:1px solid #bbb',
      'display:flex',
      'justify-content:space-between',
      'align-items:center',
      'background:#fff',
      'box-sizing:border-box'
    ].join(';');
  }
  return clone;
}

async function printExam(ans) {
  const sum = s.q.reduce((a, q) => a + (Number(q.mark) || 0), 0);
  if (sum !== Number(s.meta.total)) {
    toast(`تنبيه: مجموع الدرجات (${sum}) لا يطابق الدرجة الكلية (${s.meta.total})`, 'warn');
  }
  previewAnswers = ans;
  showTab('preview');
  renderPaginated($('paper-wrap'), ans);

  const wrap = $('paper-wrap');
  if (!wrap) return;
  const sheets = [...wrap.querySelectorAll('.sheet')];
  if (!sheets.length) {
    toast('لا توجد صفحات للتصدير', 'warn');
    return;
  }

  toast('جاري إنشاء ملف PDF...', 'ok');

  const host = document.createElement('div');
  host.setAttribute('aria-hidden', 'true');
  host.style.cssText = 'position:fixed;left:-12000px;top:0;width:210mm;background:#fff;z-index:-1;';
  document.body.appendChild(host);

  try {
    await ensurePdfLibs();
    const html2canvas = window.html2canvas;
    const JsPDF = window.jspdf?.jsPDF || window.jsPDF;
    if (!html2canvas || !JsPDF) throw new Error('مكتبات PDF غير متوفرة');

    const pdf = new JsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();

    for (let i = 0; i < sheets.length; i++) {
      const capture = prepareSheetForCapture(sheets[i]);
      host.innerHTML = '';
      host.appendChild(capture);
      const imgs = [...capture.querySelectorAll('img')];
      await Promise.all(imgs.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise((res) => { img.onload = img.onerror = () => res(); });
      }));
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));

      const canvas = await html2canvas(capture, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
        width: capture.offsetWidth,
        height: capture.offsetHeight,
        windowWidth: capture.offsetWidth,
        windowHeight: capture.offsetHeight
      });

      const img = canvas.toDataURL('image/jpeg', 0.95);
      if (i > 0) pdf.addPage();
      pdf.addImage(img, 'JPEG', 0, 0, pageW, pageH, undefined, 'FAST');
    }

    const safeSubj = String(s.meta.subject || 'اختبار').replace(/[\\/:*?"<>|]+/g, ' ').trim() || 'اختبار';
    const safeGrade = String(s.meta.grade || '').replace(/[\\/:*?"<>|]+/g, ' ').trim();
    const name = `${safeSubj}${safeGrade ? ' - ' + safeGrade : ''}.pdf`;
    pdf.save(name);
    toast('تم تنزيل ملف PDF', 'ok');
  } catch (err) {
    console.error(err);
    toast('تعذر إنشاء PDF مباشرة — سيتم فتح نافذة الطباعة', 'warn');
    const slots = [...wrap.querySelectorAll('.sheet-slot')];
    const sheetsHtml = slots.map((slot) => {
      const sh = slot.querySelector('.sheet');
      const box = document.createElement('div');
      box.className = 'sheet-slot';
      box.appendChild(prepareSheetForCapture(sh || slot));
      return box.outerHTML;
    }).join('');
    const title = `اختبار ${s.meta.subject || ''} — ${s.meta.grade || ''}`;
    const html = buildPrintDocumentHtml(sheetsHtml, title);
    const win = window.open('', '_blank');
    if (!win) {
      toast('اسمح بالنوافذ المنبثقة أو تحقق من الاتصال لتحميل مكتبات PDF', 'warn');
      return;
    }
    win.document.open();
    win.document.write(html);
    win.document.close();
  } finally {
    host.remove();
    fitSheetsInWrapper(wrap);
  }
}

function createVariant() {
  confirmModal('إنشاء نموذج ب (عشوائي)', 'سيتم خلط ترتيب الأسئلة وترتيب خيارات الاختيار من متعدد مع الحفاظ على الإجابة الصحيحة. متابعة؟', () => {
    pushUndo();
    s.q = shuffleArray(s.q).map((q) => {
      if (q.type === 'اختيار من متعدد') {
        const tagged = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }));
        const mixed = shuffleArray(tagged);
        q.options = mixed.map((x) => x.text);
        q.correctIndex = mixed.findIndex((x) => x.isCorrect);
      }
      return q;
    });
    saveAll();
    drawQuestions();
    renderPaper($('paper'), previewAnswers, 'نموذج ب');
    toast('تم إنشاء النموذج العشوائي', 'ok');
  });
}

function downloadBlob(name, data, type) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([data], { type }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1500);
}

function loadImg(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function renderSyrianHeaderPNG(ans = false, formLabel = '') {
  const m = s.meta;
  const assets = window.SYRIAN_ASSETS || {};
  const W = 1600;
  const H = 290;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // خلفية بيضاء وحواف علوية دائرية مطابقة للمعاينة
  const r = 72;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(2, H - 2);
  ctx.lineTo(2, r);
  ctx.quadraticCurveTo(2, 2, r, 2);
  ctx.lineTo(W - r, 2);
  ctx.quadraticCurveTo(W - 2, 2, W - 2, r);
  ctx.lineTo(W - 2, H - 2);
  ctx.closePath();
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.clip();

  const [ornImg, logoImg, bismImg, schoolLogoImg] = await Promise.all([
    loadImg(assets.orn),
    loadImg(assets.logo),
    loadImg(assets.bism),
    loadImg(s.logo)
  ]);

  // الزخرفة الجانبية على اليمين واليسار
  if (ornImg) {
    ctx.save();
    ctx.globalAlpha = 0.17;
    const ornW = Math.round(W * 0.25);
    ctx.drawImage(ornImg, W - ornW, 0, ornW, H);
    ctx.drawImage(ornImg, 0, 0, ornW, H);
    ctx.restore();
  }

  // شعار الجمهورية العربية السورية
  if (logoImg) {
    const lw = 380;
    const lh = Math.round((logoImg.height / logoImg.width) * lw);
    ctx.drawImage(logoImg, W - lw - 28, 18, lw, Math.min(lh, 130));
  }

  // البسملة
  if (bismImg) {
    const bw = 200;
    const bh = Math.round((bismImg.height / bismImg.width) * bw);
    ctx.drawImage(bismImg, (W - bw) / 2, 16, bw, Math.min(bh, 54));
  }

  // النصوص اليمنى (المديرية والمدرسة)
  ctx.fillStyle = '#111111';
  ctx.textAlign = 'right';
  ctx.direction = 'rtl';
  ctx.font = '600 22px Cairo, Arial, sans-serif';
  ctx.fillText(`مديرية التربية: ${m.district || '................'}`, W - 28, 195);
  ctx.fillText(`المدرسة: ${m.school || '................'}`, W - 28, 232);
  if (schoolLogoImg) {
    ctx.drawImage(schoolLogoImg, W - 95, 240, 42, 42);
  }

  // النصوص الوسطى (المادة، الصف، نوع الامتحان)
  ctx.textAlign = 'center';
  ctx.font = '700 32px Cairo, Arial, sans-serif';
  ctx.fillText(`اختبار مادة: ${m.subject}${formLabel ? ` (${formLabel})` : ''}`, W / 2, 128);
  ctx.font = '600 25px Cairo, Arial, sans-serif';
  ctx.fillText(`الصف: ${m.grade} — الفصل: ${m.semester || 'الأول'} (${m.year || ''})`, W / 2, 178);
  ctx.font = '400 22px Cairo, Arial, sans-serif';
  ctx.fillStyle = '#333333';
  ctx.fillText(`${m.type}${m.date ? ` — ${m.date}` : ''}${ans ? ' — نموذج الإجابة' : ''}`, W / 2, 222);

  // خانة الدرجة على اليسار مع الخط المائل
  ctx.fillStyle = '#111111';
  ctx.textAlign = 'left';
  ctx.font = '700 26px Cairo, Arial, sans-serif';
  ctx.fillText(`الدرجة:`, 185, 152);
  ctx.beginPath();
  ctx.moveTo(165, 100);
  ctx.lineTo(118, 190);
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#111111';
  ctx.stroke();
  ctx.fillText(`${m.total}`, 42, 152);

  ctx.restore();

  // الإطار الخارجي للرأسية
  ctx.beginPath();
  ctx.moveTo(2, H - 2);
  ctx.lineTo(2, r);
  ctx.quadraticCurveTo(2, 2, r, 2);
  ctx.lineTo(W - r, 2);
  ctx.quadraticCurveTo(W - 2, 2, W - 2, r);
  ctx.lineTo(W - 2, H - 2);
  ctx.closePath();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#111111';
  ctx.stroke();

  return canvas.toDataURL('image/png');
}

async function exportWord(ans) {
  const m = s.meta;
  const t = s.style;
  const assets = window.SYRIAN_ASSETS || {};
  const headerPNG = await renderSyrianHeaderPNG(ans, '');

  const latin = isLatinLangExam();
  const qDir = latin ? 'ltr' : 'rtl';
  const qAlign = latin ? 'left' : 'right';
  const qHTML = s.q.map((q, i) => `
    <p dir="${qDir}" align="${qAlign}" style="margin:12px 0 4px;padding-bottom:3px;border-bottom:1px solid #cbd5e1;font-weight:bold;text-align:${qAlign}">
      ${esc(questionHeading(i, q.type))} &nbsp;<span style="font-weight:normal;color:#333">${esc(marksLabel(q.mark))}</span>
    </p>
    <div dir="${qDir}" align="${qAlign}" style="text-align:${qAlign};margin-bottom:8px">${renderQuestionBody(q, ans, true)}</div>
  `).join('');

  const studentTable = `
    <table dir="rtl" cellpadding="5" cellspacing="0" style="width:100%;border-collapse:collapse;margin:4px 0 10px">
      <tr>
        <td align="right" style="width:38%;border:1px solid #111;font-size:12px;text-align:right">الاسم الثلاثي: ................................</td>
        <td align="right" style="width:24%;border:1px solid #111;font-size:12px;text-align:right">الصف / الشعبة: ${esc(m.division || '.........')}</td>
        <td align="right" style="width:18%;border:1px solid #111;font-size:12px;text-align:right">الرقم: ........</td>
        <td align="right" style="width:20%;border:1px solid #111;font-size:12px;text-align:right">المدة: ${esc(m.duration || '......')}</td>
      </tr>
    </table>
    ${t.note ? `<div dir="rtl" align="right" style="border:1px solid #444;background:#fafafa;padding:6px 10px;margin-bottom:10px;font-size:12px;text-align:right"><strong>ملاحظة:</strong> ${esc(t.note)}</div>` : ''}
  `;

  const vmlFrame = (t.border === 'syrian' && assets.frame) ? `
    <div style="mso-element:header" id="h1">
      <p class="MsoHeader" style="margin:0">
        <v:shape id="SyrianFrame" type="#_x0000_t75" style="position:absolute;left:0;top:0;width:210mm;height:297mm;z-index:-1;mso-position-horizontal:page;mso-position-vertical:page;mso-position-horizontal-relative:page;mso-position-vertical-relative:page">
          <v:imagedata src="${assets.frame}" o:title="frame"/>
        </v:shape>
      </p>
    </div>
  ` : '';

  const body = `
    ${vmlFrame}
    <div dir="rtl" align="center" style="margin-bottom:4px">
      <img src="${headerPNG}" width="660" style="width:100%;max-width:178mm;height:auto;display:block">
    </div>
    ${studentTable}
    ${qHTML}
    ${ans ? buildRubricHTML() : ''}
    <table dir="rtl" cellpadding="4" cellspacing="0" style="width:100%;border-collapse:collapse;border-top:1px solid #ccc;margin-top:14px;font-size:0.9em">
      <tr>
        <td align="right" style="width:33%;border:0;padding-top:6px;text-align:right">المدرس: ${esc(m.teacher || '................')}</td>
        <td align="center" style="width:34%;border:0;padding-top:6px;text-align:center">${esc(t.footer)}</td>
        <td align="left" style="width:33%;border:0;padding-top:6px;text-align:left">${m.reviewer ? `المدقق: ${esc(m.reviewer)}` : ''}</td>
      </tr>
    </table>
  `;

  const wordCSS = `
    @page Section1{size:210mm 297mm;margin:14mm 15mm 16mm;mso-header-margin:0mm;mso-footer-margin:10mm;mso-header:h1;mso-border-top-alt:solid #111 1.5pt;mso-border-left-alt:solid #111 1.5pt;mso-border-bottom-alt:solid #111 1.5pt;mso-border-right-alt:solid #111 1.5pt}
    div.Section1{page:Section1;border:1.5pt solid #111;padding:10pt}
    body{font-family:${t.font},Cairo,Arial;font-size:${t.size}px;color:${t.color};direction:rtl}
    table{border-collapse:collapse;width:100%}
    td,th{border:1px solid #444;padding:5px}
    .poem-table td{border:0!important;text-align:center}
    .ans-box{background:#f0fdf4;border-right:3px solid #15803d;padding:6px;margin-top:4px}
    .eq{display:inline-block;direction:ltr;unicode-bidi:isolate;font-family:'Times New Roman',serif;font-size:1.08em;vertical-align:middle;margin:0 3px}
    .eq-block{display:block;text-align:center;margin:8px auto;font-size:1.15em}
    .eq-frac{display:inline-block;vertical-align:middle;text-align:center;margin:0 4px;line-height:1.1}
    .eq-frac-num{display:block;border-bottom:1.5pt solid #111;padding:0 4pt 1pt}
    .eq-frac-den{display:block;padding:1pt 4pt 0}
    .eq-root-body{border-top:1.5pt solid #111;padding:0 2pt}
    .eq-chem{letter-spacing:0.02em}
  `;
  const doc = `<html xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" dir="rtl"><head><meta charset="utf-8"><style>${wordCSS}</style></head><body><div class="Section1">${body}</div></body></html>`;
  downloadBlob(`exam-${ans ? 'answers' : 'questions'}.doc`, doc, 'application/msword');
  toast('تم تصدير ملف Word بالتصميم السوري الكامل', 'ok');
}

function exportCSV() {
  const rows = [
    ['السؤال', 'النوع', 'الصعوبة', 'الدرجة', 'نص السؤال', 'الإجابة النموذجية'],
    ...s.q.map((q, i) => [
      i + 1,
      q.type,
      q.difficulty,
      q.mark,
      stripHTML(q.text),
      q.type === 'اختيار من متعدد' ? (q.options[q.correctIndex] || '') : (q.type === 'صح أو خطأ' ? q.tfAnswer : stripHTML(q.answer))
    ])
  ];
  const csvStr = '\ufeff' + rows.map((r) => r.map((v) => '"' + String(v).replaceAll('"', '""') + '"').join(',')).join('\n');
  downloadBlob('exam-marks.csv', csvStr, 'text/csv;charset=utf-8');
  toast('تم تصدير ملف Excel CSV', 'ok');
}

// =========================================
// 7. Archives & JSON Backup/Restore
// =========================================
function archiveSave() {
  const defaultName = `${s.meta.subject} — ${s.meta.grade} (${new Date().toLocaleDateString('ar-SY')})`;
  openModal({
    title: 'حفظ نسخة في الأرشيف',
    bodyHTML: `<label>اسم النسخة</label><input id="arch-name" value="${esc(defaultName)}">`,
    buttons: [
      { text: 'إلغاء', className: 'secondary', onClick: closeModal },
      {
        text: 'حفظ',
        className: 'primary',
        onClick: () => {
          const name = $('arch-name').value.trim() || defaultName;
          archives.unshift({ name, savedAt: new Date().toISOString(), state: JSON.parse(JSON.stringify(s)) });
          saveAll();
          drawArchives();
          closeModal();
          toast('تم حفظ النسخة في الأرشيف', 'ok');
        }
      }
    ]
  });
}

function drawArchives() {
  $('archives').innerHTML = archives.map((a, i) => `
    <div class="question">
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px">
        <strong>${esc(a.name)}</strong>
        <span class="meta-chip">${a.savedAt ? new Date(a.savedAt).toLocaleDateString('ar-SY') : ''}</span>
      </div>
      <div class="tools" style="margin-top:10px">
        <button type="button" class="small-btn" onclick="openArchive(${i})">فتح الامتحان</button>
        <button type="button" class="danger small-btn" onclick="deleteArchive(${i})">حذف</button>
      </div>
    </div>
  `).join('') || '<div class="empty-state">لا توجد نسخ محفوظة في الأرشيف بعد.</div>';
}

function openArchive(i) {
  const a = archives[i];
  if (!a) return;
  const def = defaultState();
  s = {
    meta: { ...def.meta, ...(a.state.meta || {}) },
    style: { ...def.style, ...(a.state.style || {}) },
    q: Array.isArray(a.state.q) ? a.state.q.map(normalizeQuestion) : [normalizeQuestion()],
    logo: a.state.logo || ''
  };
  undoStack = [];
  redoStack = [];
  saveAll();
  renderFields();
  drawQuestions();
  showTab('setup');
  toast('تم استعادة الامتحان من الأرشيف', 'ok');
}

function deleteArchive(i) {
  archives.splice(i, 1);
  saveAll();
  drawArchives();
}

function backupJSON() {
  downloadBlob('exam-pro-backup.json', JSON.stringify({ s, bank, archives }, null, 2), 'application/json');
  toast('تم تصدير النسخة الاحتياطية JSON', 'ok');
}

function newExam() {
  confirmModal('بدء امتحان جديد', 'سيتم تفريغ الأسئلة الحالية وبدء امتحان جديد. هل أنت متأكد؟', () => {
    pushUndo();
    s.q = [normalizeQuestion()];
    saveAll();
    drawQuestions();
    showTab('questions');
    toast('تم بدء امتحان جديد', 'ok');
  });
}

// =========================================
// Event Listeners & Boot
// =========================================
function bindEvents() {
  $('logo').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    s.logo = await compressImage(file, 400, 0.85);
    renderFields();
    saveAll();
    toast('تم رفع شعار المدرسة', 'ok');
  };

  $('qfile').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const text = await file.text();
    quranLocal = text.split(/\r?\n/).filter((x) => /^\d+\|\d+\|/.test(x)).map((x) => {
      const [sur, ayah, ...t] = x.split('|');
      return { ref: `${sur}:${ayah}`, text: t.join('|') };
    });
    toast(`تم تحميل ${quranLocal.length} آية محلياً`, 'ok');
  };

  $('restore').onchange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const d = JSON.parse(await file.text());
      if (!d.s?.meta || !Array.isArray(d.s.q)) throw new Error('Invalid');
      confirmModal('استعادة نسخة احتياطية', 'سيتم استبدال الامتحان الحالي والبنك والأرشيف بالبيانات المستوردة. متابعة؟', () => {
        const def = defaultState();
        s = {
          meta: { ...def.meta, ...d.s.meta },
          style: { ...def.style, ...(d.s.style || {}) },
          q: d.s.q.map(normalizeQuestion),
          logo: d.s.logo || ''
        };
        bank = Array.isArray(d.bank) ? d.bank : [];
        archives = Array.isArray(d.archives) ? d.archives : [];
        saveAll();
        renderFields();
        drawQuestions();
        drawBank();
        drawArchives();
        toast('تمت استعادة النسخة الاحتياطية بنجاح', 'ok');
      });
    } catch {
      toast('ملف JSON غير صالح', 'err');
    }
    e.target.value = '';
  };

  // اختصارات لوحة المفاتيح
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.key.toLowerCase() === 's') {
      e.preventDefault();
      archiveSave();
    } else if (e.ctrlKey && e.key.toLowerCase() === 'p') {
      e.preventDefault();
      printExam(false);
    } else if (e.ctrlKey && !e.shiftKey && e.key.toLowerCase() === 'z' && !document.activeElement?.isContentEditable) {
      e.preventDefault();
      undo();
    } else if (e.ctrlKey && e.key.toLowerCase() === 'y' && !document.activeElement?.isContentEditable) {
      e.preventDefault();
      redo();
    }
  });

  window.addEventListener('resize', () => {
    if (splitView) fitSheetsInWrapper($('live-paper-host'));
    if (activeTab === 'preview') fitSheetsInWrapper($('paper-wrap'));
  });
}

const SPLASH_PAGES = [
  {
    svg: `<svg width="160" height="136" viewBox="0 0 160 136" fill="none">
      <rect x="26" y="12" width="96" height="114" rx="10" fill="#fff" fill-opacity=".16" stroke="#fff" stroke-opacity=".35"/>
      <rect x="38" y="8" width="96" height="114" rx="10" fill="#ffffff"/>
      <path d="M46 22C46 17.5 49.5 14 54 14H118C122.5 14 126 17.5 126 22V38H46V22Z" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>
      <circle cx="112" cy="26" r="6" fill="#F59E0B"/>
      <rect x="54" y="21" width="38" height="4" rx="2" fill="#1E3A8A"/>
      <rect x="60" y="29" width="26" height="3" rx="1.5" fill="#60A5FA"/>
      <rect x="48" y="46" width="76" height="6" rx="2" fill="#E2E8F0"/>
      <rect x="64" y="60" width="60" height="5" rx="2.5" fill="#1E293B"/>
      <rect x="50" y="70" width="74" height="4" rx="2" fill="#94A3B8"/>
      <rect x="64" y="82" width="60" height="5" rx="2.5" fill="#1E293B"/>
      <rect x="50" y="92" width="74" height="4" rx="2" fill="#94A3B8"/>
      <circle cx="34" cy="96" r="18" fill="#10B981"/>
      <path d="M26 96L31.5 101.5L42 90" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    title: 'أهلاً بك في امتحاناتي',
    desc: 'منصة متكاملة للمدارس والمدرسين في سوريا لإعداد وطباعة الاختبارات الرسمية والمدرسية من الصف الأول الابتدائي حتى البكالوريا العلمي والأدبي.',
    features: [
      { ico: '🏛️', label: '14 مديرية سورية' },
      { ico: '🎓', label: 'الأول — البكالوريا' },
      { ico: '🏫', label: 'رسمي وخاص' }
    ]
  },
  {
    svg: `<svg width="168" height="136" viewBox="0 0 168 136" fill="none">
      <rect x="16" y="14" width="84" height="106" rx="12" fill="#ffffff"/>
      <rect x="26" y="24" width="64" height="8" rx="4" fill="#DBEAFE"/>
      <circle cx="80" cy="48" r="5" fill="#2563EB"/>
      <rect x="30" y="45" width="42" height="6" rx="3" fill="#CBD5E1"/>
      <circle cx="80" cy="66" r="5" stroke="#94A3B8" stroke-width="2"/>
      <rect x="30" y="63" width="42" height="6" rx="3" fill="#CBD5E1"/>
      <circle cx="80" cy="84" r="5" stroke="#94A3B8" stroke-width="2"/>
      <rect x="30" y="81" width="42" height="6" rx="3" fill="#CBD5E1"/>
      <rect x="86" y="34" width="68" height="68" rx="14" fill="#EFF6FF" stroke="#60A5FA" stroke-width="2"/>
      <polygon points="100,86 140,86 100,48" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="100" y="78" width="8" height="8" stroke="#1D4ED8" stroke-width="1.5"/>
      <circle cx="142" cy="24" r="14" fill="#F59E0B"/>
      <text x="142" y="29" text-anchor="middle" fill="#fff" font-size="14" font-weight="bold">√</text>
    </svg>`,
    title: 'قوالب ذكية ومحرر علمي وأدبي',
    desc: 'أسئلة مهيكلة تتطابق تلقائياً مع المادة والصف، مع رسومات هندسية وفيزيائية جانبية، شعر عمودي، تشكيل سريع، والقرآن الكريم.',
    features: [
      { ico: '📐', label: 'رسومات جانبية' },
      { ico: '✍️', label: 'تشكيل وشعر' },
      { ico: '⚖️', label: 'توزيع الدرجات' }
    ]
  },
  {
    svg: `<svg width="168" height="136" viewBox="0 0 168 136" fill="none">
      <rect x="28" y="18" width="76" height="98" rx="8" fill="#fff" fill-opacity=".22" stroke="#fff" stroke-opacity=".4"/>
      <rect x="44" y="12" width="76" height="98" rx="8" fill="#ffffff"/>
      <rect x="54" y="22" width="56" height="14" rx="4" fill="#DBEAFE"/>
      <rect x="54" y="44" width="56" height="4" rx="2" fill="#94A3B8"/>
      <rect x="54" y="54" width="44" height="4" rx="2" fill="#CBD5E1"/>
      <rect x="54" y="64" width="56" height="4" rx="2" fill="#94A3B8"/>
      <rect x="54" y="74" width="40" height="4" rx="2" fill="#CBD5E1"/>
      <rect x="96" y="80" width="52" height="26" rx="8" fill="#EF4444"/>
      <text x="122" y="97" text-anchor="middle" fill="#fff" font-size="12" font-weight="bold">PDF</text>
      <rect x="18" y="80" width="52" height="26" rx="8" fill="#2563EB" stroke="#fff" stroke-width="2"/>
      <text x="44" y="97" text-anchor="middle" fill="#fff" font-size="11" font-weight="bold">WORD</text>
    </svg>`,
    title: 'معاينة A4 حية وتصدير فوري',
    desc: 'تقسيم تلقائي لصفحات A4 بالرأسية السورية وإطارها المزخرف، بنك أسئلة متجدد، وحفظ محلي آمن يعمل حتى دون اتصال بالإنترنت.',
    features: [
      { ico: '🖨️', label: 'طباعة A4 دقيقة' },
      { ico: '📄', label: 'تصدير Word/CSV' },
      { ico: '📶', label: 'عمل أوفلاين' }
    ]
  }
];

let splashIdx = 0;
let splashAudioCtx = null;

function getSplashAudioCtx() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!splashAudioCtx) splashAudioCtx = new AC();
  return splashAudioCtx;
}

/** نغمة ترحيبية خفيفة (بدون ملف صوتي خارجي) */
async function playSplashTone(kind = 'welcome') {
  try {
    const ctx = getSplashAudioCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') await ctx.resume();
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, now);
    master.connect(ctx.destination);

    const notes = kind === 'welcome'
      ? [{ f: 523.25, t: 0, d: 0.22 }, { f: 659.25, t: 0.14, d: 0.22 }, { f: 783.99, t: 0.28, d: 0.38 }]
      : kind === 'next'
        ? [{ f: 659.25, t: 0, d: 0.12 }, { f: 783.99, t: 0.08, d: 0.16 }]
        : [{ f: 392.0, t: 0, d: 0.18 }, { f: 523.25, t: 0.12, d: 0.28 }];

    const peak = kind === 'welcome' ? 0.085 : 0.05;
    master.gain.linearRampToValueAtTime(peak, now + 0.04);
    const endAt = now + notes[notes.length - 1].t + notes[notes.length - 1].d + 0.08;
    master.gain.exponentialRampToValueAtTime(0.0001, endAt);

    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(n.f, now + n.t);
      g.gain.setValueAtTime(0.0001, now + n.t);
      g.gain.linearRampToValueAtTime(1, now + n.t + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + n.t + n.d);
      osc.connect(g);
      g.connect(master);
      osc.start(now + n.t);
      osc.stop(now + n.t + n.d + 0.02);
    });
  } catch (_) { /* تجاهل قيود التشغيل التلقائي */ }
}

function renderSplash() {
  const p = SPLASH_PAGES[splashIdx];
  $('splash-slides').innerHTML = `
    <div class="splash-slide-anim">
      <div class="splash-hero">
        <div class="splash-top-row">
          <span class="splash-step-pill">${splashIdx + 1} من ${SPLASH_PAGES.length}</span>
          <button type="button" class="splash-skip" onclick="closeSplash()">تخطي ✕</button>
        </div>
        <div class="splash-illustration">${p.svg}</div>
      </div>
      <div class="splash-body">
        <h2>${esc(p.title)}</h2>
        <p>${esc(p.desc)}</p>
        <div class="splash-features">
          ${p.features.map((f) => `<div class="splash-feat"><span class="sf-ico">${f.ico}</span><span>${esc(f.label)}</span></div>`).join('')}
        </div>
      </div>
    </div>
  `;
  $('splash-dots').innerHTML = SPLASH_PAGES.map((_, i) =>
    `<span class="splash-dot ${i === splashIdx ? 'active' : ''}"></span>`
  ).join('');
  $('splash-prev').hidden = splashIdx === 0;
  $('splash-next').textContent = splashIdx === SPLASH_PAGES.length - 1 ? 'ابدأ العمل الآن' : 'التالي';
}

function openSplash(idx = 0) {
  splashIdx = idx;
  renderSplash();
  const overlay = $('splash-overlay');
  overlay.hidden = false;
  let tonePlayed = false;
  const tryTone = () => {
    if (tonePlayed) return;
    tonePlayed = true;
    playSplashTone('welcome');
  };
  tryTone();
  // إن منع المتصفح التشغيل التلقائي تُشغَّل النغمة مع أول لمسة
  overlay.addEventListener('pointerdown', () => {
    const ctx = getSplashAudioCtx();
    if (ctx && ctx.state === 'suspended') {
      tonePlayed = false;
      tryTone();
    }
  }, { once: true });
}

function stepSplash(dir) {
  if (splashIdx + dir >= SPLASH_PAGES.length) {
    closeSplash();
    return;
  }
  splashIdx = Math.max(0, Math.min(SPLASH_PAGES.length - 1, splashIdx + dir));
  renderSplash();
  playSplashTone(dir > 0 ? 'next' : 'back');
}

async function closeSplash() {
  playSplashTone('back');
  $('splash-overlay').hidden = true;
  await dbSet('sySplashDone', true);
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if ($('btn-theme')) $('btn-theme').textContent = theme === 'dark' ? 'نهاري' : 'ليلي';
}

async function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  await dbSet('syTheme', next);
}

(async function boot() {
  const savedTheme = await dbGet('syTheme');
  if (savedTheme === 'dark') applyTheme('dark');
  await loadAll();
  initNav();
  initToolbar();
  initBankFilters();
  initPoetryUI();
  renderFields();
  drawQuestions();
  updateStats();
  updateUndoButtons();
  bindEvents();
  showTab('setup');

  // السبلاش التعريفي مع الشرح عند كل تشغيل
  openSplash(0);

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('./sw.js').catch(() => {});
  }
})();
