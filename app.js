/**
 * FÚTBOL O MUERTE (FOM) - Core Application Logic
 * Mobile PWA for Amateur Football Club
 */

const INITIAL_PLAYERS = [
  { id: 'p1', name: 'Hugo Otero', nickname: 'Nave', position: 'ARQ', number: 1, matches: 14, goals: 0, assists: 1, mvps: 3, size: 'XL', photo: 'assets/img/players/hugo_otero_nave.jpeg' },
  { id: 'p2', name: 'Adrian Caseres', nickname: 'Cacho', position: 'DEF', number: 2, matches: 15, goals: 1, assists: 2, mvps: 1, size: 'L', photo: 'assets/img/players/adrian_cacho_caseres.jpeg' },
  { id: 'p3', name: 'Fede Moyano', nickname: 'Fede', position: 'DEF', number: 3, matches: 12, goals: 2, assists: 0, mvps: 0, size: 'L', photo: 'assets/img/players/fede_moyano.jpeg' },
  { id: 'p4', name: 'Juan Fredes', nickname: 'Fredes', position: 'DEF', number: 4, matches: 13, goals: 0, assists: 1, mvps: 0, size: 'M', photo: 'assets/img/players/juan_fredes.jpeg' },
  { id: 'p5', name: 'Corcho Lorca', nickname: 'Corcho', position: 'MED', number: 5, matches: 16, goals: 3, assists: 7, mvps: 4, size: 'L', photo: 'assets/img/players/corcho_lorca.jpeg' },
  { id: 'p6', name: 'Mariano Logiacono', nickname: 'Mariano', position: 'DEF', number: 6, matches: 11, goals: 1, assists: 0, mvps: 0, size: 'XL', photo: 'assets/img/players/mariano_logiacono.jpeg' },
  { id: 'p7', name: 'Gabi Toledo', nickname: 'Gabi', position: 'DEL', number: 7, matches: 14, goals: 8, assists: 3, mvps: 2, size: 'M', photo: 'assets/img/players/gabi_toledo.jpeg' },
  { id: 'p8', name: 'Ale Tello', nickname: 'Ale', position: 'MED', number: 8, matches: 15, goals: 4, assists: 5, mvps: 1, size: 'L', photo: 'assets/img/players/ale_tello.jpeg' },
  { id: 'p9', name: 'Edu Panelo', nickname: 'Edu', position: 'DEL', number: 9, matches: 16, goals: 14, assists: 4, mvps: 5, size: 'L', photo: 'assets/img/players/edu_panelo.jpeg' },
  { id: 'p10', name: 'Yamil Aguirre', nickname: 'Yamil', position: 'DEL', number: 10, matches: 15, goals: 11, assists: 8, mvps: 3, size: 'L', photo: 'assets/img/players/yamil_aguirre.jpeg' },
  { id: 'p11', name: 'Fleco', nickname: 'Fleco', position: 'MED', number: 11, matches: 14, goals: 6, assists: 6, mvps: 2, size: 'M', photo: 'assets/img/players/fleco.jpeg' },
  { id: 'p12', name: 'Victor Morales', nickname: 'Victor', position: 'ARQ', number: 12, matches: 8, goals: 0, assists: 0, mvps: 1, size: 'XXL', photo: 'assets/img/players/victor_morales.jpeg' },
  { id: 'p13', name: 'Rodrigo Garcia', nickname: 'Rodri', position: 'DEF', number: 13, matches: 14, goals: 0, assists: 2, mvps: 1, size: 'L', photo: 'assets/img/players/rodrigo_garcia.jpeg' },
  { id: 'p14', name: 'Juan Vega', nickname: 'Vega', position: 'MED', number: 14, matches: 10, goals: 2, assists: 3, mvps: 0, size: 'M', photo: 'assets/img/players/juan_vega.jpeg' },
  { id: 'p15', name: 'Pablo Toledo', nickname: 'Pablo', position: 'MED', number: 15, matches: 13, goals: 3, assists: 4, mvps: 1, size: 'L', photo: 'assets/img/players/pablo_toledo.jpeg' },
  { id: 'p16', name: 'Lucho Diaz', nickname: 'Lucho', position: 'MED', number: 16, matches: 12, goals: 2, assists: 2, mvps: 0, size: 'M', photo: 'assets/img/players/lucho_diaz.jpeg' },
  { id: 'p17', name: 'Juank', nickname: 'Juank', position: 'DEL', number: 17, matches: 9, goals: 4, assists: 1, mvps: 0, size: 'XL', photo: 'assets/img/players/juank.jpeg' },
  { id: 'p18', name: 'Mauri Gonzalez', nickname: 'Mauri', position: 'DEL', number: 18, matches: 11, goals: 5, assists: 2, mvps: 1, size: 'L', photo: 'assets/img/players/mauri_gonzalez.jpeg' }
];

const INITIAL_MATCHES = [
  {
    id: 'm1',
    rival: 'Los Galácticos FC',
    date: '2026-08-29',
    time: '18:30',
    venue: 'Cancha El Sintético',
    format: 'Fútbol 7',
    status: 'upcoming',
    notes: 'Llevar remera blanca alternativa por si acaso. Llegar 20 min antes.',
    attendance: { 'p1': 'yes', 'p2': 'yes', 'p5': 'yes', 'p9': 'yes', 'p10': 'yes', 'p11': 'yes', 'p8': 'yes' }
  },
  {
    id: 'm2',
    rival: 'Deportivo Amistad',
    date: '2026-08-22',
    time: '19:00',
    venue: 'Complejo La Redonda',
    format: 'Fútbol 7',
    status: 'played',
    scoreFOM: 4,
    scoreRival: 2,
    scorers: 'Edu Panelo (2), Yamil Aguirre (1), Fleco (1)',
    mvp: 'p5', // Corcho Lorca
    notes: 'Partidazo del equipo. Gran segundo tiempo.'
  },
  {
    id: 'm3',
    rival: 'Celta de Vino',
    date: '2026-08-15',
    time: '18:00',
    venue: 'Cancha El Trébol',
    format: 'Fútbol 7',
    status: 'played',
    scoreFOM: 3,
    scoreRival: 3,
    scorers: 'Gabi Toledo (2), Corcho Lorca (1)',
    mvp: 'p1', // Hugo Nave
    notes: 'Empate con sabor a poco pero se sumó.'
  }
];

const INITIAL_GALLERY = [
  { id: 'g1', title: 'Bandera Oficial del Club', date: '2026-08-20', category: 'INDUMENTARIA', url: 'assets/img/bandera.png' },
  { id: 'g2', title: 'Camisetas Oficiales FOM 2026', date: '2026-08-10', category: 'INDUMENTARIA', url: 'assets/img/gallery/camisetas_oficiales.jpeg' },
  { id: 'g3', title: 'Buzo Oficial de Arqueros', date: '2026-08-05', category: 'INDUMENTARIA', url: 'assets/img/gallery/camiseta_arquero.jpg' }
];

const INITIAL_EXPENSES = [
  { id: 'e1', type: 'ingreso', concept: 'Cuota mensual plantel agosto', amount: 90000, date: '2026-08-01', payer: 'Plantel' },
  { id: 'e2', type: 'gasto', concept: 'Alquiler cancha vs Deportivo Amistad', amount: 38000, date: '2026-08-22', payer: 'Corcho' },
  { id: 'e3', type: 'gasto', concept: 'Tercer tiempo / Asado fecha 2', amount: 28000, date: '2026-08-22', payer: 'Fede' }
];

