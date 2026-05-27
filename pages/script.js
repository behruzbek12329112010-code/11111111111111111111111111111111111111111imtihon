const ALL_QUESTIONS = [
  // O'ZGARUVCHILAR
  {
    cat: "O'zgaruvchilar",
    q: "Qaysi kalit so'z bilan e'lon qilingan o'zgaruvchini qayta belgilash mumkin emas?",
    code: null,
    opts: ["var", "let", "const", "function"],
    ans: 2,
    exp: "<strong>const</strong> bilan e'lon qilingan o'zgaruvchiga keyinroq qiymat berish mumkin emas."
  },
  {
    cat: "O'zgaruvchilar",
    q: "Quyidagi kodning natijasi nima?",
    code: `console.log(x);\nvar x = 5;`,
    opts: ["5", "ReferenceError", "undefined", "null"],
    ans: 2,
    exp: "<strong>Hoisting</strong> tufayli var yuqoriga ko'tariladi, lekin qiymati ko'tarilmaydi → undefined."
  },
  {
    cat: "O'zgaruvchilar",
    q: "let va var o'rtasidagi asosiy farq nima?",
    code: null,
    opts: ["let tezroq ishlaydi","let block scope, var function scope","var const bilan bir xil","let faqat raqamlar uchun"],
    ans: 1,
    exp: "<strong>let</strong> — block scope. <strong>var</strong> — function scope."
  },
  // DATA TYPES
  {
    cat: "Data Types",
    q: "typeof null ning natijasi nima?",
    code: `console.log(typeof null);`,
    opts: ["null", "undefined", "object", "boolean"],
    ans: 2,
    exp: "Bu JavaScriptdagi mashhur <strong>bug</strong>. typeof null === 'object'."
  },
  {
    cat: "Data Types",
    q: "Qaysi qiymatlar falsy hisoblanadi?",
    code: null,
    opts: ["0, '', null, undefined, NaN, false","0, '', null, undefined, NaN, false, []","faqat false va null","0, false, null"],
    ans: 0,
    exp: "6 ta falsy: <strong>false, 0, '', null, undefined, NaN</strong>. Bo'sh [] va {} — truthy!"
  },
  {
    cat: "Data Types",
    q: "Quyidagi natija nima?",
    code: `console.log(1 + '2');\nconsole.log(1 - '2');`,
    opts: ["3 va -1", "'12' va -1", "'12' va NaN", "NaN va NaN"],
    ans: 1,
    exp: "<strong>+</strong> string bilan concatenation → '12'. <strong>-</strong> string ni raqamga convert qiladi → -1."
  },
  {
    cat: "Data Types",
    q: "=== va == farqi?",
    code: `console.log(0 == false);\nconsole.log(0 === false);`,
    opts: ["ikkalasi ham false","true va false","ikkalasi ham true","false va true"],
    ans: 1,
    exp: "<strong>==</strong> type coercion qiladi → true. <strong>===</strong> type + qiymat → false."
  },
  // FUNKSIYALAR
  {
    cat: "Funksiyalar",
    q: "Arrow function va oddiy function asosiy farqi?",
    code: null,
    opts: ["Arrow function tezroq","Arrow function o'zining this ga ega emas","Arrow function faqat ES5 da bor","Hech qanday farq yo'q"],
    ans: 1,
    exp: "Arrow function o'zining <strong>this</strong> kontekstiga ega emas — tashqi this ni oladi."
  },
  {
    cat: "Funksiyalar",
    q: "Quyidagi kodning natijasi nima?",
    code: `function greet(name = 'Dunyo') {\n  return 'Salom, ' + name;\n}\nconsole.log(greet());`,
    opts: ["Salom, undefined","Salom, Dunyo","Error","Salom, "],
    ans: 1,
    exp: "<strong>Default parameter</strong> — argument berilmasa default qiymat ishlatiladi."
  },
  {
    cat: "Funksiyalar",
    q: "Closure nima?",
    code: null,
    opts: ["Funksiyani to'xtatish","Funksiya tashqi scope o'zgaruvchilariga kirish huquqi","Funksiyani array ga saqlash","Xatolikni ushlab olish"],
    ans: 1,
    exp: "<strong>Closure</strong> — funksiya o'zi yaratilgan scope'dagi o'zgaruvchilarni eslab qolishi."
  },
  {
    cat: "Funksiyalar",
    q: "IIFE nima?",
    code: `(function() {\n  console.log('Men IIFE man!');\n})();`,
    opts: ["Immediately Invoked Function Expression","Internal Index Function Element","Iterable Interface for Functions","Infinite Iterative Function"],
    ans: 0,
    exp: "<strong>IIFE</strong> — e'lon qilinishi bilanoq chaqiriladi. Global scope'ni ifloslantirmaslik uchun."
  },
  // ARRAY
  {
    cat: "Array Metodlar",
    q: "map() va forEach() farqi?",
    code: null,
    opts: ["Hech qanday farq yo'q","map() yangi array qaytaradi, forEach() qaytarmaydi","forEach() tezroq","map() faqat raqamlar bilan"],
    ans: 1,
    exp: "<strong>map()</strong> yangi array qaytaradi. <strong>forEach()</strong> undefined qaytaradi."
  },
  {
    cat: "Array Metodlar",
    q: "Quyidagi natija nima?",
    code: `const arr = [1,2,3,4,5];\nconst result = arr.filter(x => x > 2).map(x => x * 2);\nconsole.log(result);`,
    opts: ["[3,4,5]","[6,8,10]","[2,4,6,8,10]","[1,2,3,4,5]"],
    ans: 1,
    exp: "filter → [3,4,5], keyin map x2 → [6,8,10]."
  },
  {
    cat: "Array Metodlar",
    q: "reduce() nima uchun?",
    code: `const sum = [1,2,3,4].reduce((acc, val) => acc + val, 0);`,
    opts: ["Arrayni filtrlash","Yangi arrayga aylantirish","Arrayni bitta qiymatga kamaytirish","Arrayni tartiblash"],
    ans: 2,
    exp: "<strong>reduce()</strong> — elementlarni qayta ishlab bitta yakuniy qiymat chiqaradi. 1+2+3+4=10."
  },
  {
    cat: "Array Metodlar",
    q: "splice() va slice() farqi?",
    code: null,
    opts: ["Ikkalasi bir xil","slice() o'zgartirmaydi, splice() o'zgartiradi","splice() yangi array qaytaradi","slice() faqat delete qiladi"],
    ans: 1,
    exp: "<strong>slice()</strong> asl arrayni o'zgartirmaydi. <strong>splice()</strong> asl arrayni o'zgartiradi."
  },
  // ASYNC
  {
    cat: "Async / Promise",
    q: "Promise'ning holatlari?",
    code: null,
    opts: ["pending, resolved, rejected","pending, fulfilled, rejected","waiting, done, error","start, success, fail"],
    ans: 1,
    exp: "<strong>pending</strong>, <strong>fulfilled</strong>, <strong>rejected</strong>."
  },
  {
    cat: "Async / Promise",
    q: "async/await nima?",
    code: null,
    opts: ["Yangi data type","Promise bilan ishlashni osonlashtiruvchi sintaksis","Faqat Node.js da ishlaydi","setTimeout ning qisqartmasi"],
    ans: 1,
    exp: "<strong>async/await</strong> — Promise ustida qurilgan sintaktik shakar."
  },
  {
    cat: "Async / Promise",
    q: "Quyidagi kod nima chiqaradi?",
    code: `console.log('1');\nsetTimeout(() => console.log('2'), 0);\nconsole.log('3');`,
    opts: ["1,2,3","1,3,2","2,1,3","3,1,2"],
    ans: 1,
    exp: "<strong>Event Loop</strong>: sync kod avval tugaydi. setTimeout 0ms bo'lsa ham queue ga ketadi → 1,3,2."
  },
  // OBJECT
  {
    cat: "Object / ES6+",
    q: "Destructuring nima?",
    code: `const {name, age} = {name: 'Ali', age: 20};`,
    opts: ["Objectni o'chirish","Object xususiyatlarini alohida o'zgaruvchilarga ajratish","Objectni copy qilish","Objectni array ga aylantirish"],
    ans: 1,
    exp: "<strong>Destructuring</strong> — object dan qiymatlarni alohida o'zgaruvchilarga saqlash."
  },
  {
    cat: "Object / ES6+",
    q: "Spread operator nima uchun?",
    code: `const a = [1,2];\nconst b = [...a, 3, 4];`,
    opts: ["Array ni o'chirish","Array yoki objectni yoyish (copy/merge)","Array ni filter qilish","Raqamlarni ko'paytirish"],
    ans: 1,
    exp: "<strong>Spread (...)</strong> — iterable ni individual elementlarga yoyadi. b = [1,2,3,4]."
  },
  {
    cat: "Object / ES6+",
    q: "Quyidagi natija nima?",
    code: `const obj = {a:1};\nconst copy = obj;\ncopy.a = 99;\nconsole.log(obj.a);`,
    opts: ["1","99","undefined","Error"],
    ans: 1,
    exp: "Objectlar <strong>reference</strong> orqali ko'chiriladi → obj.a ham 99 bo'ladi."
  },
  {
    cat: "Object / ES6+",
    q: "Object.keys(), values(), entries() nima qaytaradi?",
    code: `const o = {x:1, y:2};`,
    opts: ["Barchasi bir xil","keys→kalit array, values→qiymat array, entries→[kalit,qiymat] array","keys→qiymat, values→kalit","Faqat keys() ishlaydi"],
    ans: 1,
    exp: "keys→['x','y'], values→[1,2], entries→[['x',1],['y',2]]."
  },
  // DOM
  {
    cat: "DOM",
    q: "getElementById va querySelector farqi?",
    code: null,
    opts: ["Hech qanday farq yo'q","querySelector har qanday CSS selectorni qabul qiladi, getElementById faqat ID","getElementById tezroq emas","querySelector faqat class uchun"],
    ans: 1,
    exp: "<strong>querySelector</strong> — har qanday CSS selector. getElementById — faqat ID."
  },
  {
    cat: "DOM",
    q: "Event bubbling nima?",
    code: null,
    opts: ["Event faqat target elementda","Event target dan ota elementlarga ko'tarilib ketadi","Event hamma elementlarga bir vaqtda","Event faqat body da"],
    ans: 1,
    exp: "<strong>Event bubbling</strong> — target → parent → grandparent → document."
  },
  // ERROR
  {
    cat: "Error Handling",
    q: "finally bloki qachon ishlaydi?",
    code: null,
    opts: ["Faqat xato bo'lsa","Faqat xato bo'lmasa","Har doim, xato bo'lsa ham bo'lmasa ham","Hech qachon avtomatik emas"],
    ans: 2,
    exp: "<strong>finally</strong> — har doim ishlaydi. Resurslarni tozalash uchun."
  },
  // CLASS
  {
    cat: "Class / OOP",
    q: "Quyidagi kodda nima chiqadi?",
    code: `class Animal {\n  constructor(name) { this.name = name; }\n  speak() { return this.name + ' gapirdi'; }\n}\nconst a = new Animal('Sherali');\nconsole.log(a.speak());`,
    opts: ["undefined gapirdi","Sherali gapirdi","Error","Animal gapirdi"],
    ans: 1,
    exp: "constructor this.name = 'Sherali' qiladi. speak() → 'Sherali gapirdi'."
  },
  {
    cat: "Class / OOP",
    q: "Inheritance uchun qaysi kalit so'z?",
    code: `class Dog extends Animal { }`,
    opts: ["implements","extends","inherits","super"],
    ans: 1,
    exp: "<strong>extends</strong> — meros olish. <strong>super()</strong> ota class constructor'ini chaqiradi."
  }
];

