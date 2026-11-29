// =============================================
//  NEXUS GAMES — JAVASCRIPT PRINCIPAL (corregido)
//  - Un solo sistema de idioma (Google Translate)
//  - Favoritos que se guardan (localStorage)
//  - Conteos y estadísticas calculados con los datos
//  - Búsqueda segura y sin acentos
// =============================================

/* ============================================
   1. DATOS DE LOS JUEGOS (fuente única)
   Para agregar un juego, solo añade un objeto aquí.
   ============================================ */
const GAMES_DATA = [
  { id: 1, title: 'Fortnite', genre: 'Battle Royale', price: 'Gratis', platforms: ['pc', 'mobile', 'console'], category: 'shooter', rating: 4.5, players: '4.2M', year: 2017, thumb: 'img/fornite/fortnite1.jpg', logo: 'img/fornite/fortnite-logo-png_seeklogo-330839.png', screenshots: ['img/fornite/fortnite1.jpg', 'img/fornite/fortnite2.jpg', 'img/fornite/fortnite3.jpg'], trending: true, badge: 'free', description: 'El battle royale más popular del mundo con construcción y eliminaciones épicas.' },
  { id: 2, title: 'Minecraft', genre: 'Mundo Abierto', price: '$26.99', platforms: ['pc', 'mobile', 'console'], category: 'open-world', rating: 4.9, players: '3.8M', year: 2011, thumb: 'img/minecraft/minecraft1.jpg', logo: 'img/minecraft/logo.jpg', screenshots: ['img/minecraft/minecraft1.jpg', 'img/minecraft/minecraft2.jpg', 'img/minecraft/minecraft3.jpg'], trending: true, badge: 'trending', description: 'Construye, sobrevive y explora en un mundo infinito de bloques.' },
  { id: 3, title: 'Call of Duty: MW3', genre: 'Shooter', price: '$69.99', platforms: ['pc', 'console'], category: 'shooter', rating: 4.3, players: '3.1M', year: 2023, thumb: 'img/call of duty modern warfare/cod1.jpeg', logo: 'img/call of duty modern warfare/cod logo.jpeg', screenshots: ['img/call of duty modern warfare/cod1.jpeg', 'img/call of duty modern warfare/cod2.jpeg', 'img/call of duty modern warfare/cod3.jpg'], trending: false, badge: 'hot', description: 'El shooter militar más realista con multijugador competitivo.' },
  { id: 4, title: 'FIFA 25', genre: 'Deportes', price: '$59.99', platforms: ['pc', 'console', 'mobile'], category: 'sports', rating: 4.2, players: '2.9M', year: 2024, thumb: 'img/fifa25/fifa1.jpg', logo: 'img/fifa25/logo.jpg', screenshots: ['img/fifa25/fifa1.jpg', 'img/fifa25/fifa2.jpg', 'img/fifa25/fifa3.jpg'], trending: true, badge: 'new', description: 'El fútbol más realista con licencias oficiales y modos únicos.' },
  { id: 5, title: 'GTA V', genre: 'Mundo Abierto', price: '$29.99', platforms: ['pc', 'console'], category: 'open-world', rating: 4.8, players: '2.7M', year: 2013, thumb: 'img/gtav/gta1.jpg', logo: 'img/gtav/gta logo.jpg', screenshots: ['img/gtav/gta1.jpg', 'img/gtav/gta2.png', 'img/gtav/gta3.jpg'], trending: false, badge: 'trending', description: 'El mundo abierto más detallado de la historia del gaming.' },
  { id: 6, title: 'Apex Legends', genre: 'Battle Royale', price: 'Gratis', platforms: ['pc', 'console'], category: 'shooter', rating: 4.4, players: '2.5M', year: 2019, thumb: 'img/apexleyens/apex1.jpg', logo: 'img/apexleyens/apexlogo.jpg', screenshots: ['img/apexleyens/apex1.jpg', 'img/apexleyens/apex2.jpg', 'img/apexleyens/apex3.jpg'], trending: true, badge: 'free', description: 'Battle royale de héroes con habilidades únicas y acción frenética.' },
  { id: 7, title: 'League of Legends', genre: 'Estrategia', price: 'Gratis', platforms: ['pc'], category: 'strategy', rating: 4.5, players: '2.4M', year: 2009, thumb: 'img/leage of leyens/leage1.jpg', logo: 'img/leage of leyens/logo leage of leyens.jpg', screenshots: ['img/leage of leyens/leage1.jpg', 'img/leage of leyens/League2.jpg', 'img/leage of leyens/leage3.jpg'], trending: false, badge: 'free', description: 'El MOBA más jugado del mundo con más de 160 campeones.' },
  { id: 8, title: 'Among Us', genre: 'Casual', price: 'Gratis', platforms: ['pc', 'mobile'], category: 'casual', rating: 4.0, players: '1.8M', year: 2018, thumb: 'img/among us/among1.jpeg', logo: 'img/among us/among logo.jpg', screenshots: ['img/among us/among1.jpeg', 'img/among us/among2.jpeg', 'img/among us/among3.jpg'], trending: false, badge: 'free', description: 'Descubre al impostor antes de que te elimine a ti.' },
  { id: 9, title: 'Left 4 Dead 2', genre: 'Zombies', price: '$9.99', platforms: ['pc'], category: 'zombies', rating: 4.7, players: '1.6M', year: 2009, thumb: 'img/left for dead 2/left1.jpg', logo: 'img/left for dead 2/left logo.jpg', screenshots: ['img/left for dead 2/left1.jpg', 'img/left for dead 2/left2.jpg', 'img/left for dead 2/left3.jpg'], trending: false, badge: '', description: 'Survival cooperativo clásico contra hordas de infectados.' },
  { id: 10, title: 'Roblox', genre: 'Casual', price: 'Gratis', platforms: ['pc', 'mobile', 'console'], category: 'casual', rating: 4.1, players: '2.1M', year: 2006, thumb: 'img/roblox/roblox1.jpg', logo: 'img/roblox/roblox logo.jpg', screenshots: ['img/roblox/roblox1.jpg', 'img/roblox/roblox2.jpg', 'img/roblox/roblox3.jpg'], trending: true, badge: 'free', description: 'Plataforma de juegos creados por usuarios con millones de mundos.' },
  { id: 11, title: 'Valorant', genre: 'Shooter', price: 'Gratis', platforms: ['pc'], category: 'shooter', rating: 4.6, players: '2.3M', year: 2020, thumb: 'img/valorant/valorant1.jpg', logo: 'img/valorant/d0db663bf28844dcbd744935cdd8c71083e0031c-5600x3150.jpg', screenshots: ['img/valorant/valorant1.jpg', 'img/valorant/valorant2.jpg', 'img/valorant/valorant3.jpg'], trending: true, badge: 'free', description: 'Tactical shooter con agentes con habilidades únicas.' },
  { id: 12, title: 'Clash Royale', genre: 'Estrategia', price: 'Gratis', platforms: ['mobile'], category: 'strategy', rating: 4.3, players: '1.4M', year: 2016, thumb: 'img/clash royale/clash1.jpg', logo: 'img/clash royale/clash logo.jpg', screenshots: ['img/clash royale/clash1.jpg', 'img/clash royale/clash2.jpg', 'img/clash royale/clash3.jpeg'], trending: false, badge: 'free', description: 'Combates de cartas en tiempo real con tropas de Clash of Clans.' },
  { id: 13, title: 'The Last of Us', genre: 'Aventura', price: '$59.99', platforms: ['console', 'pc'], category: 'open-world', rating: 4.9, players: '1.1M', year: 2013, thumb: 'img/the last of us/last1.jpeg', logo: 'img/the last of us/last logo.jpeg', screenshots: ['img/the last of us/last1.jpeg', 'img/the last of us/last2.jpg', 'img/the last of us/last3.jpg'], trending: false, badge: '', description: 'Historia post-apocalíptica con zombies y supervivencia emocional.' },
  { id: 14, title: 'Free Fire', genre: 'Battle Royale', price: 'Gratis', platforms: ['mobile'], category: 'shooter', rating: 4.2, players: '3.5M', year: 2017, thumb: 'img/free fire/freefire1.jpg', logo: 'img/free fire/logo.png', screenshots: ['img/free fire/freefire1.jpg', 'img/free fire/freefire2.jpg', 'img/free fire/freefire3.jpg'], trending: true, badge: 'trending', description: 'El battle royale móvil más jugado de Latinoamérica.' },
  { id: 15, title: 'Dota 2', genre: 'Estrategia', price: 'Gratis', platforms: ['pc'], category: 'strategy', rating: 4.4, players: '1.9M', year: 2013, thumb: 'img/dota2/dota1.jpg', logo: 'img/dota2/dotalogo.jpeg', screenshots: ['img/dota2/dota1.jpg', 'img/dota2/dota2.jpeg', 'img/dota2/dota3.jpg'], trending: false, badge: 'free', description: 'El MOBA más complejo y competitivo del mercado.' },
  { id: 16, title: 'PUBG Mobile', genre: 'Battle Royale', price: 'Gratis', platforms: ['mobile'], category: 'shooter', rating: 4.3, players: '2.0M', year: 2018, thumb: 'img/pug mobile/pub1.jpg', logo: 'img/pug mobile/pub logo.jpg', screenshots: ['img/pug mobile/pub1.jpg', 'img/pug mobile/pub2.jpg', 'img/pug mobile/pub3.jpg'], trending: true, badge: 'free', description: 'El battle royale clásico ahora disponible en tu móvil.' },
];

