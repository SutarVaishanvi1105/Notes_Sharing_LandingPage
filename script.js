/* ─── DATA ─── */
const NOTES = [
  {id:1,title:"Differential Equations – Complete Guide",subject:"Mathematics",type:"PDF",author:"Priya S.",ai:"PS",ac:"#63b3ed",bg:"linear-gradient(135deg,#0f1f3d,#1a2f5a)",em:"📐",tag:"detailed",dl:340,liked:false,desc:"Covers ODE, PDE, Laplace transforms with solved examples and previous year questions including step-by-step solutions."},
  {id:2,title:"Quantum Mechanics Basics",subject:"Physics",type:"PDF",author:"Arjun M.",ai:"AM",ac:"#4fd1c5",bg:"linear-gradient(135deg,#071e1c,#0f2e2b)",em:"⚛️",tag:"exam",dl:218,liked:false,desc:"Schrödinger equation, wave functions, particle in a box and hydrogen atom model with worked problems."},
  {id:3,title:"Organic Chemistry Reactions",subject:"Chemistry",type:"DOC",author:"Sneha K.",ai:"SK",ac:"#f6ad55",bg:"linear-gradient(135deg,#1e1004,#2e1b06)",em:"🧪",tag:"diagram",dl:195,liked:false,desc:"All major named reactions with full mechanisms, stereochemistry notes and exam-focused summary cards."},
  {id:4,title:"Data Structures & Algorithms",subject:"Computer Science",type:"PPT",author:"Vaishnavi S.",ai:"VS",ac:"#f687b3",bg:"linear-gradient(135deg,#1f0714,#2e0f1e)",em:"💻",tag:"detailed",dl:512,liked:false,desc:"Trees, graphs, sorting, dynamic programming with Big-O analysis. Includes interview patterns."},
  {id:5,title:"Digital Electronics – Logic Gates",subject:"Electronics",type:"PDF",author:"Kavya R.",ai:"KR",ac:"#68d391",bg:"linear-gradient(135deg,#031507,#071f0b)",em:"🔌",tag:"lab",dl:143,liked:false,desc:"Combinational and sequential circuits, K-maps, flip-flops and FSM design with truth tables."},
  {id:6,title:"Macroeconomics – Keynesian Theory",subject:"Economics",type:"DOC",author:"Harsh P.",ai:"HP",ac:"#f6ad55",bg:"linear-gradient(135deg,#1a1200,#271c00)",em:"📊",tag:"short",dl:97,liked:false,desc:"IS-LM model, fiscal and monetary policy, AD-AS framework explained with clear diagrams."},
  {id:10,title:"DBMS – SQL & Normalization",subject:"Computer Science",type:"DOC",author:"Rohan T.",ai:"RT",ac:"#f687b3",bg:"linear-gradient(135deg,#1f0714,#2e0f1e)",em:"🗄️",tag:"detailed",dl:421,liked:false,desc:"ER modeling, joins, indexing, 1NF to BCNF, transactions and ACID with lots of examples."},
  {id:11,title:"OS – Process Scheduling",subject:"Computer Science",type:"PPT",author:"Ananya B.",ai:"AB",ac:"#68d391",bg:"linear-gradient(135deg,#031507,#071f0b)",em:"⚙️",tag:"exam",dl:309,liked:false,desc:"FCFS, SJF, Round Robin, Priority scheduling with Gantt charts and solved problems."},
  {id:12,title:"Electromagnetism – Maxwell's Equations",subject:"Physics",type:"PDF",author:"Siddharth L.",ai:"SL",ac:"#f6ad55",bg:"linear-gradient(135deg,#1e1004,#2e1b06)",em:"⚡",tag:"detailed",dl:256,liked:false,desc:"Curl, divergence, electromagnetic waves, Poynting vector and boundary conditions with derivations."},
];

