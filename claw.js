/* CLAW MACHINE — Máquina de Habilidades (Eduarda Teixeira) */
(() => {
  const machine = document.querySelector('#claw-machine');
  if (!machine) return;

  const glass = document.querySelector('#claw-glass');
  const prizesWrap = document.querySelector('#claw-prizes');
  const carriage = document.querySelector('#claw-carriage');
  const head = document.querySelector('#claw-head');
  const carried = document.querySelector('#claw-carried');
  const dropBtn = document.querySelector('#claw-drop');
  const leftBtn = document.querySelector('#claw-left');
  const rightBtn = document.querySelector('#claw-right');
  const resetBtn = document.querySelector('#claw-reset');
  const tray = document.querySelector('#claw-tray');
  const attemptsEl = document.querySelector('#claw-attempts');
  const collectedEl = document.querySelector('#claw-collected');
  const detail = document.querySelector('#claw-detail');
  const lightsWrap = document.querySelector('#claw-lights');
  if (!glass || !prizesWrap || !carriage || !head || !dropBtn) return;

  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const SPEED = reduced ? 9999 : 1; // multiplicador (reduzido = quase instantâneo)

  const MODULES = {
    build:  { label: 'Construir', en: 'Build',  color: '#3978D5' },
    connect:{ label: 'Conectar',  en: 'Connect', color: '#153B75' },
    design: { label: 'Desenhar',  en: 'Design', color: '#A9CCFF' },
    deliver:{ label: 'Entregar',  en: 'Deliver', color: '#18253A' }
  };

  const SKILLS = [
    // 01 Construir
    { id:'html5', name:'HTML5', icon:'<i class="devicon-html5-plain colored"></i>', module:'build', level:'Base sólida', desc:'Estrutura semântica das páginas — a fundação de tudo que aparece na tela.' },
    { id:'css3', name:'CSS3', icon:'<i class="devicon-css3-plain colored"></i>', module:'build', level:'Base sólida', desc:'Layouts, tipografia e responsividade: é o CSS que dá vida visual ao HTML.' },
    { id:'js', name:'JavaScript', icon:'<i class="devicon-javascript-plain colored"></i>', module:'build', level:'Base sólida', desc:'Interações, filtros, modais e lógica no navegador — como a Mimi e esta máquina funcionam.' },
    { id:'php', name:'PHP', icon:'<i class="devicon-php-plain colored"></i>', module:'build', level:'Em prática', desc:'Back-end e páginas dinâmicas nos meus estudos e projetos acadêmicos.' },
    { id:'react', name:'React', icon:'<i class="devicon-react-original colored"></i>', module:'build', level:'Em prática', desc:'Interfaces em componentes, rotas e estado — base do siimpla e dos meus estudos.' },
    { id:'rn', name:'React Native', icon:'<i class="devicon-react-original colored"></i>', module:'build', level:'Aprendendo', desc:'A ponte para apps mobile com a mesma lógica do React que uso na web.' },
    // 02 Conectar
    { id:'firebase', name:'Firebase', icon:'<i class="devicon-firebase-plain colored"></i>', module:'connect', level:'Intermediário', desc:'Autenticação, banco em tempo real e hospedagem nos meus projetos, como o TCCChat.' },
    { id:'firestore', name:'Firestore', icon:'<i class="devicon-firebase-plain colored"></i>', module:'connect', level:'Intermediário', desc:'Banco de documentos para guardar dados e sincronizar a experiência entre dispositivos.' },
    { id:'sql', name:'SQL', icon:'<i class="devicon-mysql-plain colored"></i>', module:'connect', level:'Intermediário', desc:'Modelagem e consultas em banco relacional para estruturar dados com segurança.' },
    { id:'auth', name:'Autenticação', icon:'<span aria-hidden="true">🔐</span>', module:'connect', level:'Intermediário', desc:'Login, perfis e permissões — cada pessoa vê só o que faz sentido para ela.' },
    { id:'crud', name:'CRUD', icon:'<span aria-hidden="true">🗂️</span>', module:'connect', level:'Intermediário', desc:'Criar, ler, atualizar e excluir: a base de qualquer aplicação que guarda informações.' },
    { id:'db', name:'Banco de dados', icon:'<span aria-hidden="true">🛢️</span>', module:'connect', level:'Intermediário', desc:'Persistência de verdade por trás da interface — nada de tela vazia a cada visita.' },
    // 03 Desenhar
    { id:'figma', name:'Figma', icon:'<i class="devicon-figma-plain colored"></i>', module:'design', level:'Fluente', desc:'Layouts e protótipos antes do código — Nutrify e TCCChat nasceram aqui.' },
    { id:'canva', name:'Canva', icon:'<i class="devicon-canva-original colored"></i>', module:'design', level:'Fluente', desc:'Identidades, posts e apresentações com direção visual rápida e consistente.' },
    { id:'uiux', name:'UI/UX', icon:'<span aria-hidden="true">✦</span>', module:'design', level:'Em prática', desc:'Hierarquia, fluxos e estados de interface pensando em quem vai usar.' },
    { id:'indesign', name:'InDesign', icon:'<i class="devicon-indesign-plain colored"></i>', module:'design', level:'Conhecimentos', desc:'Diagramação e composição editorial para materiais impressos e digitais.' },
    { id:'photoshop', name:'Photoshop', icon:'<i class="devicon-photoshop-plain colored"></i>', module:'design', level:'Básico', desc:'Tratamento de imagem e ajustes finos nos assets dos projetos.' },
    { id:'adobe', name:'Adobe', icon:'<span aria-hidden="true">◆</span>', module:'design', level:'Conhecimentos', desc:'Família Adobe como apoio de composição, cor e acabamento visual.' },
    // 04 Entregar
    { id:'git', name:'Git', icon:'<i class="devicon-git-plain colored"></i>', module:'deliver', level:'Em prática', desc:'Versionamento e histórico: cada mudança registrada, nada se perde.' },
    { id:'github', name:'GitHub', icon:'<i class="devicon-github-original colored"></i>', module:'deliver', level:'Em prática', desc:'Onde moram meus repositórios — inclusive este portfólio que você está vendo.' },
    { id:'vercel', name:'Vercel', icon:'<i class="devicon-vercel-original colored"></i>', module:'deliver', level:'Em prática', desc:'Deploy rápido dos projetos para o ar, com link para compartilhar.' },
    { id:'capcut', name:'CapCut', icon:'<span aria-hidden="true">◈</span>', module:'deliver', level:'Em prática', desc:'Edição de vídeo para apresentar ideias e conteúdos com mais vida.' },
    { id:'responsive', name:'Responsividade', icon:'<span aria-hidden="true">▦</span>', module:'deliver', level:'Base sólida', desc:'A mesma experiência bonita no celular, tablet e desktop — sem quebrar nada.' },
    { id:'deploy', name:'Deploy', icon:'<span aria-hidden="true">🚀</span>', module:'deliver', level:'Em prática', desc:'Do código local ao endereço público, testado e pronto para ser usado.' }
  ];

  const EN = {
    howto: 'HOW TO PLAY',
    grabTitle: 'Grab a prize skill',
    grabDesc: 'Use ◀ ▶, drag the claw over the plushie you want to meet and hit GRAB. On mobile, just tap the plushie!',
    win: 'You grabbed',
    miss: 'The claw slipped!',
    missDesc: 'It happens to everyone. Move the claw over a plushie and try GRAB again.',
    empty: 'The machine is empty!',
    emptyDesc: 'You collected every skill. Hit “new round” to play again — or scroll down to see the details.',
    grabbedBefore: 'Already in your collection',
    newRound: 'New round — the machine is full again. Good luck!',
    grabAgain: 'GRAB', grabbing: 'GRABBING…', returning: 'BRINGING IT HOME…',
    emptyTray: 'still empty — grab your first one!',
    attempts: 'GRABS', collected: 'COLLECTED'
  };
  const PT = {
    howto: 'COMO BRINCAR',
    grabTitle: 'Pegue uma habilidade premiada',
    grabDesc: 'Use ◀ ▶, arraste a garra sobre a pelúcia que você quer conhecer e aperte PEGAR. No celular, toque direto na pelúcia!',
    win: 'Você pegou',
    miss: 'A garra escorregou!',
    missDesc: 'Acontece. Mova a garra sobre uma pelúcia e tente PEGAR de novo.',
    empty: 'A máquina esvaziou!',
    emptyDesc: 'Você coletou todas as habilidades. Aperte “nova rodada” para brincar de novo — ou role para ver os detalhes.',
    grabbedBefore: 'Já está na sua coleção',
    newRound: 'Nova rodada — a máquina está cheia de novo. Boa sorte!',
    grabAgain: 'PEGAR', grabbing: 'PEGANDO…', returning: 'LEVANDO PRA CASA…',
    emptyTray: 'ainda vazia — pegue a primeira!',
    attempts: 'PEGADAS', collected: 'COLETADAS'
  };
  const isEn = () => document.documentElement.lang === 'en';
  const L = () => (isEn() ? EN : PT);

  // Luzes do letreiro
  if (lightsWrap && !lightsWrap.children.length) {
    for (let i = 0; i < 22; i++) lightsWrap.appendChild(document.createElement('i'));
  }

  // Monta as pelúcias (embaralha levemente por módulo para não ficar tudo em fileira)
  const order = [...SKILLS];
  const rand = (a) => a[Math.floor(Math.random() * a.length)];
  prizesWrap.innerHTML = '';
  const prizeEls = new Map();
  SKILLS.forEach((s) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'claw-prize';
    b.dataset.id = s.id;
    b.style.setProperty('--m', MODULES[s.module].color);
    b.setAttribute('aria-label', `${s.name} — ${MODULES[s.module].label}`);
    b.innerHTML = `<span class="plush">${s.icon}<span class="plush-name">${s.name}</span></span><span class="plush-burst" aria-hidden="true">✦</span>`;
    prizesWrap.appendChild(b);
    prizeEls.set(s.id, b);
  });

  // Layout responsivo das pelúcias
  function layoutPrizes() {
    const w = prizesWrap.clientWidth || glass.clientWidth;
    const cols = w < 430 ? 4 : w < 760 ? 6 : 8;
    const rows = Math.ceil(SKILLS.length / cols);
    prizesWrap.style.gridTemplateColumns = `repeat(${cols}, minmax(0,1fr))`;
    prizesWrap.style.gap = `${w < 760 ? 10 : 14}px ${w < 430 ? 4 : 8}px`;
    return { cols, rows };
  }

  // Estado
  let posX = 0;            // px, centro da garra dentro do vidro
  let target = null;       // skill sob a garra
  let collected = new Set(JSON.parse(localStorage.getItem('claw-collected') || '[]'));
  let attempts = Number(localStorage.getItem('claw-attempts') || 0);
  let busy = false;
  let travelToken = 0;
  let vel = 0;

  function save() {
    try {
      localStorage.setItem('claw-collected', JSON.stringify([...collected]));
      localStorage.setItem('claw-attempts', String(attempts));
    } catch (e) { /* modo privado */ }
  }

  function clawCenterX() { return posX; }
  function glassW() { return glass.clientWidth; }

  function prizeCenter(el) {
    const pr = (el.querySelector('.plush') || el).getBoundingClientRect();
    const gr = glass.getBoundingClientRect();
    return { x: (pr.left - gr.left) + pr.width / 2, y: (pr.top - gr.top) + pr.height / 2 };
  }

  function nearestPrize() {
    const cx = clawCenterX();
    const threshold = Math.max(44, glassW() * 0.09);
    // a garra desce até ~234px do vidro; entre pelúcias na mesma coluna, vale a mais próxima dessa linha
    const tipY = 234;
    let best = null, bestScore = Infinity;
    SKILLS.forEach((s) => {
      if (collected.has(s.id)) return;
      const el = prizeEls.get(s.id);
      if (!el) return;
      const c = prizeCenter(el);
      const dx = Math.abs(c.x - cx);
      if (dx > threshold) return;
      const score = Math.abs(c.y - tipY) + dx * 0.4;
      if (score < bestScore) { bestScore = score; best = { skill: s, el, dist: dx }; }
    });
    return best;
  }

  function refreshTarget() {
    const hit = nearestPrize();
    const id = hit ? hit.skill.id : null;
    if (target?.skill.id !== id) {
      target = hit;
      prizeEls.forEach((el, pid) => el.classList.toggle('is-target', pid === id));
    }
    return target;
  }

  function paint() {
    carriage.style.transform = `translateX(${posX}px)`;
    refreshTarget();
  }

  function centerClaw() {
    posX = glassW() / 2;
    paint();
  }

  function clampPos() {
    const m = 52;
    posX = Math.max(m, Math.min(glassW() - m, posX));
  }


  // Prova no portfólio: habilidade -> projeto relacionado (abre o estudo de caso)
  const PROOF = {
    html5:'universyn', css3:'universyn', js:'checknet', php:'cafeteria', react:'siimpla', rn:'siimpla',
    firebase:'tcchat', firestore:'tcchat', sql:'tcchat', auth:'tcchat', crud:'siimpla', db:'tcchat',
    figma:'nutrify', canva:'cafeteria', uiux:'nutrify', indesign:'cafeteria', photoshop:'nutrify', adobe:'tcchat-design',
    git:'siimpla', github:'universyn', vercel:'siimpla', capcut:'cafeteria', responsive:'universyn', deploy:'checknet'
  };
  const PROOF_LABEL = { pt:'Ver a prova no projeto', en:'See the proof in the project' };
  function proofRow(skill) {
    const key = PROOF[skill.id]; if (!key) return null;
    const card = document.querySelector(`.project-card[data-project="${key}"]`);
    const name = card?.querySelector('h3')?.textContent || key;
    const row = document.createElement('div'); row.className = 'claw-detail-proof';
    const lab = document.createElement('span'); lab.className = 'mono';
    lab.textContent = (window.setPortfolioLanguage?.() === 'en' ? 'RELATED PROJECT' : 'PROJETO RELACIONADO');
    const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'claw-proof-btn';
    btn.textContent = `${PROOF_LABEL[window.setPortfolioLanguage?.() === 'en' ? 'en' : 'pt']} — ${name} ↗`;
    btn.setAttribute('aria-label', `${lab.textContent}: ${name}`);
    btn.addEventListener('click', () => {
      if (card) {
        card.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
        setTimeout(() => card.querySelector('.project-expand')?.click(), reduced ? 60 : 650);
      }
    });
    row.append(lab, btn); return row;
  }

  function showDetail({ kicker, title, desc, skill }) {
    if (!detail) return;
    const icon = detail.querySelector('.claw-detail-icon');
    const k = detail.querySelector('.claw-detail-copy .mono');
    const h = detail.querySelector('.claw-detail-copy h4');
    const p = detail.querySelector('.claw-detail-copy p:last-child');
    let level = detail.querySelector('.claw-detail-level');
    if (skill) {
      const mod = MODULES[skill.module];
      detail.style.setProperty('--m', mod.color);
      icon.innerHTML = skill.icon;
      if (k) k.textContent = `${isEn() ? mod.en : mod.label} · ${skill.name}`;
      if (h) h.textContent = title;
      if (p) p.textContent = desc;
      if (!level) { level = document.createElement('span'); level.className = 'claw-detail-level'; p.after(level); }
      level.textContent = skill.level;
      level.hidden = false;
      detail.querySelector('.claw-detail-proof')?.remove();
      const pr = proofRow(skill); if (pr) level.after(pr);
    } else {
      detail.style.removeProperty('--m');
      icon.textContent = '✦';
      if (k) k.textContent = kicker;
      if (h) h.textContent = title;
      if (p) p.textContent = desc;
      if (level) level.hidden = true;
    }
    detail.classList.remove('is-new');
    void detail.offsetWidth;
    detail.classList.add('is-new');
  }

  function updateHUD() {
    if (attemptsEl) attemptsEl.textContent = attempts;
    if (collectedEl) collectedEl.textContent = `${collected.size}/${SKILLS.length}`;
    // bandeja
    if (tray) {
      tray.innerHTML = '';
      if (!collected.size) {
        const s = document.createElement('span');
        s.className = 'claw-tray-empty';
        s.textContent = L().emptyTray;
        tray.appendChild(s);
      } else {
        SKILLS.filter((s) => collected.has(s.id)).forEach((s) => {
          const c = document.createElement('button');
          c.type = 'button';
          c.className = 'claw-chip';
          c.style.setProperty('--m', MODULES[s.module].color);
          c.innerHTML = `<i>${s.icon.replace(/<i[^>]*><\/i>/g, (m) => m)}</i>${s.name}`;
          c.setAttribute('aria-label', `${s.name} — ${MODULES[s.module].label}`);
          c.addEventListener('click', () => showDetail({
            title: s.name, desc: s.desc, skill: s
          }));
          tray.appendChild(c);
        });
      }
    }
    // esconde pelúcias já coletadas
    prizeEls.forEach((el, id) => el.classList.toggle('is-taken', collected.has(id)));
  }

  function setBusyUI(label) {
    dropBtn.disabled = busy;
    const span = dropBtn.querySelector('span');
    if (span && label) span.textContent = label;
  }

  const wait = (ms) => new Promise((r) => setTimeout(r, reduced ? Math.min(ms, 60) : ms));

  function setDrop(px) {
    machine.style.setProperty('--drop', `${px}px`);
  }

  async function grab(chosen) {
    if (busy) return;
    travelToken++; // cancela qualquer viagem em andamento
    let hit = refreshTarget();
    if (chosen && chosen.id && !collected.has(chosen.id)) {
      hit = { skill: chosen, el: prizeEls.get(chosen.id), dist: 0 };
    }
    if (collected.size >= SKILLS.length) {
      showDetail({ kicker: L().howto, title: L().empty, desc: L().emptyDesc });
      return;
    }
    busy = true;
    attempts++; save(); updateHUD();
    setBusyUI(L().grabbing);
    machine.classList.add('is-grabbing');

    const skill = hit ? hit.skill : null;
    const el = hit ? hit.el : null;

    // desce (até a pelúcia escolhida, se houver)
    let dropPx = 150;
    if (hit) {
      const c = prizeCenter(hit.el);
      dropPx = Math.max(84, Math.min(470, c.y - 96));
    }
    setDrop(dropPx);
    await wait(480);

    // fecha a garra; sorte: perto do centro sempre pega
    let success = false;
    if (skill && hit) {
      const r = (el.querySelector('.plush') || el).getBoundingClientRect();
      const gr = glass.getBoundingClientRect();
      const center = (r.left - gr.left) + r.width / 2;
      const off = Math.abs(center - clawCenterX());
      const tol = Math.max(52, glassW() * 0.11);
      success = off <= tol;
    }

    if (success) {
      const mini = document.createElement('div');
      mini.className = 'plush';
      mini.style.cssText = `width:48px;height:48px;border-radius:50%;background:radial-gradient(circle at 32% 28%, color-mix(in srgb, ${MODULES[skill.module].color} 55%, #fff), ${MODULES[skill.module].color} 68%);border:2px solid var(--deep);display:grid;place-items:center;font-size:19px;color:#fff;`;
      mini.innerHTML = skill.icon;
      carried.innerHTML = '';
      carried.appendChild(mini);
      carried.classList.add('show');
      machine.classList.add('is-carrying');
    }
    await wait(320);

    // sobe
    setDrop(56);
    await wait(480);

    // volta para a esquerda (porta de prêmios)
    const startX = posX;
    const endX = 92;
    const t0 = performance.now();
    const dur = reduced ? 80 : 650;
    await new Promise((resolve) => {
      const step = (t) => {
        const p = Math.min(1, (t - t0) / dur);
        const e = 1 - Math.pow(1 - p, 3);
        posX = startX + (endX - startX) * e;
        paint();
        if (p < 1) requestAnimationFrame(step); else resolve();
      };
      requestAnimationFrame(step);
    });

    machine.classList.remove('is-grabbing');

    if (success) {
      machine.classList.add('is-dropping');
      carried.classList.remove('show');
      collected.add(skill.id);
      save(); updateHUD();
      el.classList.add('is-taken');
      showDetail({
        kicker: `${isEn() ? MODULES[skill.module].en : MODULES[skill.module].label} · ${skill.level}`,
        title: `${L().win} ${skill.name}!`,
        desc: skill.desc,
        skill
      });
      setTimeout(() => machine.classList.remove('is-dropping'), 650);
      if (collected.size >= SKILLS.length) {
        await wait(500);
        showDetail({ kicker: L().howto, title: L().empty, desc: L().emptyDesc });
        confetti();
      }
    } else {
      machine.classList.remove('is-carrying');
      carried.innerHTML = '';
      showDetail({ kicker: L().howto, title: L().miss, desc: L().missDesc });
    }

    machine.classList.remove('is-carrying');
    busy = false;
    setBusyUI(L().grabAgain);
    paint();
  }

  function confetti() {
    if (reduced) return;
    const colors = Object.values(MODULES).map((m) => m.color).concat(['#f5dd83', '#bfe9ee']);
    for (let i = 0; i < 46; i++) {
      const s = document.createElement('span');
      s.textContent = '✦';
      s.style.cssText = `position:absolute;left:${8 + Math.random() * 84}%;top:6%;z-index:8;color:${rand(colors)};font-size:${12 + Math.random() * 16}px;pointer-events:none;animation:claw-confetti ${1.4 + Math.random()}s ease-out forwards;`;
      glass.appendChild(s);
      setTimeout(() => s.remove(), 2600);
    }
    const style = document.createElement('style');
    style.textContent = '@keyframes claw-confetti{to{transform:translateY(340px) rotate(260deg);opacity:0}}';
    document.head.appendChild(style);
    setTimeout(() => style.remove(), 3000);
  }

  function resetRound() {
    if (busy) return;
    collected.clear();
    attempts = 0;
    save(); updateHUD();
    carried.innerHTML = '';
    carried.classList.remove('show');
    machine.classList.remove('is-carrying', 'is-grabbing');
    setDrop(56);
    centerClaw();
    showDetail({ kicker: L().howto, title: L().grabTitle, desc: L().grabDesc });
  }

  // --- movimento: botões (pressionar e segurar) ---
  const held = { left: false, right: false };
  function bindHold(btn, dir) {
    if (!btn) return;
    const on = (e) => { e.preventDefault(); held[dir] = true; btn.classList.add('is-pressed'); };
    const off = () => { held[dir] = false; btn.classList.remove('is-pressed'); };
    btn.addEventListener('pointerdown', on);
    btn.addEventListener('pointerup', off);
    btn.addEventListener('pointerleave', off);
    btn.addEventListener('pointercancel', off);
    btn.addEventListener('click', (e) => e.preventDefault());
  }
  bindHold(leftBtn, 'left');
  bindHold(rightBtn, 'right');

  // --- arrastar no vidro ---
  let dragging = false;
  function pointerX(e) {
    const r = glass.getBoundingClientRect();
    return e.clientX - r.left;
  }
  glass.addEventListener('pointerdown', (e) => {
    if (busy) return;
    if (e.target.closest('.claw-prize')) return; // toque na pelúcia tem ação própria
    dragging = true;
    glass.setPointerCapture?.(e.pointerId);
    posX = pointerX(e);
    clampPos(); paint();
  });
  glass.addEventListener('pointermove', (e) => {
    if (!dragging || busy) return;
    posX = pointerX(e);
    clampPos(); paint();
  });
  const endDrag = () => { dragging = false; };
  glass.addEventListener('pointerup', endDrag);
  glass.addEventListener('pointercancel', endDrag);

  // --- tocar numa pelúcia: garra vai até ela e pega ---
  prizesWrap.addEventListener('click', (e) => {
    const btn = e.target.closest('.claw-prize');
    if (!btn || busy) return;
    const skill = SKILLS.find((s) => s.id === btn.dataset.id);
    if (!skill || collected.has(skill.id)) return;
    const plush = btn.querySelector('.plush');
    const r = (plush || btn).getBoundingClientRect();
    const gr = glass.getBoundingClientRect();
    const targetX = (r.left - gr.left) + r.width / 2;
    const startX = posX;
    const dur = reduced ? 60 : Math.min(700, 220 + Math.abs(targetX - startX) * 0.9);
    const token = ++travelToken;
    const t0 = performance.now();
    const step = (t) => {
      if (token !== travelToken) return;
      const p = Math.min(1, (t - t0) / dur);
      const ease = 1 - Math.pow(1 - p, 3);
      posX = startX + (targetX - startX) * ease;
      clampPos(); paint();
      if (p < 1 && !busy) requestAnimationFrame(step);
      else if (p >= 1) grab(skill);
    };
    requestAnimationFrame(step);
  });

  dropBtn.addEventListener('click', grab);
  resetBtn?.addEventListener('click', resetRound);

  // --- teclado ---
  const keys = {};
  glass.addEventListener('keydown', (e) => {
    if (['ArrowLeft', 'ArrowRight', ' '].includes(e.key)) e.preventDefault();
    keys[e.key] = true;
    if (e.key === 'Enter' && !busy) grab();
  });
  glass.addEventListener('keyup', (e) => { keys[e.key] = false; });

  // --- loop principal ---
  let last = performance.now();
  function tick(now) {
    const dt = Math.min(50, now - last); last = now;
    if (!busy) {
      let dir = 0;
      if (held.left || keys.ArrowLeft) dir -= 1;
      if (held.right || keys.ArrowRight) dir += 1;
      if (dir !== 0) {
        vel = Math.max(-1, Math.min(1, vel + dir * 0.18));
      } else {
        vel *= 0.82;
        if (Math.abs(vel) < 0.002) vel = 0;
      }
      if (vel !== 0) {
        posX += vel * 3.4 * (dt / 16.7) * SPEED;
        clampPos();
        paint();
      }
    }
    requestAnimationFrame(tick);
  }

  // --- idioma: atualiza textos fixos ---
  function applyLang() {
    const t = L();
    const span = dropBtn.querySelector('span');
    if (span && !busy) span.textContent = t.grabAgain;
    if (!collected.size && tray) {
      const empty = tray.querySelector('.claw-tray-empty');
      if (empty) empty.textContent = t.emptyTray;
    }
    document.querySelectorAll('.claw-score small').forEach((el, i) => {
      el.textContent = i === 0 ? t.attempts : t.collected;
    });
    const labels = { 'claw-left': isEn() ? 'Move claw left' : 'Mover garra para a esquerda', 'claw-right': isEn() ? 'Move claw right' : 'Mover garra para a direita' };
    Object.entries(labels).forEach(([id, label]) => document.getElementById(id)?.setAttribute('aria-label', label));
    glass.setAttribute('aria-label', isEn()
      ? 'Skill claw machine. Use arrow keys to move the claw and Enter to grab a prize.'
      : 'Máquina de garra de habilidades. Use as setas do teclado para mover a garra e Enter para pegar um prêmio.');
  }
  window.updateClawLabels = applyLang;

  // --- inicialização ---
  layoutPrizes();
  updateHUD();
  centerClaw();
  applyLang();
  let resizeT;
  addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => { layoutPrizes(); clampPos(); paint(); }, 120);
  });
  requestAnimationFrame(tick);
})();