// Ranking de El Salvador (ids de GAMES_DATA). Index usa los primeros 5.
const SV_GAMES = [14, 1, 4, 10, 7, 2, 11, 6, 16, 12];

/* ============================================
   2. FUNCIONES AUXILIARES
   ============================================ */

// Busca un juego por id
function getGameById(id) {
  return GAMES_DATA.find(g => g.id === id);
}

// ¿El juego es gratis?
function isFree(game) {
  return game.price === 'Gratis';
}

// Evita que el texto escrito por el usuario inyecte HTML (seguridad)
function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

// Minúsculas y sin acentos: "Estrategía" == "estrategia"
function normalizeText(str) {
  return String(str).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/* ============================================
   3. FAVORITOS (se guardan en el navegador)
   ============================================ */
const FAV_KEY = 'nexusFavs';

function getFavs() {
  try {
    const saved = JSON.parse(localStorage.getItem(FAV_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (e) {
    return [];
  }
}

function saveFavs(list) {
  try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch (e) { /* sin almacenamiento */ }
}

function isFav(id) {
  return getFavs().includes(id);
}

// Agrega o quita un favorito. Devuelve true si quedó como favorito.
function toggleFav(id) {
  const favs = getFavs();
  const index = favs.indexOf(id);
  if (index >= 0) favs.splice(index, 1); else favs.push(id);
  saveFavs(favs);
  // Avisa a las páginas por si necesitan volver a dibujar la lista
  document.dispatchEvent(new CustomEvent('favs:changed'));
  return index < 0;
}

// Un solo "escuchador" para todos los corazones (también los creados después)
function initFavorites() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.card-fav');
    if (!btn) return;
    e.preventDefault();      // evita abrir el juego al tocar el corazón
    e.stopPropagation();
    const nowFav = toggleFav(Number(btn.dataset.favId));
    btn.classList.toggle('active', nowFav);
    btn.textContent = nowFav ? '♥' : '♡';
  });
}

/* ============================================
   4. IDIOMA ES / EN (solo Google Translate)
   La elección se guarda en una cookie, así
   se mantiene al cambiar de página.
   ============================================ */
const LANG_COOKIE = 'googtrans';

function isEnglish() {
  return /(?:^|;\s*)googtrans=\/es\/en/.test(document.cookie);
}

function setLanguageCookie(lang) {
  const host = location.hostname;
  if (lang === 'en') {
    document.cookie = `${LANG_COOKIE}=/es/en; path=/`;
    document.cookie = `${LANG_COOKIE}=/es/en; path=/; domain=${host}`;
  } else {
    // Para volver a español se borra la cookie
    const past = 'expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = `${LANG_COOKIE}=; ${past}; path=/`;
    document.cookie = `${LANG_COOKIE}=; ${past}; path=/; domain=${host}`;
    document.cookie = `${LANG_COOKIE}=; ${past}; path=/; domain=.${host}`;
  }
}

// Carga Google Translate solo cuando se necesita (modo inglés)
function loadGoogleTranslate() {
  // Contenedor oculto que pide el widget
  if (!document.getElementById('google_translate_element')) {
    const box = document.createElement('div');
    box.id = 'google_translate_element';
    box.style.display = 'none';
    document.body.appendChild(box);
  }

  // Oculta la barra superior que Google agrega (sin bucles ni temporizadores)
  const style = document.createElement('style');
  style.textContent = `
    .goog-te-banner-frame, .VIpgJd-ZVi9od-ORHb-OEVmcd { display: none !important; }
    body { top: 0 !important; }
    #goog-gt-tt, .goog-tooltip { display: none !important; }
    .goog-text-highlight { background: none !important; box-shadow: none !important; }`;
  document.head.appendChild(style);

  window.googleTranslateElementInit = function () {
    new google.translate.TranslateElement(
      { pageLanguage: 'es', includedLanguages: 'en', autoDisplay: false },
      'google_translate_element'
    );
  };

  const script = document.createElement('script');
  script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
  document.head.appendChild(script);
}

function initLanguageToggle() {
  const btn = document.getElementById('langToggle');
  if (!btn) return;

  const english = isEnglish();
  btn.textContent = english ? 'ES' : 'EN';
  btn.title = english ? 'Cambiar a español' : 'Switch to English';
  btn.classList.add('notranslate');

  if (english) loadGoogleTranslate();

  // Al hacer clic: guarda la elección y recarga la página
  btn.addEventListener('click', () => {
    setLanguageCookie(english ? 'es' : 'en');
    location.reload();
  });
}

/* ============================================
   5. TARJETAS Y SECCIONES
   ============================================ */
function buildCard(g) {
  const badges = {
    free: { css: 'badge-free', text: 'Gratis' },
    trending: { css: 'badge-trending', text: '🔥 Trending' },
    new: { css: 'badge-new', text: '✨ Nuevo' },
    hot: { css: 'badge-hot', text: '🔥 Hot' }
  };
  const badge = badges[g.badge];
  const badgeHtml = badge ? `<span class="badge ${badge.css}">${badge.text}</span>` : '';
  const fav = isFav(g.id);

  return `
    <a href="juego.html?id=${g.id}" class="game-card" style="text-decoration:none;color:inherit">
      <div class="card-thumb">
        <img src="${g.thumb}" alt="${g.title}" loading="lazy" onerror="this.src='https://picsum.photos/seed/${g.id}x/300/400'">
        <div class="card-badges">${badgeHtml}</div>
        <button class="card-fav ${fav ? 'active' : ''}" data-fav-id="${g.id}" title="Favorito" aria-label="Agregar a favoritos">${fav ? '♥' : '♡'}</button>
        <div class="card-rating">★ ${g.rating}</div>
      </div>
      <div class="card-body">
        <div class="card-genre">${g.genre}</div>
        <div class="card-title notranslate" translate="no">${g.title}</div>
        <div class="card-meta">
          <div class="card-platforms">
            ${g.platforms.includes('pc') ? '<div class="platform-icon" title="PC">🖥</div>' : ''}
            ${g.platforms.includes('mobile') ? '<div class="platform-icon" title="Móvil">📱</div>' : ''}
            ${g.platforms.includes('console') ? '<div class="platform-icon" title="Consola">🎮</div>' : ''}
          </div>
          <div class="card-price ${isFree(g) ? 'free' : ''}">${g.price}</div>
        </div>
      </div>
    </a>`;
}

// Secciones de la página de inicio (solo se dibujan si existen en la página)
function renderIndexSections() {
  // Más jugados del mundo
  const topIds = [1, 2, 11, 14, 5, 6, 4, 10];
  const topGames = document.getElementById('topGames');
  if (topGames) {
    topGames.innerHTML = topIds.map(getGameById).filter(Boolean).map(buildCard).join('');
  }

  // Populares en El Salvador (los 5 primeros de SV_GAMES)
  const svGames = document.getElementById('svGames');
  if (svGames) {
    svGames.innerHTML = SV_GAMES.slice(0, 5).map((id, i) => {
      const g = getGameById(id);
      if (!g) return '';
      return `
        <a href="juego.html?id=${g.id}" class="rank-item" style="text-decoration:none;color:inherit">
          <div class="rank-num">${i + 1}</div>
          <img class="rank-img" src="${g.thumb}" alt="${g.title}" onerror="this.src='https://picsum.photos/seed/${g.id}x/52/52'">
          <div class="rank-info">
            <div class="rank-name notranslate" translate="no">${g.title}</div>
            <div class="rank-genre">${g.genre}</div>
          </div>
          <div class="rank-players">👥 ${g.players} <span class="trend-up">↑</span></div>
        </a>`;
    }).join('');
  }

  // Juegos gratis (máximo 8)
  const freeGames = document.getElementById('freeGames');
  if (freeGames) {
    freeGames.innerHTML = GAMES_DATA.filter(isFree).slice(0, 8).map(buildCard).join('');
  }
}

// Cantidad de juegos por categoría, calculada con los datos reales
function renderCategoryCounts() {
  document.querySelectorAll('[data-cat]').forEach(card => {
    const total = GAMES_DATA.filter(g => g.category === card.dataset.cat).length;
    const label = card.querySelector('.cat-count');
    if (label) label.textContent = `${total} ${total === 1 ? 'juego' : 'juegos'}`;
  });
}

/* ============================================
   6. COMPONENTES DE LA INTERFAZ
   ============================================ */

// ---- Slider principal ----
function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;

  let current = 0;
  let timer;

  function goTo(idx) {
    slides[current].classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (idx + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current]?.classList.add('active');
  }

  function stop() { clearInterval(timer); }
  function start() { stop(); timer = setInterval(() => goTo(current + 1), 5000); }

  dots.forEach((d, i) => d.addEventListener('click', () => { goTo(i); start(); }));

  // Se pausa cuando el mouse está encima para poder leer
  const hero = document.querySelector('.hero');
  hero?.addEventListener('mouseenter', stop);
  hero?.addEventListener('mouseleave', start);

  start();
}