const FAQS = [
  {q:"How do I upload notes?",a:"Click 'Upload ↑' in the top navigation. Fill in the title, select your subject, optionally add a description and tags, then attach your file (PDF, DOC or PPT). Hit 'Publish Notes' and it goes live instantly."},
  {q:"What file formats are supported?",a:"We support PDF, DOC, DOCX, PPT and PPTX. PDF is recommended for best cross-device compatibility. Maximum file size is 50 MB per upload."},
  {q:"Are all notes free to download?",a:"Yes! NoteNest is fully free. All notes are shared by students for students — no paywalls, no subscriptions."},
  {q:"How do I search for specific notes?",a:"Use the Browse page: search by keyword, filter by subject and file type, and click topic chips like 'Exam Prep' or 'Diagrams' to narrow results instantly."},
  {q:"Can I delete notes I've uploaded?",a:"Yes — go to My Notes → My Uploads, open any note, and use the delete button. Deletion is permanent so please double-check before confirming."},
  {q:"How are notes rated?",a:"Students can like (♥) notes they find helpful. Notes with more likes get higher visibility in search results. Quality is community-driven."},
  {q:"Is my personal data safe?",a:"We take privacy seriously. Your email is never shown publicly — only your display name appears on uploaded notes. We never sell data to third parties."},
];

/* ─── NAV ─── */
let activeTag = '';
function nav(id, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById('pg-'+id).classList.add('active');
  document.querySelectorAll('.nav-pill').forEach(b => b.classList.remove('active'));
  if (btn) { btn.classList.add('active'); }
  else { document.querySelectorAll('.nav-pill').forEach(b => { if (b.dataset.page === id) b.classList.add('active'); }); }
  window.scrollTo({top:0,behavior:'smooth'});
  if (id === 'browse')  filterNotes();
  if (id === 'profile') { buildGrid(NOTES.filter(n=>n.author.includes('Vaishnavi ')), 'myGrid', true); buildGrid(NOTES.filter((_,i)=>i%3===0), 'savedGrid', false); }
}

/* ─── THEME ─── */
function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-theme') === 'dark';
  html.setAttribute('data-theme', isDark ? 'light' : 'dark');
  document.getElementById('theme-knob').textContent = isDark ? '☀️' : '🌙';
  document.getElementById('theme-lbl').textContent  = isDark ? 'Light' : 'Dark';
  toast(isDark ? '☀️' : '🌙', isDark ? 'Light mode on' : 'Dark mode on');
}

/* ─── TOAST ─── */
let tTimer;
function toast(ico, msg) {
  const t = document.getElementById('toast');
  document.getElementById('ticon').textContent = ico + ' ';
  document.getElementById('tmsg').textContent  = msg;
  t.classList.add('show');
  clearTimeout(tTimer);
  tTimer = setTimeout(() => t.classList.remove('show'), 3200);
}

/* ─── MODAL ─── */
function openModal(id) {
  const n = NOTES.find(x=>x.id===id); if (!n) return;
  const sc = {Mathematics:'rgba(99,179,237,0.15)',Physics:'rgba(79,209,197,0.15)',Chemistry:'rgba(246,173,85,0.15)','Computer Science':'rgba(246,135,179,0.15)','Data Structures':'rgba(183,148,244,0.15)',Electronics:'rgba(104,211,145,0.15)',Economics:'rgba(246,173,85,0.15)'};
  const tc = {Mathematics:'#63b3ed',Physics:'#4fd1c5',Chemistry:'#f6ad55','Computer Science':'#f687b3','Data Structures':'#b794f4',Electronics:'#68d391',Economics:'#f6ad55'};
  const typC = {PDF:'rgba(246,135,179,0.15)',DOC:'rgba(79,209,197,0.15)',PPT:'rgba(246,173,85,0.15)'};
  const typT = {PDF:'#f687b3',DOC:'#4fd1c5',PPT:'#f6ad55'};
  document.getElementById('modal-body').innerHTML = `
    <div class="modal-title">${n.em} ${n.title}</div>
    <div class="modal-tags">
      <span class="modal-tag" style="background:${sc[n.subject]||'rgba(255,255,255,0.08)'};color:${tc[n.subject]||'#94a3b8'}">${n.subject}</span>
      <span class="modal-tag" style="background:${typC[n.type]};color:${typT[n.type]};font-family:'JetBrains Mono',monospace;font-size:0.68rem">${n.type}</span>
      <span class="modal-tag" style="background:var(--bg-tag);color:var(--text-secondary)">by ${n.author}</span>
    </div>
    <p class="modal-desc">${n.desc}</p>
    <div class="modal-btns">
      <button class="mbtn-primary" onclick="toast('📥','Downloading — ${n.title.substring(0,30)}...');closeModal()">⬇ Download</button>
      <button class="mbtn-ghost"   onclick="likeFn(${n.id});closeModal()">♥ Like</button>
      <button class="mbtn-ghost"   onclick="closeModal()">Close</button>
    </div>
  `;
  document.getElementById('overlay').classList.add('on');
}
function closeModal() { document.getElementById('overlay').classList.remove('on'); }
document.getElementById('overlay').addEventListener('click', e => { if (e.target === e.currentTarget) closeModal(); });