const FORMATION_SCHEMES = {
  f5: {
    '1-2-1': [
      { name: 'ARQ', x: 50, y: 88 },
      { name: 'DEF-I', x: 25, y: 64 },
      { name: 'DEF-D', x: 75, y: 64 },
      { name: 'MED', x: 50, y: 40 },
      { name: 'DEL', x: 50, y: 15 }
    ],
    '1-1-2': [
      { name: 'ARQ', x: 50, y: 88 },
      { name: 'DEF', x: 50, y: 62 },
      { name: 'MED', x: 50, y: 38 },
      { name: 'DEL-I', x: 28, y: 16 },
      { name: 'DEL-D', x: 72, y: 16 }
    ]
  },
  f7: {
    '1-2-3-1': [
      { name: 'ARQ', x: 50, y: 88 },
      { name: 'DEF-I', x: 25, y: 70 },
      { name: 'DEF-D', x: 75, y: 70 },
      { name: 'MED-I', x: 20, y: 44 },
      { name: 'MED-C', x: 50, y: 48 },
      { name: 'MED-D', x: 80, y: 44 },
      { name: 'DEL', x: 50, y: 16 }
    ],
    '1-3-2-1': [
      { name: 'ARQ', x: 50, y: 88 },
      { name: 'LI', x: 20, y: 68 },
      { name: 'DFC', x: 50, y: 72 },
      { name: 'LD', x: 80, y: 68 },
      { name: 'VOL-I', x: 32, y: 42 },
      { name: 'VOL-D', x: 68, y: 42 },
      { name: 'DEL', x: 50, y: 16 }
    ],
    '1-2-2-2': [
      { name: 'ARQ', x: 50, y: 88 },
      { name: 'DEF-I', x: 28, y: 70 },
      { name: 'DEF-D', x: 72, y: 70 },
      { name: 'MED-I', x: 30, y: 44 },
      { name: 'MED-D', x: 70, y: 44 },
      { name: 'DEL-I', x: 30, y: 18 },
      { name: 'DEL-D', x: 70, y: 18 }
    ]
  },
  f8: {
    '1-3-3-1': [
      { name: 'ARQ', x: 50, y: 88 },
      { name: 'LI', x: 20, y: 70 },
      { name: 'DFC', x: 50, y: 73 },
      { name: 'LD', x: 80, y: 70 },
      { name: 'MI', x: 20, y: 44 },
      { name: 'MC', x: 50, y: 48 },
      { name: 'MD', x: 80, y: 44 },
      { name: 'DC', x: 50, y: 16 }
    ]
  },
  f11: {
    '4-3-3': [
      { name: 'ARQ', x: 50, y: 90 },
      { name: 'LI', x: 15, y: 75 },
      { name: 'DFC-I', x: 38, y: 77 },
      { name: 'DFC-D', x: 62, y: 77 },
      { name: 'LD', x: 85, y: 75 },
      { name: 'MC-I', x: 28, y: 50 },
      { name: 'MCD', x: 50, y: 56 },
      { name: 'MC-D', x: 72, y: 50 },
      { name: 'EI', x: 20, y: 22 },
      { name: 'DC', x: 50, y: 16 },
      { name: 'ED', x: 80, y: 22 }
    ],
    '4-4-2': [
      { name: 'ARQ', x: 50, y: 90 },
      { name: 'LI', x: 15, y: 75 },
      { name: 'DFC-I', x: 38, y: 77 },
      { name: 'DFC-D', x: 62, y: 77 },
      { name: 'LD', x: 85, y: 75 },
      { name: 'MI', x: 18, y: 48 },
      { name: 'MC-I', x: 40, y: 52 },
      { name: 'MC-D', x: 60, y: 52 },
      { name: 'MD', x: 82, y: 48 },
      { name: 'DC-I', x: 35, y: 18 },
      { name: 'DC-D', x: 65, y: 18 }
    ]
  }
};

class FOMApp {
  constructor() {
    this.currentView = 'inicio';
    this.playerFilter = { pos: 'TODOS', search: '' };
    this.matchTab = 'upcoming';
    this.galleryCat = 'TODAS';
    this.selectedBenchPlayerId = null;
    this.selectedPitchSlotIdx = null;
    this.activeMatchAttendanceId = null;
    this.activeLightboxPhotoId = null;

    this.initDatabase();
  }

  // ==============================================
  // DATABASE & INITIALIZATION
  // ==============================================
  initDatabase() {
    this.players = this.loadLocal('fom_players_v2', null);
    if (!this.players) {
      this.players = INITIAL_PLAYERS;
      this.saveLocal('fom_players_v2', this.players);
    } else {
      // Normalizar rutas de fotos para compatibilidad en servidores Linux / Netlify
      this.players.forEach(p => {
        if (p.photo && p.photo.includes(' ')) {
          const defaultP = INITIAL_PLAYERS.find(x => x.id === p.id);
          if (defaultP) p.photo = defaultP.photo;
        }
      });
      this.saveLocal('fom_players_v2', this.players);
    }
    this.matches = this.loadLocal('fom_matches', INITIAL_MATCHES);
    this.gallery = this.loadLocal('fom_gallery', INITIAL_GALLERY);
    this.expenses = this.loadLocal('fom_expenses', INITIAL_EXPENSES);
    this.tacticState = this.loadLocal('fom_tactics', {
      format: 'f7',
      formation: '1-2-3-1',
      lineup: {}
    });

    this.setupUI();
    this.renderAll();
  }