let questions = [...ALL_QUESTIONS];
let currentIndex = 0;
let correctCount = 0;
let answered = false;
let selectedCat = 'Hammasi';

const categories = ['Hammasi', ...new Set(ALL_QUESTIONS.map(q => q.cat))];

function initCatFilter() {
  const cf = document.getElementById('cat-filter');
  cf.innerHTML = '';
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = 'cat-btn' + (cat === selectedCat ? ' active' : '');
    btn.textContent = cat;
    btn.onclick = () => {
      selectedCat = cat;
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterAndRestart();
    };
    cf.appendChild(btn);
  });
}

function filterAndRestart() {
  questions = selectedCat === 'Hammasi'
    ? [...ALL_QUESTIONS]
    : ALL_QUESTIONS.filter(q => q.cat === selectedCat);
  currentIndex = 0; correctCount = 0; answered = false;
  document.getElementById('result-screen').style.display = 'none';
  document.getElementById('quiz-container').style.display = 'block';
  updateStats(); renderQuestion();
}

function updateStats() {
  document.getElementById('stat-current').textContent = Math.min(currentIndex + 1, questions.length);
  document.getElementById('stat-total').textContent = questions.length;
  document.getElementById('stat-correct').textContent = correctCount;
  const pct = currentIndex > 0 ? Math.round((correctCount / currentIndex) * 100) : 0;
  document.getElementById('stat-score').textContent = pct + '%';
  document.getElementById('progress-fill').style.width = ((currentIndex / questions.length) * 100) + '%';
}