/* ─── BUILD CARDS ─── */
const SC = {Mathematics:'rgba(99,179,237,0.12)',Physics:'rgba(79,209,197,0.12)',Chemistry:'rgba(246,173,85,0.12)','Computer Science':'rgba(246,135,179,0.12)','Data Structures':'rgba(183,148,244,0.12)',Electronics:'rgba(104,211,145,0.12)',Economics:'rgba(246,173,85,0.12)'};
const TC = {Mathematics:'#63b3ed',Physics:'#4fd1c5',Chemistry:'#f6ad55','Computer Science':'#f687b3','Data Structures':'#b794f4',Electronics:'#68d391',Economics:'#f6ad55'};
const TYPBG = {PDF:'rgba(246,135,179,0.18)',DOC:'rgba(79,209,197,0.18)',PPT:'rgba(246,173,85,0.18)'};
const TYPC  = {PDF:'#f687b3',DOC:'#4fd1c5',PPT:'#f6ad55'};
const STARS = ['','★☆☆☆☆','★★☆☆☆','★★★☆☆','★★★★☆','★★★★★'];

function card(n, del=false) {
  const starsVal = STARS[3 + (n.id % 3 === 0 ? 2 : n.id % 3 === 1 ? 1 : 0)];
  return `<div class="ncard" style="animation-delay:${(Math.random()*0.25).toFixed(2)}s">
    <div class="ncard-thumb" style="background:${n.bg}">
      ${n.em}
      <span class="file-badge" style="background:${TYPBG[n.type]};color:${TYPC[n.type]}">${n.type}</span>
    </div>
    <div class="ncard-body">
      <span class="subj-pill" style="background:${SC[n.subject]||'rgba(255,255,255,0.07)'};color:${TC[n.subject]||'#94a3b8'}">${n.subject}</span>
      <div class="ncard-title">${n.title}</div>
      <div class="ncard-meta">
        <div class="ncard-author">
          <div class="avatar" style="background:${n.ac}22;color:${n.ac}">${n.ai}</div>
          <span class="author-name">${n.author}</span>
        </div>
        <div class="ncard-btns">
          <div class="ico-btn ${n.liked?'loved':''}" onclick="likeFn(${n.id})" title="Like">♥</div>
          <div class="ico-btn" onclick="openModal(${n.id})" title="Preview">👁</div>
          ${del?`<div class="ico-btn" onclick="delNote(${n.id})" title="Delete" style="color:var(--accent-pink)">🗑</div>`:''}
        </div>
      </div>
      <div class="ncard-foot">
        <span class="dl-count">⬇ ${n.dl} downloads</span>
        <span class="stars">${starsVal}</span>
      </div>
    </div>
  </div>`;
}

function buildGrid(list, gid, del=false) {
  const el = document.getElementById(gid); if (!el) return;
  el.innerHTML = list.length
    ? list.map(n => card(n, del)).join('')
    : `<div class="empty"><span class="empty-ico">🔍</span><p>No notes found. Try different filters.</p></div>`;
}

/* ─── FILTER ─── */
function filterNotes() {
  const q   = (document.getElementById('sq').value||'').toLowerCase();
  const sub = document.getElementById('sf').value;
  const typ = document.getElementById('tf').value;
  const res = NOTES.filter(n => {
    const mq  = !q   || n.title.toLowerCase().includes(q) || n.subject.toLowerCase().includes(q) || n.desc.toLowerCase().includes(q);
    const ms  = !sub || n.subject === sub;
    const mt  = !typ || n.type === typ;
    const mta = !activeTag || n.tag === activeTag;
    return mq && ms && mt && mta;
  });
  document.getElementById('rcount').textContent = res.length;
  buildGrid(res, 'notesGrid');
}