// ---- Menú hamburguesa ----
function initHamburger() {
  const btn = document.querySelector('.hamburger');
  const nav = document.querySelector('.nav');
  if (!btn || !nav) return;

  btn.addEventListener('click', () => {
    nav.classList.toggle('open');
    btn.classList.toggle('open');
  });

  // Al elegir una opción en el celular, el menú se cierra
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    btn.classList.remove('open');
  }));
}

// ---- Buscador ----
function initSearch() {
  const header = document.querySelector('.header-search input');
  const overlay = document.getElementById('searchOverlay');
  const closeBtn = document.getElementById('searchClose');
  const bigInput = document.getElementById('searchBig');
  const results = document.getElementById('searchResults');
  if (!overlay) return;

  function openOverlay() {
    overlay.classList.add('open');
    setTimeout(() => bigInput?.focus(), 50);
  }

  function closeOverlay() {
    overlay.classList.remove('open');
    if (header) header.value = '';
    if (bigInput) bigInput.value = '';
    if (results) results.innerHTML = '';
  }

  header?.addEventListener('focus', openOverlay);
  document.querySelector('.header-search')?.addEventListener('click', openOverlay);
  document.querySelectorAll('[data-open-search]').forEach(b => b.addEventListener('click', openOverlay));
  closeBtn?.addEventListener('click', closeOverlay);

  // Clic en el fondo oscuro cierra el buscador
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeOverlay(); });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeOverlay();
    // Atajo: la tecla "/" abre el buscador (si no estás escribiendo)
    const typing = /input|textarea|select/i.test(document.activeElement?.tagName || '');
    if (e.key === '/' && !typing) { e.preventDefault(); openOverlay(); }
  });

  // Enter abre el primer resultado
  bigInput?.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter') return;
    const first = results?.querySelector('a');
    if (first) window.location.href = first.href;
  });

  bigInput?.addEventListener('input', () => {
    if (!results) return;
    const raw = bigInput.value.trim();
    const q = normalizeText(raw);
    if (q.length < 2) { results.innerHTML = ''; return; }

    // Busca en título, género, categoría y precio (sin importar acentos)
    const matches = GAMES_DATA.filter(g =>
      normalizeText(`${g.title} ${g.genre} ${g.category} ${g.price}`).includes(q)
    ).slice(0, 6);

    results.innerHTML = matches.length
      ? matches.map(g => `
          <a href="juego.html?id=${g.id}" class="rank-item" style="text-decoration:none">
            <img class="rank-img" src="${g.thumb}" alt="${g.title}" onerror="this.src='https://picsum.photos/seed/${g.id}x/52/52'">
            <div class="rank-info">
              <div class="rank-name notranslate" translate="no">${g.title}</div>
              <div class="rank-genre">${g.genre}</div>
            </div>
            <span class="tag">${g.price}</span>
          </a>`).join('')
      : `<p style="color:var(--text-muted);text-align:center;padding:24px">No se encontraron resultados para "<strong style="color:var(--text-primary)">${escapeHtml(raw)}</strong>"</p>`;
  });
}

// ---- Animación al hacer scroll ----
function initScrollAnimations() {
  const els = document.querySelectorAll('.game-card, .category-card, .rank-item, .big-rank-item');
  if (!('IntersectionObserver' in window)) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.animationDelay = `${i * 0.05}s`;
        entry.target.classList.add('animate-fadeInUp');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  els.forEach(el => io.observe(el));
}

/* ============================================
   7. INICIO (se ejecuta una sola vez por página)
   ============================================ */
document.addEventListener('DOMContentLoaded', () => {
  initLanguageToggle();
  initHamburger();
  initFavorites();
  initSearch();
  initHeroSlider();
  renderIndexSections();
  renderCategoryCounts();
  setTimeout(initScrollAnimations, 300);

  // Marca el enlace del menú de la página actual
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
});