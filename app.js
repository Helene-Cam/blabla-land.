/* Blabla Land — logique de l'appli. Tout est stocké dans le navigateur (localStorage). */
(() => {
const KEY = "blabla-land-v1";
const $app = document.getElementById("app");
const $stats = document.getElementById("stats");
const RANKS = [[0,"Beginner"],[100,"Explorer"],[300,"Fluent"],[700,"Native-ish"]];
const BADGES = {
  first:["🎉","Première session"], streak3:["🔥","3 jours d'affilée"], perfect:["💯","Sans faute"],
  words50:["📚","50 mots vus"], voice:["🎤","Belle prononciation"], allcats:["🌍","Touche-à-tout"]
};
const THEMES = {menthe:["Menthe",30], soleil:["Soleil",30]};

// ---------- État ----------
const fresh = () => ({xp:0,coins:5,streak:0,lastDay:null,est:null,badges:[],box:{},sessions:0,voiceOk:0,cats:[],theme:"",themes:[],punchDay:null});
let S = fresh();
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* stockage indisponible : on joue sans sauvegarde */ }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
// Petit message à l'écran (remplace alert, qui est bloqué dans certains cadres)
function note(msg){
  const t = h("div",{class:"toast",role:"status"},msg);
  document.body.append(t); setTimeout(()=>t.remove(),2800);
}
const today = () => new Date().toISOString().slice(0,10);
const rank = () => RANKS.filter(r => S.xp >= r[0]).pop()[1];

// ---------- Utilitaires ----------
const rnd = n => Math.floor(Math.random()*n);
const shuffle = a => a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
function h(tag, attrs={}, ...kids){
  const e = document.createElement(tag);
  for (const [k,v] of Object.entries(attrs)){
    if (k==="class") e.className=v; else if (k.startsWith("on")) e.addEventListener(k.slice(2),v); else e.setAttribute(k,v);
  }
  kids.flat().forEach(c => e.append(c?.nodeType ? c : document.createTextNode(c ?? "")));
  return e;
}
const show = (...nodes) => { $app.replaceChildren(...nodes); window.scrollTo(0,0); };
const card = (...k) => h("div",{class:"card"},...k);
const btn = (label,fn,alt) => h("button",{class:"btn"+(alt?" alt":""),type:"button",onclick:fn},label);
function renderStats(){
  $stats.replaceChildren(h("span",{},`⭐ ${S.xp} · ${rank()}`),h("span",{},`🪙 ${S.coins}`),h("span",{},`🔥 ${S.streak}`));
  document.body.className = S.theme ? "theme-"+S.theme : "";
}
function addBadge(id){ if(!S.badges.includes(id)){ S.badges.push(id); return BADGES[id]; } }

// ---------- Voix (API du navigateur) ----------
// Choisit la meilleure voix anglaise disponible sur l'appareil (les voix "Natural" ou "Online" sont neuronales)
let VOICE = null;
function pickVoice(){
  const vs = (window.speechSynthesis ? speechSynthesis.getVoices() : []).filter(v => /^en[-_]/i.test(v.lang));
  const score = v => (/natural|neural/i.test(v.name)?6:0) + (/online/i.test(v.name)?3:0) + (/google|samantha|aria|jenny|ava|zira/i.test(v.name)?2:0) + (/en[-_]US/i.test(v.lang)?1:0) - (v.localService && !/natural|samantha|ava/i.test(v.name)?1:0);
  VOICE = vs.sort((a,b) => score(b)-score(a))[0] || null;
}
if ("speechSynthesis" in window){ speechSynthesis.onvoiceschanged = pickVoice; pickVoice(); }
function speak(text){
  if(!("speechSynthesis" in window)) return;
  const u = new SpeechSynthesisUtterance(text); u.lang="en-US"; u.rate=.9;
  if(VOICE) u.voice = VOICE;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen(onResult, onFail){
  if(!SR){ onFail("unsupported"); return; }
  const r = new SR(); r.lang="en-US"; r.maxAlternatives=3;
  r.onresult = e => onResult([...e.results[0]].map(a=>a.transcript.toLowerCase()));
  r.onerror = () => onFail("error"); r.onnomatch = () => onFail("nomatch");
  r.start();
}
const norm = s => s.toLowerCase().replace(/^to /,"").replace(/[^a-z' ]/g,"").trim();

// ---------- Choix des mots ----------
function pickWords(n){
  const lvl = S.est || 2;
  let pool = WORDS.filter(w => Math.abs(w.lvl-lvl) <= 1);
  if (pool.length < n) pool = WORDS;
  pool = pool.sort((a,b) => (S.box[a.en]||0) - (S.box[b.en]||0) || Math.random()-.5);
  return shuffle(pool.slice(0, n*2)).slice(0,n);
}
const wrongFr = (w,k=3) => shuffle(WORDS.filter(x=>x.en!==w.en)).slice(0,k).map(x=>x.fr);
function learned(w, ok){ S.box[w.en] = Math.max(0, Math.min(5, (S.box[w.en]||0) + (ok?1:-1))); }

// ---------- Accueil ----------
function home(){
  renderStats();
  const d = today(), p = PUNCHLINES[Math.floor(Date.now()/864e5) % PUNCHLINES.length];
  const next = RANKS.find(r => r[0] > S.xp);
  const pct = next ? Math.round(100*(S.xp-RANKS[RANKS.indexOf(next)-1][0])/(next[0]-RANKS[RANKS.indexOf(next)-1][0])) : 100;
  show(
    card(h("h1",{},"Hello ! Prêt·e à blablater ?"),
      h("p",{class:"muted"}, S.est ? `Ton niveau estimé : ${LEVELS[S.est-1]}. Une session = 5 minutes.` : "On commence par un petit test pour trouver ton niveau (3 minutes)."),
      h("div",{class:"bar"},h("i",{style:`width:${pct}%`})),
      h("p",{class:"muted"}, next ? `Prochain rang : ${next[1]} à ${next[0]} ⭐` : "Rang maximum atteint !"),
      S.est ? btn("▶️ Jouer une session", session) : btn("🧪 Faire le test de niveau", placement),
      S.est ? btn("🔁 Refaire le test", placement, true) : "",
      btn("🛍️ Boutique", shop, true), btn("🏅 Badges", badges, true)),
    h("div",{class:"card punch"},h("h2",{},"🎩 Punchline du jour"),
      h("p",{class:"big"},`« ${p.en} »`), h("p",{},p.fr), h("p",{class:"muted"},p.note),
      btn("🔊 Écouter",()=>speak(p.en),true),
      btn("🎤 Je la dis !",()=>sayPunch(p)),
      S.punchDay===d ? h("p",{class:"muted"},"✅ Récompense du jour déjà récupérée.") : "")
  );
}
function claimPunch(){
  if(S.punchDay!==today()){ S.punchDay=today(); S.coins+=3; save(); note("+3 🪙 !"); }
  home();
}
function sayPunch(p){
  listen(res => {
    const ok = res.some(t => norm(t).split(" ").filter(x=>norm(p.en).includes(x)).length >= norm(p.en).split(" ").length*.6);
    note(ok ? "Bien dit ! 👏" : "Presque ! Réécoute et réessaie.");
    if(ok) claimPunch();
  }, () => {
    note("Micro indisponible ici : dis-la à voix haute, puis clique sur « Je l'ai dite ».");
    $app.lastElementChild.append(btn("✅ Je l'ai dite", claimPunch, true));
  });
}

// ---------- Test de niveau ----------
function placement(){
  let lvl = 2, i = 0, hist = []; const N = 12;
  const next = () => {
    if (i >= N){
      const last = hist.slice(-6); S.est = Math.max(1, Math.min(5, Math.round(last.reduce((a,b)=>a+b,0)/last.length)));
      S.xp += 20; save(); renderStats();
      return show(card(h("h1",{},`Ton niveau estimé : ${LEVELS[S.est-1]} 🎯`),
        h("p",{class:"muted"},"C'est une estimation, pas un diplôme. Elle se réajuste quand tu joues, et tu peux refaire le test quand tu veux."),
        btn("Commencer à jouer",home)));
    }
    const cands = WORDS.filter(w => w.lvl === lvl); const w = cands[rnd(cands.length)];
    const opts = shuffle([w.fr, ...wrongFr(w)]);
    i++; hist.push(lvl);
    show(card(h("p",{class:"muted"},`Question ${i}/${N}`),h("p",{class:"big"},w.en),btn("🔊",()=>speak(w.en),true),
      opts.map(o => h("button",{class:"opt",type:"button",onclick:()=>{ const ok=o===w.fr; lvl=Math.max(1,Math.min(5,lvl+(ok?1:-1))); next(); }},o)),
      h("button",{class:"opt",type:"button",onclick:()=>{ lvl=Math.max(1,lvl-1); next(); }},"🤷 Je ne sais pas")));
  };
  next();
}

// ---------- Session de jeux ----------
function session(){
  const ROUNDS = 8, words = pickWords(ROUNDS);
  const games = shuffle(["quiz","pairs","scramble","say","quiz","say","scramble","pairs"]);
  let r = 0, good = 0, xp = 0;
  const done = ok => { if(ok){good++; xp+=10; S.coins+=2;} setTimeout(go, 700); };
  function go(){
    if (r >= ROUNDS) return finish();
    const w = words[r], g = games[r] === "scramble" && w.en.includes(" ") ? "quiz" : games[r];
    S.cats = [...new Set([...S.cats, w.cat])];
    const head = h("p",{class:"muted"},`Manche ${r+1}/${ROUNDS} · ${CATS[w.cat]}`); r++;
    ({quiz,pairs,scramble,say})[g](w, head, done);
  }
  function finish(){
    S.sessions++; S.xp += xp;
    if (good === ROUNDS) S.coins += 10;
    if (S.lastDay !== today()){
      const y = new Date(Date.now()-864e5).toISOString().slice(0,10);
      S.streak = S.lastDay === y ? S.streak+1 : 1; S.lastDay = today();
    }
    const won = [];
    const add = id => { const b = addBadge(id); if(b) won.push(b); };
    add("first"); if(S.streak>=3) add("streak3"); if(good===ROUNDS) add("perfect");
    if(Object.keys(S.box).length>=50) add("words50"); if(S.voiceOk>=5) add("voice"); if(S.cats.length>=Object.keys(CATS).length) add("allcats");
    // Le niveau estimé bouge doucement selon les résultats
    if (good >= 7 && S.est < 5 && Math.random() < .4) S.est++; else if (good <= 3 && S.est > 1) S.est--;
    save(); renderStats();
    show(card(h("h1",{},good===ROUNDS?"Sans faute ! 🤩":"Session terminée 👏"),
      h("p",{},`${good}/${ROUNDS} bonnes manches · +${xp} ⭐ · 🪙 en plus`),
      won.length ? h("p",{},"Nouveau badge : "+won.map(b=>b.join(" ")).join(", ")) : "",
      btn("Rejouer",session), btn("Accueil",home,true)));
  }
  go();
}
function quiz(w, head, done){
  let opts = shuffle([w.fr, ...wrongFr(w)]), hinted = false, locked = false;
  const list = h("div");
  const draw = () => list.replaceChildren(...opts.map(o => h("button",{class:"opt",type:"button",onclick:ev=>{
    if(locked) return; locked = true; const ok = o===w.fr;
    ev.target.classList.add(ok?"good":"bad"); learned(w,ok); save(); speak(w.en);
    if(!ok) [...list.children].find(b=>b.textContent===w.fr).classList.add("good"); done(ok);
  }},o)));
  draw();
  show(card(head,h("p",{class:"big"},w.en),btn("🔊",()=>speak(w.en),true),h("p",{class:"muted"},`« ${w.ex} »`),list,
    btn("💡 Indice (5 🪙)",ev=>{ if(hinted||S.coins<5) return; hinted=true; S.coins-=5; save(); renderStats();
      opts = [w.fr, shuffle(opts.filter(o=>o!==w.fr))[0]];
      opts = shuffle(opts); draw(); ev.target.disabled=true; },true)));
}
function pairs(w, head, done){
  const set = shuffle([w, ...pickWords(6).filter(x=>x.en!==w.en)]).slice(0,4);
  let selEn = null, found = 0, errors = 0, locked = false;
  const L = h("div"), R = h("div");
  const rights = shuffle(set);
  set.forEach(x => L.append(h("button",{class:"opt",type:"button","data-en":x.en,onclick:e=>{ selEn=x.en; [...L.children].forEach(b=>b.classList.remove("sel")); e.target.classList.add("sel"); speak(x.en); }},x.en)));
  rights.forEach(x => R.append(h("button",{class:"opt",type:"button","data-en":x.en,onclick:e=>{
    if(!selEn||locked||e.target.disabled) return;
    if(selEn===x.en){ e.target.classList.add("good"); e.target.disabled=true; const l=L.querySelector(`[data-en="${CSS.escape(x.en)}"]`); l.classList.add("good"); l.disabled=true; found++; selEn=null; learned(x,true);
      if(found===set.length){ locked=true; save(); done(errors<=1); } }
    else { errors++; e.target.classList.add("bad"); setTimeout(()=>e.target.classList.remove("bad"),500); learned(set.find(s=>s.en===selEn),false); }
  }},x.fr)));
  show(card(head,h("p",{class:"big"},"Relie les paires 🧩"),h("div",{class:"grid2"},L,R)));
}
function scramble(w, head, done){
  const letters = shuffle([...w.en]); let answer = ""; let locked = false;
  const out = h("p",{class:"big"},"…"), pad = h("div",{class:"letters"});
  const redraw = () => { out.textContent = answer || "…"; };
  letters.forEach(c => pad.append(h("button",{class:"btn alt",type:"button",onclick:e=>{
    if(locked) return; answer += c; e.target.disabled=true; redraw();
    if(answer.length===w.en.length){ locked=true; const ok = answer===w.en; out.textContent = ok ? "✅ "+w.en : "❌ "+w.en; learned(w,ok); save(); speak(w.en); done(ok); }
  }},c)));
  show(card(head,h("p",{},"Remets les lettres dans l'ordre pour : "),h("p",{class:"big"},w.fr),out,pad));
}
function say(w, head, done){
  let finished = false;
  const msg = h("p",{class:"muted"},"Appuie sur le micro et dis le mot à voix haute.");
  const end = ok => { if(finished) return; finished = true; learned(w,ok); if(ok) S.voiceOk++; save(); done(ok); };
  show(card(head,h("p",{class:"big"},"🎤 Say it !"),h("p",{class:"big"},w.en),h("p",{class:"muted"},`${w.fr} — « ${w.ex} »`),
    btn("🔊 Écouter",()=>speak(w.en),true),
    btn("🎤 Je parle",()=>listen(res=>{ const ok = res.some(t=>norm(t).includes(norm(w.en))); msg.textContent = ok ? "Bien dit ! 👏" : "On a entendu : « "+res[0]+" ». Presque !"; end(ok); },
      why=>{ msg.textContent = why==="unsupported" ? "Ton navigateur n'écoute pas (essaie Chrome, Edge ou Safari). Auto-évalue-toi :" : "Je n'ai pas bien entendu. Auto-évalue-toi :";
        msg.append(" ",btn("✅ Je l'ai dit",()=>end(true),true)," ",btn("➡️ Passer",()=>end(false),true)); })),
    msg));
}

// ---------- Boutique et badges ----------
function shop(){
  show(card(h("h1",{},"🛍️ Boutique"),h("p",{class:"muted"},`Tu as ${S.coins} 🪙. L'indice s'achète directement en jeu (5 🪙).`),
    Object.entries(THEMES).map(([id,[name,price]]) => {
      const own = S.themes.includes(id);
      return h("div",{},btn(own ? (S.theme===id?"✅ ":"🎨 ")+"Thème "+name : `Thème ${name} — ${price} 🪙`, () => {
        if(own){ S.theme = S.theme===id ? "" : id; } else if(S.coins>=price){ S.coins-=price; S.themes.push(id); S.theme=id; } else { return note("Pas assez de pièces !"); }
        save(); renderStats(); shop(); }, true));
    }),
    btn("Retour",home)));
}
function badges(){
  show(card(h("h1",{},"🏅 Badges"),Object.entries(BADGES).map(([id,[e,n]])=>h("span",{class:"badge"+(S.badges.includes(id)?" on":"")},`${e} ${n}`)),h("p",{}), btn("Retour",home)));
}

document.getElementById("logo").addEventListener("click",home);
home();
})();