function renderQuestion() {
  const container = document.getElementById('quiz-container');
  if (currentIndex >= questions.length) { showResult(); return; }
  const q = questions[currentIndex];
  const letters = ['A','B','C','D'];
  container.innerHTML = `
    <div class="question-card">
      <div class="q-meta">
        <span class="q-num">Savol ${currentIndex+1} / ${questions.length}</span>
        <span class="q-category">${q.cat}</span>
      </div>
      <div class="q-text">${q.q}</div>
      ${q.code ? `<div class="q-code">${q.code}</div>` : ''}
      <div class="options">
        ${q.opts.map((opt,i) => `
          <button class="option" onclick="selectAnswer(${i})" id="opt-${i}">
            <span class="opt-letter">${letters[i]}</span>${opt}
          </button>`).join('')}
      </div>
      <div class="explanation" id="explanation">${q.exp}</div>
    </div>`;
  answered = false;
  document.getElementById('btn-next').style.display = 'none';
  document.getElementById('btn-restart').style.display = 'inline-block';
  updateStats();
}

function selectAnswer(idx) {
  if (answered) return;
  answered = true;
  const q = questions[currentIndex];
  const opts = document.querySelectorAll('.option');
  opts.forEach(o => o.disabled = true);
  if (idx === q.ans) { opts[idx].classList.add('correct'); correctCount++; }
  else { opts[idx].classList.add('wrong'); opts[q.ans].classList.add('correct'); }
  document.getElementById('explanation').classList.add('show');
  document.getElementById('btn-next').style.display = 'inline-block';
  updateStats();
}

