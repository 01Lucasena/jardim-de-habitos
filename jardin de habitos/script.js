const PALETTES = [
  { stem:"#2d6a4f", leaf:"#52b788", flower:"#f4a261", dark:"#1b4332" },
  { stem:"#7b2d8b", leaf:"#c77dff", flower:"#ff6b9d", dark:"#4a1942" },
  { stem:"#1565c0", leaf:"#42a5f5", flower:"#80deea", dark:"#0d3b7a" },
  { stem:"#bf5700", leaf:"#ff8a50", flower:"#ffd54f", dark:"#7f2c08" },
  { stem:"#33691e", leaf:"#9ccc65", flower:"#fff176", dark:"#1b5e20" },
  { stem:"#006064", leaf:"#4dd0e1", flower:"#b2ebf2", dark:"#003d40" },
];

let habits = [
  { id:1, name:"Meditação",  streak:14, done:false, pi:0 },
  { id:2, name:"Leitura",    streak:5,  done:false, pi:1 },
  { id:3, name:"Exercício",  streak:2,  done:false, pi:2 },
  { id:4, name:"Código",     streak:0,  done:false, pi:3 },
];
let nextId = 10;
let animatingId = null;

function getLevel(s){ return s===0?0:s<3?1:s<7?2:s<14?3:4; }
function getLabel(s){ return ["Semente","Brotando","Crescendo","Florescendo","Exuberante"][getLevel(s)]; }