  loadLocal(key, defaultVal) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultVal;
    } catch (e) {
      console.warn(`Error reading ${key} from storage:`, e);
      return defaultVal;
    }
  }

  saveLocal(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {
      console.error(`Error saving ${key} to storage:`, e);
      this.showToast('⚠️ No se pudo guardar: espacio lleno');
    }
  }

  saveAll() {
    this.saveLocal('fom_players', this.players);
    this.saveLocal('fom_matches', this.matches);
    this.saveLocal('fom_gallery', this.gallery);
    this.saveLocal('fom_expenses', this.expenses);
    this.saveLocal('fom_tactics', this.tacticState);
  }

  // ==============================================
  // NAVIGATION & UI SETUP
  // ==============================================
  setupUI() {
    // Populate tactics format select
    this.populateTacticFormations();
    // Default dates for forms
    const today = new Date().toISOString().split('T')[0];
    const elGDate = document.getElementById('gFormDate');
    if (elGDate) elGDate.value = today;
    const elExDate = document.getElementById('exFormDate');
    if (elExDate) elExDate.value = today;
    const elMDate = document.getElementById('mFormDate');
    if (elMDate) elMDate.value = today;
  }

  navigate(viewName) {
    this.currentView = viewName;
    document.querySelectorAll('.app-view').forEach(view => {
      view.classList.remove('active');
    });
    const target = document.getElementById(`view-${viewName}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    // Scroll to top
    const mainEl = document.getElementById('mainContent');
    if (mainEl) mainEl.scrollTop = 0;

    this.renderView(viewName);
  }

  renderAll() {
    this.renderDashboard();
    this.renderPlayers();
    this.renderMatches();
    this.renderTactics();
    this.renderGallery();
    this.renderFinances();
  }

  renderView(viewName) {
    switch (viewName) {
      case 'inicio': this.renderDashboard(); break;
      case 'plantel': this.renderPlayers(); break;
      case 'partidos': this.renderMatches(); break;
      case 'pizarra': this.renderTactics(); break;
      case 'galeria': this.renderGallery(); break;
      case 'caja': this.renderFinances(); break;
    }
  }

  // ==============================================
  // 1. DASHBOARD / INICIO
  // ==============================================
  renderDashboard() {
    // Squad count
    const statSquad = document.getElementById('statSquadCount');
    if (statSquad) statSquad.innerText = this.players.length;

    // Matches stats
    const playedMatches = this.matches.filter(m => m.status === 'played');
    const wins = playedMatches.filter(m => (m.scoreFOM || 0) > (m.scoreRival || 0)).length;
    const totalGoals = playedMatches.reduce((acc, m) => acc + (Number(m.scoreFOM) || 0), 0);

    const elPlayed = document.getElementById('statMatchesPlayed');
    const elWon = document.getElementById('statMatchesWon');
    const elGoals = document.getElementById('statGoalsScored');

    if (elPlayed) elPlayed.innerText = playedMatches.length;
    if (elWon) elWon.innerText = wins;
    if (elGoals) elGoals.innerText = totalGoals;

    // Top Scorer Widget
    const topScorer = [...this.players].sort((a, b) => (b.goals || 0) - (a.goals || 0))[0];
    const elTopScorer = document.getElementById('topScorerWidget');
    if (elTopScorer) {
      if (topScorer && topScorer.goals > 0) {
        elTopScorer.innerHTML = `
          <div class="widget-player" onclick="app.openPlayerDetail('${topScorer.id}')">
            <img src="${topScorer.photo || 'assets/img/escudo.png'}" class="widget-player-avatar">
            <div class="widget-player-info">
              <span class="widget-player-name">${topScorer.nickname || topScorer.name}</span>
              <span class="widget-player-stat">⚽ ${topScorer.goals} goles (${topScorer.matches || 0} pj)</span>
            </div>
          </div>
        `;
      } else {
        elTopScorer.innerHTML = `<span class="text-xs text-muted">Sin goles aún</span>`;
      }
    }

    // Top MVP Widget
    const topMvp = [...this.players].sort((a, b) => (b.mvps || 0) - (a.mvps || 0))[0];
    const elTopMvp = document.getElementById('topMvpWidget');
    if (elTopMvp) {
      if (topMvp && topMvp.mvps > 0) {
        elTopMvp.innerHTML = `
          <div class="widget-player" onclick="app.openPlayerDetail('${topMvp.id}')">
            <img src="${topMvp.photo || 'assets/img/escudo.png'}" class="widget-player-avatar">
            <div class="widget-player-info">
              <span class="widget-player-name">${topMvp.nickname || topMvp.name}</span>
              <span class="widget-player-stat">⭐ ${topMvp.mvps} veces Figura</span>
            </div>
          </div>
        `;
      } else {
        elTopMvp.innerHTML = `<span class="text-xs text-muted">Sin figuras aún</span>`;
      }
    }

    // Next match hero card
    const nextMatch = this.matches.find(m => m.status === 'upcoming');
    const elNextCard = document.getElementById('nextMatchCard');
    if (elNextCard) {
      if (nextMatch) {
        const confirmedCount = Object.values(nextMatch.attendance || {}).filter(v => v === 'yes').length;
        elNextCard.innerHTML = `
          <div class="match-hero-header">
            <span>📅 ${this.formatDate(nextMatch.date)} ${nextMatch.time ? '· ' + nextMatch.time + ' hs' : ''}</span>
            <span class="badge badge-gold">${nextMatch.format || 'Fútbol 7'}</span>
          </div>
          <div class="match-teams-row">
            <div class="match-team">
              <img src="assets/img/escudo.png" class="match-team-logo">
              <span class="match-team-name">FUTBOL O MUERTE</span>
            </div>
            <div class="match-vs-col">
              <span class="vs-badge">VS</span>
            </div>
            <div class="match-team">
              <div class="match-team-logo">🛡️</div>
              <span class="match-team-name">${nextMatch.rival}</span>
            </div>
          </div>
          <div class="match-details-bar">
            <span>📍 ${nextMatch.venue || 'Cancha a confirmar'}</span>
            <span>👥 ${confirmedCount} Confirmados</span>
          </div>
          <div class="match-hero-actions">
            <button class="btn btn-secondary btn-sm" style="flex:1;" onclick="app.openAttendanceModal('${nextMatch.id}')">
              🙋‍♂️ Convocatoria (${confirmedCount})
            </button>
            <button class="btn btn-primary btn-sm" style="flex:1;" onclick="app.shareMatchWhatsApp('${nextMatch.id}')">
              📲 Enviar a WhatsApp
            </button>
          </div>
        `;
      } else {
        elNextCard.innerHTML = `
          <div style="text-align:center; padding: 20px 10px;">
            <p style="color: var(--text-muted); margin-bottom: 12px;">No hay próximo partido agendado.</p>
            <button class="btn btn-primary btn-sm" onclick="app.openAddMatchModal()">📅 Agendar Nuevo Partido</button>
          </div>
        `;
      }
    }
  }

  // ==============================================
  // 2. PLANTEL / PLAYERS
  // ==============================================
  renderPlayers() {
    const grid = document.getElementById('playersGrid');
    if (!grid) return;

    const filtered = this.players.filter(p => {
      const matchPos = this.playerFilter.pos === 'TODOS' || p.position === this.playerFilter.pos;
      const term = this.playerFilter.search.toLowerCase().trim();
      const matchSearch = !term ||
        p.name.toLowerCase().includes(term) ||
        (p.nickname && p.nickname.toLowerCase().includes(term));
      return matchPos && matchSearch;
    });

    const countEl = document.getElementById('rosterCount');
    if (countEl) countEl.innerText = `${filtered.length} jugadores`;

    if (filtered.length === 0) {
      grid.innerHTML = `<div style="grid-column: span 2; text-align:center; padding: 40px 10px; color: var(--text-muted);">No se encontraron jugadores</div>`;
      return;
    }

    grid.innerHTML = filtered.map(p => `
      <div class="player-card" onclick="app.openPlayerDetail('${p.id}')">
        <span class="player-card-badge-pos pos-${p.position}">${p.position}</span>
        <span class="player-card-num">#${p.number || '-'}</span>
        <img src="${p.photo || 'assets/img/escudo.png'}" class="player-card-photo" alt="${p.name}" loading="lazy">
        <div class="player-card-name">${p.name}</div>
        <div class="player-card-nick">${p.nickname ? '"' + p.nickname + '"' : ''}</div>
        <div class="player-card-stats">
          <span class="player-card-stat-item"><strong>${p.goals || 0}</strong> ⚽</span>
          <span class="player-card-stat-item"><strong>${p.assists || 0}</strong> 👟</span>
          <span class="player-card-stat-item"><strong>${p.matches || 0}</strong> 🏟️</span>
        </div>
      </div>
    `).join('');
  }

  setPlayerPositionFilter(pos) {
    this.playerFilter.pos = pos;
    document.querySelectorAll('.position-chips .chip').forEach(c => {
      c.classList.toggle('active', c.dataset.pos === pos);
    });
    this.renderPlayers();
  }

  filterPlayers() {
    const input = document.getElementById('playerSearchInput');
    this.playerFilter.search = input ? input.value : '';
    this.renderPlayers();
  }

  openPlayerDetail(id) {
    const p = this.players.find(x => x.id === id);
    if (!p) return;

    const modalBody = document.getElementById('modalPlayerBody');
    if (!modalBody) return;

    modalBody.innerHTML = `
      <div style="display:flex; flex-direction:column; align-items:center; text-align:center; margin-bottom: 16px;">
        <img src="${p.photo || 'assets/img/escudo.png'}" style="width:90px; height:90px; border-radius:50%; object-fit:cover; border:3px solid var(--primary); margin-bottom:8px; background:#000;">
        <h2 style="font-family:var(--font-title); font-size:18px; font-weight:800; color:#fff;">${p.name}</h2>
        <span style="color:var(--primary); font-weight:700; font-size:14px;">${p.nickname ? '"' + p.nickname + '"' : ''} · #${p.number || '-'}</span>
        <span class="badge pos-${p.position} mt-1">${p.position} · Talle: ${p.size || 'L'}</span>
      </div>

      <div class="stats-grid" style="margin-bottom: 16px;">
        <div class="stat-card">
          <div class="stat-num">${p.matches || 0}</div>
          <div class="stat-label">Partidos</div>
        </div>
        <div class="stat-card">
          <div class="stat-num text-gold">${p.goals || 0}</div>
          <div class="stat-label">Goles</div>
        </div>
        <div class="stat-card">
          <div class="stat-num">${p.assists || 0}</div>
          <div class="stat-label">Asistencias</div>
        </div>
        <div class="stat-card">
          <div class="stat-num text-green">${p.mvps || 0}</div>
          <div class="stat-label">Figuras</div>
        </div>
      </div>

      <div class="modal-actions">
        <button class="btn btn-danger btn-sm" onclick="app.deletePlayer('${p.id}')">Eliminar</button>
        <button class="btn btn-primary" onclick="app.openEditPlayerModal('${p.id}')">✏️ Editar Jugador / Foto</button>
      </div>
    `;

    this.openModal('playerDetailModal');
  }

  openAddPlayerModal() {
    document.getElementById('playerFormTitle').innerText = 'Nuevo Jugador';
    document.getElementById('pFormId').value = '';
    document.getElementById('pFormName').value = '';
    document.getElementById('pFormNickname').value = '';
    document.getElementById('pFormNumber').value = this.players.length + 1;
    document.getElementById('pFormPosition').value = 'MED';
    document.getElementById('pFormMatches').value = 0;
    document.getElementById('pFormGoals').value = 0;
    document.getElementById('pFormAssists').value = 0;
    document.getElementById('pFormMvps').value = 0;
    document.getElementById('pFormSize').value = 'L';
    document.getElementById('pPreviewImg').src = 'assets/img/escudo.png';
    this.tempUploadedPlayerPhoto = null;

    this.openModal('playerFormModal');
  }

  openEditPlayerModal(id) {
    this.closeModal('playerDetailModal');
    const p = this.players.find(x => x.id === id);
    if (!p) return;

    document.getElementById('playerFormTitle').innerText = 'Editar Jugador';
    document.getElementById('pFormId').value = p.id;
    document.getElementById('pFormName').value = p.name || '';
    document.getElementById('pFormNickname').value = p.nickname || '';
    document.getElementById('pFormNumber').value = p.number || '';
    document.getElementById('pFormPosition').value = p.position || 'MED';
    document.getElementById('pFormMatches').value = p.matches || 0;
    document.getElementById('pFormGoals').value = p.goals || 0;
    document.getElementById('pFormAssists').value = p.assists || 0;
    document.getElementById('pFormMvps').value = p.mvps || 0;
    document.getElementById('pFormSize').value = p.size || 'L';
    document.getElementById('pPreviewImg').src = p.photo || 'assets/img/escudo.png';
    this.tempUploadedPlayerPhoto = p.photo || null;

    this.openModal('playerFormModal');
  }

  savePlayer(event) {
    event.preventDefault();
    const id = document.getElementById('pFormId').value;
    const name = document.getElementById('pFormName').value.trim();
    const nickname = document.getElementById('pFormNickname').value.trim();
    const number = Number(document.getElementById('pFormNumber').value) || 0;
    const position = document.getElementById('pFormPosition').value;
    const matches = Number(document.getElementById('pFormMatches').value) || 0;
    const goals = Number(document.getElementById('pFormGoals').value) || 0;
    const assists = Number(document.getElementById('pFormAssists').value) || 0;
    const mvps = Number(document.getElementById('pFormMvps').value) || 0;
    const size = document.getElementById('pFormSize').value.trim();
    const photo = this.tempUploadedPlayerPhoto || 'assets/img/escudo.png';

    if (!name) return;

    if (id) {
      // Edit existing
      const p = this.players.find(x => x.id === id);
      if (p) {
        Object.assign(p, { name, nickname, number, position, matches, goals, assists, mvps, size, photo });
      }
    } else {
      // Add new
      const newPlayer = {
        id: 'p_' + Date.now(),
        name, nickname, number, position, matches, goals, assists, mvps, size, photo
      };
      this.players.push(newPlayer);
    }

    this.saveAll();
    this.renderAll();
    this.closeModal('playerFormModal');
    this.showToast('✅ Jugador guardado con éxito');
  }

  deletePlayer(id) {
    if (!confirm('¿Seguro que deseas eliminar este jugador?')) return;
    this.players = this.players.filter(p => p.id !== id);
    this.saveAll();
    this.renderAll();
    this.closeModal('playerDetailModal');
    this.showToast('Jugador eliminado');
  }

  // ==============================================
  // 3. PARTIDOS & FIXTURE
  // ==============================================
  renderMatches() {
    const container = document.getElementById('matchesList');
    if (!container) return;

    const list = this.matches.filter(m => m.status === this.matchTab);

    // Populate MVP selector in match modal
    const mvpSelect = document.getElementById('mFormMvpSelect');
    if (mvpSelect) {
      mvpSelect.innerHTML = `<option value="">Seleccionar jugador...</option>` +
        this.players.map(p => `<option value="${p.id}">${p.nickname || p.name} (#${p.number || '-'})</option>`).join('');
    }

    if (list.length === 0) {
      container.innerHTML = `<div style="text-align:center; padding: 40px 10px; color: var(--text-muted);">No hay partidos en esta sección</div>`;
      return;
    }

    container.innerHTML = list.map(m => {
      if (m.status === 'upcoming') {
        const confirmedCount = Object.values(m.attendance || {}).filter(v => v === 'yes').length;
        return `
          <div class="match-item-card">
            <div class="match-item-meta">
              <span>📅 ${this.formatDate(m.date)} ${m.time ? '· ' + m.time + ' hs' : ''}</span>
              <span class="badge badge-gold">${m.format || 'Fútbol 7'}</span>
            </div>
            <div class="match-item-score-row">
              <div class="match-item-team-side">
                <img src="assets/img/escudo.png" style="width:28px; height:28px; object-fit:contain;">
                <span>FUTBOL O MUERTE</span>
              </div>
              <span class="vs-badge" style="font-size:11px;">VS</span>
              <div class="match-item-team-side">
                <span>${m.rival}</span>
              </div>
            </div>
            <div class="text-xs text-muted">📍 ${m.venue || 'Cancha a confirmar'} · 👥 ${confirmedCount} confirmados</div>
            ${m.notes ? `<div class="text-xs text-muted" style="font-style:italic;">💬 ${m.notes}</div>` : ''}
            <div class="match-item-actions">
              <button class="btn btn-secondary btn-xs" onclick="app.openAttendanceModal('${m.id}')">🙋‍♂️ Convocatoria</button>
              <button class="btn btn-secondary btn-xs" onclick="app.openEditMatchModal('${m.id}')">✏️ Cargar Resultado / Editar</button>
              <button class="btn btn-primary btn-xs" onclick="app.shareMatchWhatsApp('${m.id}')">📲 WhatsApp</button>
            </div>
          </div>
        `;
      } else {
        const isWin = (m.scoreFOM || 0) > (m.scoreRival || 0);
        const isDraw = (m.scoreFOM || 0) === (m.scoreRival || 0);
        const cardClass = isWin ? 'played-win' : (isDraw ? 'played-draw' : 'played-loss');
        const mvpPlayer = this.players.find(p => p.id === m.mvp);

        return `
          <div class="match-item-card ${cardClass}">
            <div class="match-item-meta">
              <span>📅 ${this.formatDate(m.date)}</span>
              <span class="badge ${isWin ? 'badge-gold' : ''}">${isWin ? '🏆 VICTORIA' : (isDraw ? '🤝 EMPATE' : '❌ DERROTA')}</span>
            </div>
            <div class="match-item-score-row">
              <div class="match-item-team-side">
                <img src="assets/img/escudo.png" style="width:28px; height:28px; object-fit:contain;">
                <span>FUTBOL O MUERTE</span>
              </div>
              <div class="score-display-box">${m.scoreFOM ?? 0} - ${m.scoreRival ?? 0}</div>
              <div class="match-item-team-side">
                <span>${m.rival}</span>
              </div>
            </div>
            ${m.scorers ? `<div class="match-item-scorers">⚽ <strong>Goles:</strong> ${m.scorers}</div>` : ''}
            ${mvpPlayer ? `<div class="text-xs text-gold">⭐ <strong>Figura:</strong> ${mvpPlayer.nickname || mvpPlayer.name}</div>` : ''}
            <div class="match-item-actions">
              <button class="btn btn-secondary btn-xs" onclick="app.openEditMatchModal('${m.id}')">✏️ Editar</button>
              <button class="btn btn-danger btn-xs" onclick="app.deleteMatch('${m.id}')">Eliminar</button>
              <button class="btn btn-primary btn-xs" onclick="app.shareMatchWhatsApp('${m.id}')">📲 Compartir</button>
            </div>
          </div>
        `;
      }
    }).join('');
  }

  setMatchTab(tab) {
    this.matchTab = tab;
    document.getElementById('tabMatchUpcoming').classList.toggle('active', tab === 'upcoming');
    document.getElementById('tabMatchPlayed').classList.toggle('active', tab === 'played');
    this.renderMatches();
  }

  openAddMatchModal() {
    document.getElementById('matchFormTitle').innerText = 'Cargar Partido';
    document.getElementById('mFormId').value = '';
    document.getElementById('mFormRival').value = '';
    document.getElementById('mFormDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('mFormTime').value = '19:00';
    document.getElementById('mFormVenue').value = 'Cancha El Sintético';
    document.getElementById('mFormFormat').value = 'Fútbol 7';
    document.getElementById('mFormStatus').value = 'upcoming';
    document.getElementById('mFormScoreFOM').value = 0;
    document.getElementById('mFormScoreRival').value = 0;
    document.getElementById('mFormScorers').value = '';
    document.getElementById('mFormMvpSelect').value = '';
    document.getElementById('mFormNotes').value = '';
    this.toggleMatchResultInputs();

    this.openModal('matchFormModal');
  }

  openEditMatchModal(id) {
    const m = this.matches.find(x => x.id === id);
    if (!m) return;

    document.getElementById('matchFormTitle').innerText = 'Editar Partido';
    document.getElementById('mFormId').value = m.id;
    document.getElementById('mFormRival').value = m.rival || '';
    document.getElementById('mFormDate').value = m.date || '';
    document.getElementById('mFormTime').value = m.time || '';
    document.getElementById('mFormVenue').value = m.venue || '';
    document.getElementById('mFormFormat').value = m.format || 'Fútbol 7';
    document.getElementById('mFormStatus').value = m.status || 'upcoming';
    document.getElementById('mFormScoreFOM').value = m.scoreFOM ?? 0;
    document.getElementById('mFormScoreRival').value = m.scoreRival ?? 0;
    document.getElementById('mFormScorers').value = m.scorers || '';
    document.getElementById('mFormMvpSelect').value = m.mvp || '';
    document.getElementById('mFormNotes').value = m.notes || '';
    this.toggleMatchResultInputs();

    this.openModal('matchFormModal');
  }

  toggleMatchResultInputs() {
    const status = document.getElementById('mFormStatus').value;
    const box = document.getElementById('mResultFields');
    if (box) {
      box.classList.toggle('hidden', status !== 'played');
    }
  }

  saveMatch(event) {
    event.preventDefault();
    const id = document.getElementById('mFormId').value;
    const rival = document.getElementById('mFormRival').value.trim();
    const date = document.getElementById('mFormDate').value;
    const time = document.getElementById('mFormTime').value;
    const venue = document.getElementById('mFormVenue').value.trim();
    const format = document.getElementById('mFormFormat').value;
    const status = document.getElementById('mFormStatus').value;
    const scoreFOM = status === 'played' ? Number(document.getElementById('mFormScoreFOM').value) : null;
    const scoreRival = status === 'played' ? Number(document.getElementById('mFormScoreRival').value) : null;
    const scorers = status === 'played' ? document.getElementById('mFormScorers').value.trim() : '';
    const mvp = status === 'played' ? document.getElementById('mFormMvpSelect').value : null;
    const notes = document.getElementById('mFormNotes').value.trim();

    if (!rival || !date) return;

    if (id) {
      const m = this.matches.find(x => x.id === id);
      if (m) {
        Object.assign(m, { rival, date, time, venue, format, status, scoreFOM, scoreRival, scorers, mvp, notes });
      }
    } else {
      const newMatch = {
        id: 'm_' + Date.now(),
        rival, date, time, venue, format, status, scoreFOM, scoreRival, scorers, mvp, notes,
        attendance: {}
      };
      this.matches.unshift(newMatch);
    }

    this.saveAll();
    this.renderAll();
    this.closeModal('matchFormModal');
    this.showToast('✅ Partido guardado');
  }

  deleteMatch(id) {
    if (!confirm('¿Seguro que deseas eliminar este partido?')) return;
    this.matches = this.matches.filter(m => m.id !== id);
    this.saveAll();
    this.renderAll();
    this.showToast('Partido eliminado');
  }

  // ==============================================
  // MATCH ATTENDANCE (CONVOCATORIA)
  // ==============================================
  openAttendanceModal(matchId) {
    this.activeMatchAttendanceId = matchId;
    const m = this.matches.find(x => x.id === matchId);
    if (!m) return;
    if (!m.attendance) m.attendance = {};

    const header = document.getElementById('attendanceMatchHeader');
    if (header) {
      header.innerHTML = `
        <h4 style="font-size:15px; color:#fff; margin-bottom:4px;">FOM vs ${m.rival}</h4>
        <span class="text-xs text-muted">📅 ${this.formatDate(m.date)} ${m.time ? '· ' + m.time + ' hs' : ''} · 📍 ${m.venue || 'Cancha a confirmar'}</span>
      `;
    }

    this.renderAttendanceList();
    this.openModal('matchAttendanceModal');
  }

  renderAttendanceList() {
    const container = document.getElementById('attendancePlayersList');
    if (!container) return;
    const m = this.matches.find(x => x.id === this.activeMatchAttendanceId);
    if (!m) return;

    container.innerHTML = this.players.map(p => {
      const status = m.attendance[p.id] || 'unknown';
      return `
        <div class="attendance-item">
          <div class="attendance-user">
            <img src="${p.photo || 'assets/img/escudo.png'}" class="attendance-user-img">
            <div>
              <div style="font-weight:700; font-size:13px; color:#fff;">${p.nickname || p.name}</div>
              <div class="text-xs text-muted">${p.position} · #${p.number || '-'}</div>
            </div>
          </div>
          <div class="attendance-status-btns">
            <button class="att-btn ${status === 'yes' ? 'active-yes' : ''}" onclick="app.setAttendanceStatus('${p.id}', 'yes')">✅ Sí</button>
            <button class="att-btn ${status === 'maybe' ? 'active-maybe' : ''}" onclick="app.setAttendanceStatus('${p.id}', 'maybe')">❓ Duda</button>
            <button class="att-btn ${status === 'no' ? 'active-no' : ''}" onclick="app.setAttendanceStatus('${p.id}', 'no')">❌ No</button>
          </div>
        </div>
      `;
    }).join('');
  }

  setAttendanceStatus(playerId, status) {
    const m = this.matches.find(x => x.id === this.activeMatchAttendanceId);
    if (!m) return;
    m.attendance[playerId] = status;
    this.saveAll();
    this.renderAttendanceList();
    this.renderDashboard();
  }

  shareAttendanceWhatsApp() {
    const m = this.matches.find(x => x.id === this.activeMatchAttendanceId);
    if (!m) return;

    const confirmed = [];
    const doubts = [];
    const absent = [];

    this.players.forEach(p => {
      const st = (m.attendance || {})[p.id];
      const label = `${p.nickname || p.name} (#${p.number || '-'})`;
      if (st === 'yes') confirmed.push(label);
      else if (st === 'maybe') doubts.push(label);
      else if (st === 'no') absent.push(label);
    });

    let msg = `⚽ *CONVOCATORIA FOM - FÚTBOL O MUERTE* ⚽\n\n`;
    msg += `🆚 *Rival:* ${m.rival}\n`;
    msg += `📅 *Fecha:* ${this.formatDate(m.date)} ${m.time ? '· ' + m.time + ' hs' : ''}\n`;
    msg += `📍 *Cancha:* ${m.venue || 'A confirmar'}\n`;
    if (m.notes) msg += `💬 *Notas:* ${m.notes}\n`;
    msg += `\n`;
    msg += `✅ *CONFIRMADOS (${confirmed.length}):*\n`;
    if (confirmed.length > 0) confirmed.forEach((name, i) => { msg += `${i + 1}. ${name}\n`; });
    else msg += `_Aún no hay confirmados_\n`;

    if (doubts.length > 0) {
      msg += `\n❓ *EN DUDA (${doubts.length}):*\n`;
      doubts.forEach(name => { msg += `- ${name}\n`; });
    }

    if (absent.length > 0) {
      msg += `\n❌ *NO VAN (${absent.length}):*\n`;
      absent.forEach(name => { msg += `- ${name}\n`; });
    }

    msg += `\n☠️ *EL FÚTBOL NOS SALVA* ⚽🔥\n¡Vamos FOM!`;

    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  }

  shareMatchWhatsApp(matchId) {
    const m = this.matches.find(x => x.id === matchId);
    if (!m) return;

    let msg = '';
    if (m.status === 'upcoming') {
      this.openAttendanceModal(matchId);
      this.shareAttendanceWhatsApp();
      return;
    } else {
      const isWin = (m.scoreFOM || 0) > (m.scoreRival || 0);
      const isDraw = (m.scoreFOM || 0) === (m.scoreRival || 0);
      const emoji = isWin ? '🏆 ¡VICTORIA DE FOM!' : (isDraw ? '🤝 EMPATE' : '⚽ RESULTADO FINAL');
      const mvpP = this.players.find(p => p.id === m.mvp);

      msg += `${emoji} ⚽🔥\n\n`;
      msg += `*FUTBOL O MUERTE*  *${m.scoreFOM} - ${m.scoreRival}*  *${m.rival}*\n`;
      msg += `📅 Fecha: ${this.formatDate(m.date)}\n\n`;
      if (m.scorers) msg += `⚽ *Goleadores:* ${m.scorers}\n`;
      if (mvpP) msg += `⭐ *Figura:* ${mvpP.nickname || mvpP.name}\n`;
      if (m.notes) msg += `📝 *Resumen:* ${m.notes}\n`;
      msg += `\n#ElFutbolNosSalva #FutbolOMuerte #FOM ☠️⚽`;
    }

    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  }

  // ==============================================
  // 4. PIZARRA TÁCTICA
  // ==============================================
  populateTacticFormations() {
    const formatSelect = document.getElementById('tacticFormatSelect');
    const formationSelect = document.getElementById('tacticFormationSelect');
    if (!formatSelect || !formationSelect) return;

    formatSelect.value = this.tacticState.format || 'f7';
    const schemes = FORMATION_SCHEMES[this.tacticState.format] || {};
    formationSelect.innerHTML = Object.keys(schemes).map(k => `<option value="${k}">${k}</option>`).join('');
    formationSelect.value = this.tacticState.formation || Object.keys(schemes)[0];
  }

  changeTacticFormat() {
    const format = document.getElementById('tacticFormatSelect').value;
    this.tacticState.format = format;
    const schemes = FORMATION_SCHEMES[format] || {};
    const firstKey = Object.keys(schemes)[0];
    this.tacticState.formation = firstKey;
    this.tacticState.lineup = {};
    this.saveAll();
    this.populateTacticFormations();
    this.renderTactics();
  }

  changeTacticFormation() {
    const formation = document.getElementById('tacticFormationSelect').value;
    this.tacticState.formation = formation;
    this.tacticState.lineup = {};
    this.saveAll();
    this.renderTactics();
  }

  clearTacticLineup() {
    this.tacticState.lineup = {};
    this.saveAll();
    this.renderTactics();
    this.showToast('Pizarra reiniciada');
  }

  renderTactics() {
    const pitchLayer = document.getElementById('pitchSlots');
    const benchContainer = document.getElementById('benchPlayersList');
    if (!pitchLayer || !benchContainer) return;

    const currentFormat = this.tacticState.format || 'f7';
    const currentFormation = this.tacticState.formation || '1-2-3-1';
    const slots = (FORMATION_SCHEMES[currentFormat] && FORMATION_SCHEMES[currentFormat][currentFormation]) || [];

    // Render Slots on Pitch
    pitchLayer.innerHTML = slots.map((slot, idx) => {
      const assignedPlayerId = this.tacticState.lineup[idx];
      const player = assignedPlayerId ? this.players.find(p => p.id === assignedPlayerId) : null;

      return `
        <div class="pitch-player-slot" style="left: ${slot.x}%; top: ${slot.y}%;" onclick="app.handlePitchSlotClick(${idx})">
          <div class="pitch-jersey-badge ${!player ? 'empty-slot' : ''}">
            ${player ? `<img src="${player.photo || 'assets/img/escudo.png'}" class="pitch-jersey-img">` : `+`}
          </div>
          <div class="pitch-player-label">
            ${player ? (player.nickname || player.name) : slot.name}
          </div>
        </div>
      `;
    }).join('');

    // Render Bench Players
    const inFieldIds = Object.values(this.tacticState.lineup);
    benchContainer.innerHTML = this.players.map(p => {
      const isInField = inFieldIds.includes(p.id);
      const isSelected = this.selectedBenchPlayerId === p.id;
      return `
        <div class="bench-player-pill ${isInField ? 'in-field' : ''} ${isSelected ? 'selected' : ''}" onclick="app.selectBenchPlayer('${p.id}')">
          <img src="${p.photo || 'assets/img/escudo.png'}" class="bench-player-img">
          <span class="bench-player-name">${p.nickname || p.name}</span>
          <span class="text-xs text-muted">#${p.number || '-'}</span>
        </div>
      `;
    }).join('');
  }

  selectBenchPlayer(playerId) {
    if (this.selectedBenchPlayerId === playerId) {
      this.selectedBenchPlayerId = null;
    } else {
      this.selectedBenchPlayerId = playerId;
      this.showToast('👉 Ahora toca una posición en la cancha');
    }
    this.renderTactics();
  }

  handlePitchSlotClick(slotIdx) {
    if (this.selectedBenchPlayerId) {
      // Assign selected bench player to this slot
      // If already assigned elsewhere in lineup, remove from that slot
      Object.keys(this.tacticState.lineup).forEach(k => {
        if (this.tacticState.lineup[k] === this.selectedBenchPlayerId) {
          delete this.tacticState.lineup[k];
        }
      });
      this.tacticState.lineup[slotIdx] = this.selectedBenchPlayerId;
      this.selectedBenchPlayerId = null;
      this.saveAll();
      this.renderTactics();
    } else {
      // If clicked on slot with a player, remove them
      if (this.tacticState.lineup[slotIdx]) {
        delete this.tacticState.lineup[slotIdx];
        this.saveAll();
        this.renderTactics();
      } else {
        this.showToast('👆 Primero elegí un jugador del plantel abajo');
      }
    }
  }

  shareTacticWhatsApp() {
    const currentFormation = this.tacticState.formation || '1-2-3-1';
    const slots = (FORMATION_SCHEMES[this.tacticState.format] && FORMATION_SCHEMES[this.tacticState.format][currentFormation]) || [];

    let msg = `📋 *ALINEACIÓN OFICIAL FOM (${currentFormation})* ⚽🔥\n\n`;
    let count = 0;
    slots.forEach((slot, idx) => {
      const pid = this.tacticState.lineup[idx];
      const p = pid ? this.players.find(x => x.id === pid) : null;
      if (p) {
        msg += `🔹 *${slot.name}:* ${p.nickname || p.name} (#${p.number || '-'})\n`;
        count++;
      } else {
        msg += `🔹 *${slot.name}:* _(A confirmar)_\n`;
      }
    });

    // Bench
    const inFieldIds = Object.values(this.tacticState.lineup);
    const bench = this.players.filter(p => !inFieldIds.includes(p.id));
    if (bench.length > 0) {
      msg += `\n🏃‍♂️ *SUPLENTES:*\n`;
      bench.slice(0, 7).forEach(p => {
        msg += `- ${p.nickname || p.name} (#${p.number || '-'})\n`;
      });
    }

    msg += `\n¡A dejar la vida en la cancha! 🛡️⚽`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  }

  // ==============================================
  // 5. GALERÍA & FOTOS
  // ==============================================
  renderGallery() {
    const grid = document.getElementById('galleryGrid');
    if (!grid) return;

    const list = this.gallery.filter(g => this.galleryCat === 'TODAS' || g.category === this.galleryCat);

    if (list.length === 0) {
      grid.innerHTML = `<div style="grid-column: span 2; text-align:center; padding: 40px 10px; color: var(--text-muted);">No hay fotos en esta categoría</div>`;
      return;
    }

    grid.innerHTML = list.map(g => `
      <div class="gallery-card" onclick="app.openLightbox('${g.id}')">
        <img src="${g.url}" alt="${g.title}" loading="lazy">
        <div class="gallery-card-overlay">
          <span class="gallery-card-title">${g.title}</span>
          <span class="gallery-card-date">${this.formatDate(g.date)}</span>
        </div>
      </div>
    `).join('');
  }

  setGalleryCategory(cat) {
    this.galleryCat = cat;
    document.querySelectorAll('.filter-chips-scroll .chip').forEach(c => {
      c.classList.toggle('active', c.dataset.cat === cat);
    });
    this.renderGallery();
  }

  openAddPhotoModal() {
    document.getElementById('gFormTitle').value = '';
    document.getElementById('gFormDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('gFormCategory').value = 'PARTIDOS';
    document.getElementById('gPreviewImg').src = 'assets/img/bandera.png';
    this.tempUploadedGalleryPhoto = null;
    this.openModal('photoFormModal');
  }

  savePhoto(event) {
    event.preventDefault();
    const title = document.getElementById('gFormTitle').value.trim();
    const date = document.getElementById('gFormDate').value;
    const category = document.getElementById('gFormCategory').value;
    const url = this.tempUploadedGalleryPhoto;

    if (!url) {
      this.showToast('⚠️ Por favor selecciona una foto');
      return;
    }

    const newPhoto = {
      id: 'g_' + Date.now(),
      title, date, category, url
    };
    this.gallery.unshift(newPhoto);
    this.saveAll();
    this.renderGallery();
    this.closeModal('photoFormModal');
    this.showToast('✅ Foto guardada en la galería');
  }

  openLightbox(id) {
    const item = this.gallery.find(g => g.id === id);
    if (!item) return;

    this.activeLightboxPhotoId = id;
    document.getElementById('lightboxImg').src = item.url;
    document.getElementById('lightboxTitle').innerText = item.title;
    document.getElementById('lightboxDate').innerText = `${this.formatDate(item.date)} · ${item.category}`;

    this.openModal('lightboxModal');
  }

  deletePhotoFromLightbox() {
    if (!this.activeLightboxPhotoId) return;
    if (!confirm('¿Seguro que deseas eliminar esta foto?')) return;

    this.gallery = this.gallery.filter(g => g.id !== this.activeLightboxPhotoId);
    this.saveAll();
    this.renderGallery();
    this.closeModal('lightboxModal');
    this.showToast('Foto eliminada');
  }

  // ==============================================
  // 6. CAJA & FINANZAS
  // ==============================================
  renderFinances() {
    const totalIncome = this.expenses.filter(e => e.type === 'ingreso').reduce((acc, e) => acc + (Number(e.amount) || 0), 0);
    const totalExpenses = this.expenses.filter(e => e.type === 'gasto').reduce((acc, e) => acc + (Number(e.amount) || 0), 0);
    const balance = totalIncome - totalExpenses;

    const elBal = document.getElementById('treasuryBalance');
    const elInc = document.getElementById('treasuryIncome');
    const elExp = document.getElementById('treasuryExpenses');

    if (elBal) {
      elBal.innerText = `$${balance.toLocaleString('es-AR')}`;
      elBal.style.color = balance >= 0 ? '#fff' : 'var(--danger)';
    }
    if (elInc) elInc.innerText = `$${totalIncome.toLocaleString('es-AR')}`;
    if (elExp) elExp.innerText = `$${totalExpenses.toLocaleString('es-AR')}`;

    const list = document.getElementById('transactionsList');
    if (!list) return;

    if (this.expenses.length === 0) {
      list.innerHTML = `<div style="text-align:center; padding: 20px; color: var(--text-muted);">No hay movimientos registrados</div>`;
      return;
    }

    list.innerHTML = this.expenses.map(e => `
      <div class="transaction-item">
        <div class="tx-info">
          <span class="tx-concept">${e.concept}</span>
          <span class="tx-meta">${this.formatDate(e.date)} ${e.payer ? '· ' + e.payer : ''}</span>
        </div>
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="tx-amount ${e.type}">${e.type === 'ingreso' ? '+' : '-'}$${Number(e.amount).toLocaleString('es-AR')}</span>
          <button class="icon-btn" style="width:28px; height:28px;" onclick="app.deleteExpense('${e.id}')">
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
      </div>
    `).join('');
  }

  toggleVaquitaCalculator() {
    const body = document.getElementById('vaquitaCalcBody');
    if (body) body.classList.toggle('hidden');
  }

  calculateVaquita() {
    const total = Number(document.getElementById('calcTotalAmount').value) || 0;
    const count = Number(document.getElementById('calcPlayersCount').value) || 1;
    const perHead = Math.ceil(total / count);
    document.getElementById('vaquitaPerHead').innerText = `$${perHead.toLocaleString('es-AR')}`;
  }

  shareVaquitaWhatsApp() {
    const total = Number(document.getElementById('calcTotalAmount').value) || 0;
    const count = Number(document.getElementById('calcPlayersCount').value) || 1;
    const perHead = Math.ceil(total / count);

    let msg = `🥩 *COBRO DE CANCHA / ASADO FOM* ⚽🍻\n\n`;
    msg += `💰 *Total a pagar:* $${total.toLocaleString('es-AR')}\n`;
    msg += `👥 *Jugadores:* ${count}\n`;
    msg += `👉 *Cada uno pone:* *$${perHead.toLocaleString('es-AR')}*\n\n`;
    msg += `Por favor transferir o abonar antes del partido. ¡Gracias muchachos!`;

    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
  }

  openAddExpenseModal() {
    document.getElementById('exFormType').value = 'gasto';
    document.getElementById('exFormConcept').value = '';
    document.getElementById('exFormAmount').value = '';
    document.getElementById('exFormDate').value = new Date().toISOString().split('T')[0];
    document.getElementById('exFormPayer').value = '';
    this.openModal('expenseFormModal');
  }

  saveExpense(event) {
    event.preventDefault();
    const type = document.getElementById('exFormType').value;
    const concept = document.getElementById('exFormConcept').value.trim();
    const amount = Number(document.getElementById('exFormAmount').value);
    const date = document.getElementById('exFormDate').value;
    const payer = document.getElementById('exFormPayer').value.trim();

    if (!concept || !amount) return;

    const newEx = {
      id: 'e_' + Date.now(),
      type, concept, amount, date, payer
    };
    this.expenses.unshift(newEx);
    this.saveAll();
    this.renderFinances();
    this.closeModal('expenseFormModal');
    this.showToast('✅ Movimiento registrado');
  }

  deleteExpense(id) {
    if (!confirm('¿Eliminar este registro?')) return;
    this.expenses = this.expenses.filter(e => e.id !== id);
    this.saveAll();
    this.renderFinances();
    this.showToast('Registro eliminado');
  }

  // ==============================================
  // PHOTO UPLOADER & IMAGE COMPRESSION (CANVAS)
  // ==============================================
  handlePhotoUpload(event, target) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        // Compress image using canvas (max 800px)
        const canvas = document.createElement('canvas');
        const maxDim = target === 'player' ? 500 : 900;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxDim) {
            height = Math.round((height * maxDim) / width);
            width = maxDim;
          }
        } else {
          if (height > maxDim) {
            width = Math.round((width * maxDim) / height);
            height = maxDim;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL('image/jpeg', 0.82);

        if (target === 'player') {
          this.tempUploadedPlayerPhoto = dataUrl;
          document.getElementById('pPreviewImg').src = dataUrl;
        } else if (target === 'gallery') {
          this.tempUploadedGalleryPhoto = dataUrl;
          document.getElementById('gPreviewImg').src = dataUrl;
        }
      };
      img.src = e.target.result;
    };
    reader.readAsDataURL(file);
  }

  // ==============================================
  // SETTINGS & BACKUP (EXPORT / IMPORT)
  // ==============================================
  openSettingsModal() {
    this.openModal('settingsModal');
  }

  exportDatabase() {
    const backupData = {
      appName: 'FUTBOL_O_MUERTE_APP',
      version: '1.0',
      exportedAt: new Date().toISOString(),
      players: this.players,
      matches: this.matches,
      gallery: this.gallery,
      expenses: this.expenses,
      tactics: this.tacticState
    };

    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FOM_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    this.showToast('💾 Respaldo descargado');
  }

  importDatabase(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.players && Array.isArray(data.players)) {
          this.players = data.players;
          if (data.matches) this.matches = data.matches;
          if (data.gallery) this.gallery = data.gallery;
          if (data.expenses) this.expenses = data.expenses;
          if (data.tactics) this.tacticState = data.tactics;

          this.saveAll();
          this.renderAll();
          this.closeModal('settingsModal');
          this.showToast('✅ Datos importados correctamente');
        } else {
          alert('El archivo no tiene el formato correcto de la App FOM.');
        }
      } catch (err) {
        alert('Error al leer el archivo JSON: ' + err.message);
      }
    };
    reader.readAsText(file);
  }

  resetToDefaults() {
    if (!confirm('¿Restaurar los datos originales del equipo? Se restablecerá el plantel y partidos iniciales.')) return;
    this.players = JSON.parse(JSON.stringify(INITIAL_PLAYERS));
    this.matches = JSON.parse(JSON.stringify(INITIAL_MATCHES));
    this.gallery = JSON.parse(JSON.stringify(INITIAL_GALLERY));
    this.expenses = JSON.parse(JSON.stringify(INITIAL_EXPENSES));
    this.tacticState = { format: 'f7', formation: '1-2-3-1', lineup: {} };
    this.saveAll();
    this.renderAll();
    this.closeModal('settingsModal');
    this.showToast('Plantel inicial restaurado');
  }

  shareApp() {
    if (navigator.share) {
      navigator.share({
        title: 'FÚTBOL O MUERTE - App Oficial',
        text: '¡Entrá a la app de FOM para ver el plantel, fixture y fotos del equipo!',
        url: window.location.href
      }).catch(() => {});
    } else {
      const msg = `⚽ ¡Instalá la App Oficial de *FÚTBOL O MUERTE*! ⚽\nMirá el plantel, próximos partidos, pizarra y fotos acá:\n${window.location.href}`;
      window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank');
    }
  }

  // ==============================================
  // HELPERS
  // ==============================================
  openModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.add('active');
  }

  closeModal(id) {
    const m = document.getElementById(id);
    if (m) m.classList.remove('active');
  }

  showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerText = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      setTimeout(() => toast.remove(), 250);
    }, 2400);
  }

  formatDate(dateStr) {
    if (!dateStr) return '';
    const parts = dateStr.split('-');
    if (parts.length === 3) {
      return `${parts[2]}/${parts[1]}/${parts[0]}`;
    }
    return dateStr;
  }
}

// Instantiate and expose globally
const app = new FOMApp();
window.app = app;