function nextQuestion() { currentIndex++; renderQuestion(); }

function showResult() {
  document.getElementById('quiz-container').style.display = 'none';
  document.getElementById('btn-next').style.display = 'none';
  document.getElementById('btn-restart').style.display = 'none';
  document.getElementById('progress-fill').style.width = '100%';
  const pct = Math.round((correctCount / questions.length) * 100);
  document.getElementById('result-screen').style.display = 'block';
  document.getElementById('final-score').innerHTML = `<span>${correctCount}</span>/${questions.length}`;
  const msgs = ['🔥 Yana urinib ko\'r!','📚 Zaif joylarni o\'rgan.','💪 Yaxshi! Yana mashq qil.','🏆 Ajoyib! Imtihonga tayyor!'];
  const level = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
  document.getElementById('result-msg').textContent = `${pct}% — ${msgs[level]}`;
}

function restart() { filterAndRestart(); }

function shuffleAndRestart() {
  questions = selectedCat === 'Hammasi' ? [...ALL_QUESTIONS] : ALL_QUESTIONS.filter(q => q.cat === selectedCat);
  for (let i = questions.length-1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i+1));
    [questions[i], questions[j]] = [questions[j], questions[i]];
  }
  currentIndex = 0; correctCount = 0; answered = false;
  document.getElementById('result-screen').style.display = 'none';
  document.getElementById('quiz-container').style.display = 'block';
  updateStats(); renderQuestion();
}

initCatFilter(); updateStats(); renderQuestion();