function makePlantSVG(streak, p, done){
  const lv = getLevel(streak);
  const glow = done ? `drop-shadow(0 0 7px ${p.leaf}99)` : "none";
  let inner = "";

  inner += `<ellipse cx="50" cy="100" rx="30" ry="10" fill="#3e2c1a"/>`
         + `<ellipse cx="50" cy="96" rx="24" ry="7" fill="#5d4037"/>`;

  if(lv===0){
    inner += `<ellipse cx="50" cy="89" rx="7" ry="5" fill="${p.dark}"/>`
           + `<ellipse cx="50" cy="87" rx="3.5" ry="2.5" fill="${p.stem}" opacity="0.6"/>`;
  }
  if(lv===1){
    inner += `<line x1="50" y1="91" x2="50" y2="70" stroke="${p.stem}" stroke-width="3" stroke-linecap="round"/>`
           + `<path d="M50 78 Q39 70 35 61 Q45 67 50 78" fill="${p.leaf}"/>`
           + `<path d="M50 74 Q61 66 65 57 Q55 63 50 74" fill="${p.leaf}"/>`
           + `<ellipse cx="50" cy="69" rx="4" ry="3" fill="${p.leaf}"/>`;
  }
  if(lv===2){
    inner += `<path d="M50 91 C49 77 51 63 50 50" stroke="${p.stem}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
           + `<path d="M50 82 C40 75 33 64 35 56 C42 63 49 74 50 82" fill="${p.leaf}"/>`
           + `<path d="M50 77 C60 70 67 59 65 51 C58 58 51 69 50 77" fill="${p.leaf}"/>`
           + `<path d="M50 65 C40 58 36 49 38 41 C44 48 49 57 50 65" fill="${p.leaf}" opacity="0.88"/>`
           + `<path d="M50 61 C60 54 64 45 62 38 C56 45 51 55 50 61" fill="${p.leaf}" opacity="0.88"/>`
           + `<circle cx="50" cy="49" r="5" fill="${p.flower}"/>`
           + `<circle cx="50" cy="49" r="2.5" fill="white" opacity="0.65"/>`;
  }
  if(lv===3){
    inner += `<path d="M50 91 C48 71 52 51 50 33" stroke="${p.stem}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
           + `<path d="M50 70 C41 62 33 57 26 54" stroke="${p.stem}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
           + `<path d="M50 57 C59 50 66 45 73 42" stroke="${p.stem}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`
           + `<path d="M50 82 C37 75 31 62 33 53 C42 60 49 73 50 82" fill="${p.leaf}"/>`
           + `<path d="M50 78 C63 71 69 58 67 49 C58 56 51 69 50 78" fill="${p.leaf}"/>`
           + `<path d="M50 70 C41 62 33 57 26 54" stroke="${p.leaf}" stroke-width="11" fill="none" stroke-linecap="round" opacity="0.72"/>`
           + `<path d="M50 57 C59 50 66 45 73 42" stroke="${p.leaf}" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.72"/>`
           + `<circle cx="26" cy="54" r="6.5" fill="${p.flower}"/><circle cx="26" cy="54" r="3" fill="white" opacity="0.75"/>`
           + `<circle cx="73" cy="42" r="6.5" fill="${p.flower}"/><circle cx="73" cy="42" r="3" fill="white" opacity="0.75"/>`
           + `<circle cx="50" cy="33" r="7.5" fill="${p.flower}"/><circle cx="50" cy="33" r="3.5" fill="white" opacity="0.8"/>`;
  }
  if(lv===4){
    inner += `<path d="M50 91 C48 77 49 63 50 50" stroke="${p.dark}" stroke-width="6" fill="none" stroke-linecap="round"/>`
           + `<path d="M50 67 C40 59 30 54 21 51" stroke="${p.dark}" stroke-width="4" fill="none" stroke-linecap="round"/>`
           + `<path d="M50 58 C60 50 70 45 79 42" stroke="${p.dark}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
           + `<path d="M50 50 C44 40 40 30 38 18" stroke="${p.stem}" stroke-width="3" fill="none" stroke-linecap="round"/>`
           + `<path d="M50 50 C56 40 60 30 63 18" stroke="${p.stem}" stroke-width="3" fill="none" stroke-linecap="round"/>`
           + `<circle cx="50" cy="40" r="23" fill="${p.leaf}" opacity="0.58"/>`
           + `<circle cx="33" cy="44" r="18" fill="${p.leaf}" opacity="0.82"/>`
           + `<circle cx="67" cy="42" r="17" fill="${p.leaf}" opacity="0.82"/>`
           + `<circle cx="50" cy="28" r="19" fill="${p.leaf}" opacity="0.88"/>`
           + `<circle cx="40" cy="20" r="14" fill="${p.leaf}"/>`
           + `<circle cx="62" cy="20" r="13" fill="${p.leaf}"/>`
           + `<circle cx="50" cy="12" r="12" fill="${p.leaf}"/>`
           + `<circle cx="24" cy="47" r="5.5" fill="${p.flower}"/><circle cx="24" cy="47" r="2.5" fill="white" opacity="0.82"/>`
           + `<circle cx="76" cy="40" r="5.5" fill="${p.flower}"/><circle cx="76" cy="40" r="2.5" fill="white" opacity="0.82"/>`
           + `<circle cx="39" cy="13" r="5" fill="${p.flower}" opacity="0.92"/>`
           + `<circle cx="63" cy="13" r="5" fill="${p.flower}" opacity="0.92"/>`
           + `<circle cx="50" cy="6" r="5.5" fill="${p.flower}"/><circle cx="50" cy="6" r="2.5" fill="white" opacity="0.85"/>`;
  }

  return `<svg viewBox="0 0 100 110" xmlns="http://www.w3.org/2000/svg" style="filter:${glow};transition:filter 0.6s ease">${inner}</svg>`;
}

function updateCounter(){
  const total = habits.length;
  const done  = habits.filter(h=>h.done).length;
  const el = document.getElementById("counterNum");
  el.innerHTML = `${done}<span>/${total}</span>`;
  el.classList.toggle("all-done", done===total && total>0);
  document.getElementById("progressFill").style.width = total ? (done/total*100)+"%":"0%";
}

function renderCard(h){
  const p   = PALETTES[h.pi % PALETTES.length];
  const lv  = getLevel(h.streak);
  const leafAlpha = p.leaf + "33";
  const leafB     = p.leaf + "55";

  const card = document.createElement("div");
  card.className = "habit-card" + (h.done?" completed":"");
  card.id = "card-" + h.id;
  card.style.setProperty("--glow", p.leaf+"22");
  card.style.setProperty("--leaf-a", leafAlpha);
  card.style.setProperty("--leaf-b", leafB);
  card.style.setProperty("--leaf-c", p.leaf);
  if(h.done) card.style.borderColor = p.leaf+"44";

  const nxtGoal = lv===0?1:lv===1?3:lv===2?7:lv===3?14:null;
  const tip = nxtGoal
    ? `Próximo nível em ${nxtGoal - h.streak} dia${nxtGoal-h.streak!==1?"s":""}`
    : "Nível máximo! 🏆";

  card.innerHTML = `
    <div class="tooltip">${tip}</div>
    <button class="del-btn" title="Remover" onclick="removeHabit(${h.id})">×</button>
    <div class="plant-wrap">${makePlantSVG(h.streak, p, h.done)}</div>
    <div class="habit-name">${h.name}</div>
    <div class="growth-label" style="color:${p.leaf}">${getLabel(h.streak)}</div>
    <div class="streak">🔥 ${h.streak} ${h.streak===1?"dia":"dias"}</div>
    <button class="check-btn${h.done?" done":""}" onclick="toggleHabit(${h.id})">
      ${h.done ? "✓ Concluído" : "Marcar hoje"}
    </button>
  `;
  return card;
}

function renderAddCard(){
  const card = document.createElement("div");
  card.className = "add-card";
  card.id = "add-card";
  card.innerHTML = `<div class="add-icon">🌱</div><div class="add-label">Novo Hábito</div>`;
  card.onclick = () => openInput();
  return card;
}

function openInput(){
  const card = document.getElementById("add-card");
  if(!card) return;
  card.className = "add-card open";
  card.onclick = null;
  card.innerHTML = `
    <div class="input-group">
      <div class="input-title">PLANTAR NOVO HÁBITO</div>
      <input id="newHabitInput" placeholder="Nome do hábito..." maxlength="22" autofocus />
      <button class="plant-btn" onclick="addHabit()">Plantar 🌿</button>
      <button class="cancel-btn" onclick="closeInput()">Cancelar</button>
    </div>
  `;
  setTimeout(()=>{ const inp=document.getElementById("newHabitInput"); if(inp)inp.focus(); },50);
  document.getElementById("newHabitInput").addEventListener("keydown",e=>{ if(e.key==="Enter") addHabit(); });
}

function closeInput(){
  const g = document.getElementById("garden");
  const old = document.getElementById("add-card");
  if(old) old.remove();
  g.appendChild(renderAddCard());
}

function addHabit(){
  const inp = document.getElementById("newHabitInput");
  const name = inp ? inp.value.trim() : "";
  if(!name) return;
  habits.push({ id:nextId++, name, streak:0, done:false, pi: habits.length % PALETTES.length });
  renderGarden();
  updateCounter();
}

function removeHabit(id){
  habits = habits.filter(h=>h.id!==id);
  renderGarden();
  updateCounter();
}

function toggleHabit(id){
  habits = habits.map(h => {
    if(h.id!==id) return h;
    const ndone = !h.done;
    return { ...h, done:ndone, streak: ndone ? h.streak+1 : Math.max(0,h.streak-1) };
  });
  renderGarden();
  updateCounter();
  const card = document.getElementById("card-"+id);
  if(card){ card.classList.add("blooming"); setTimeout(()=>card.classList.remove("blooming"),750); }
}

function renderGarden(){
  const g = document.getElementById("garden");
  g.innerHTML = "";
  habits.forEach(h => g.appendChild(renderCard(h)));
  g.appendChild(renderAddCard());
}

renderGarden();
updateCounter();