document.getElementById('chips').addEventListener('click', e => {
  const c = e.target.closest('.chip'); if (!c) return;
  document.querySelectorAll('.chip').forEach(x => x.classList.remove('on'));
  c.classList.add('on');
  activeTag = c.dataset.t;
  filterNotes();
});

/* ─── LIKE ─── */
function likeFn(id) {
  const n = NOTES.find(x=>x.id===id); if (!n) return;
  n.liked = !n.liked; n.dl += n.liked ? 1 : -1;
  filterNotes();
  toast(n.liked?'♥':'♡', n.liked?'Added to liked notes':'Removed from liked notes');
}

/* ─── DELETE ─── */
let myList = NOTES.filter(n=>n.author.includes('Vaishnavi '));
function delNote(id) {
  myList = myList.filter(n=>n.id!==id);
  buildGrid(myList, 'myGrid', true);
  toast('🗑','Note removed from your uploads');
}

/* ─── UPLOAD ─── */
function handleDrop(e) {
  e.preventDefault(); document.getElementById('dropArea').classList.remove('over');
  if (e.dataTransfer.files[0]) pickFile(e.dataTransfer.files[0]);
}
function pickFile(f) {
  if (!f) return;
  document.getElementById('chosenName').textContent = f.name;
  document.getElementById('chosenSize').textContent = (f.size/1048576).toFixed(2)+' MB';
  document.getElementById('chosenFile').classList.add('vis');
  document.getElementById('dropArea').style.borderColor = 'var(--accent-teal)';
  document.getElementById('upOk').classList.remove('vis');
}
function clearFile() {
  document.getElementById('chosenFile').classList.remove('vis');
  document.getElementById('fInput').value = '';
  document.getElementById('dropArea').style.borderColor = '';
}
function doUpload() {
  if (!document.getElementById('uTitle').value || !document.getElementById('uSubject').value) {
    toast('⚠️','Please fill Title and Subject'); return;
  }
  const pw = document.getElementById('progWrap');
  const pf = document.getElementById('progFill');
  const ok = document.getElementById('upOk');
  pw.classList.add('vis'); pf.style.width='0%'; ok.classList.remove('vis');
  let w = 0;
  const iv = setInterval(() => {
    w += Math.random()*20;
    if (w >= 100) {
      w = 100; clearInterval(iv); pf.style.width='100%';
      setTimeout(() => {
        pw.classList.remove('vis'); ok.classList.add('vis'); clearFile();
        ['uTitle','uDesc','uTags'].forEach(id => { document.getElementById(id).value=''; });
        document.getElementById('uSubject').value = '';
        toast('🎉','Notes published to the library!');
      }, 350);
    } else pf.style.width = w+'%';
  }, 130);
}

/* ─── PROFILE TABS ─── */
function switchTab(tab, btn) {
  document.querySelectorAll('#tabstrip .tabpill').forEach(b => b.classList.remove('on'));
  btn.classList.add('on');
  ['t-uploads','t-saved','t-settings'].forEach(id => {
    document.getElementById(id).style.display = (id === 't-'+tab) ? 'block' : 'none';
  });
}

/* ─── FAQ ─── */
const faqList = document.getElementById('faqList');
FAQS.forEach(f => {
  const d = document.createElement('div');
  d.className = 'acc';
  d.innerHTML = `<div class="acc-head" onclick="toggleAcc(this)"><span class="acc-q">${f.q}</span><span class="acc-chevron">▾</span></div><div class="acc-body"><p>${f.a}</p></div>`;
  faqList.appendChild(d);
});
function toggleAcc(h) {
  const open = h.parentNode.classList.contains('open');
  document.querySelectorAll('.acc.open').forEach(a => { a.classList.remove('open'); a.querySelector('.acc-body').classList.remove('open'); });
  if (!open) { h.parentNode.classList.add('open'); h.nextElementSibling.classList.add('open'); }
}

/* ─── INIT ─── */
filterNotes();
buildGrid(NOTES.filter(n=>n.author.includes('Vaishnavi ')), 'myGrid', true);
buildGrid(NOTES.filter((_,i)=>i%3===0), 'savedGrid', false);