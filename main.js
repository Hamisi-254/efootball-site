/* =====================================================
   eFOOTBALL™ 2027 — OFFICIAL WEBSITE JAVASCRIPT
   KONAMI Digital Entertainment
   ===================================================== */

'use strict';

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  const nb = document.getElementById('navbar');
  if (nb) nb.style.background = window.scrollY > 60
    ? 'rgba(10,10,15,0.98)'
    : 'rgba(10,10,15,0.95)';
});

// ===== TOAST =====
function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = `toast ${type} show`;
  setTimeout(() => t.classList.remove('show'), 3500);
}

// ===== STAT COUNTER ANIMATION =====
function animateCounters() {
  document.querySelectorAll('.stat-num').forEach(el => {
    const target = parseInt(el.dataset.target || el.textContent);
    if (!target) return;
    let count = 0;
    const duration = 1800;
    const steps = 60;
    const inc = target / steps;
    const timer = setInterval(() => {
      count += inc;
      if (count >= target) {
        el.textContent = target.toLocaleString();
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(count).toLocaleString();
      }
    }, duration / steps);
  });
}

// Trigger counters when stats bar is visible
const statsBar = document.querySelector('.stats-bar');
if (statsBar) {
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      animateCounters();
      obs.disconnect();
    }
  }, { threshold: 0.3 });
  obs.observe(statsBar);
}

// ===== PARTICLES =====
function createParticles() {
  const container = document.getElementById('particles');
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 4 + 1;
    p.style.cssText = `
      width: ${size}px; height: ${size}px;
      left: ${Math.random() * 100}%;
      animation-duration: ${Math.random() * 10 + 8}s;
      animation-delay: ${Math.random() * 10}s;
      opacity: ${Math.random() * 0.4 + 0.1};
      background: ${Math.random() > 0.5 ? '#ff4500' : '#00e5ff'};
    `;
    container.appendChild(p);
  }
}
createParticles();

// ===== SCROLL-TO-TOP BUTTON =====
const scrollBtn = document.createElement('button');
scrollBtn.id = 'scrollTop';
scrollBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
document.body.appendChild(scrollBtn);
scrollBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
window.addEventListener('scroll', () => {
  scrollBtn.style.opacity = window.scrollY > 400 ? '1' : '0';
});

// ===== SCROLL REVEAL =====
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.style.opacity = '1';
      e.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.new-card, .fbg-card, .plat-card, .mode-card, .news-card, .edition-card, .sysreq-card, .club-card, .mode-detail-card, .nfg-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  revealObs.observe(el);
});

// ===== PLAYER TRACK SLIDER =====
let trackOffset = 0;
const cardWidth = 200;

function slideTrack(dir) {
  const track = document.getElementById('playersTrack');
  if (!track) return;
  const cards = track.querySelectorAll('.player-card');
  const max = (cards.length - 3) * cardWidth;
  trackOffset += dir * cardWidth;
  trackOffset = Math.max(0, Math.min(trackOffset, max));
  track.style.transform = `translateX(-${trackOffset}px)`;
}

// ===== TRAILER MODAL =====
function openTrailer() {
  document.getElementById('trailerModal')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeTrailer() {
  document.getElementById('trailerModal')?.classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('trailerModal')?.addEventListener('click', function(e) {
  if (e.target === this) closeTrailer();
});

// ===== NEWSLETTER =====
function nlSubmit(e) {
  e.preventDefault();
  const email = e.target.querySelector('input[type="email"]').value;
  showToast(`✅ Subscribed! Updates coming to ${email}`, 'success');
  e.target.reset();
}

// ===== TEAMS PAGE FILTER =====
let currentLeague = 'all';

function setLeague(region, btn) {
  currentLeague = region;
  document.querySelectorAll('.tf-tab').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  filterTeams();
}

function filterTeams() {
  const q = (document.getElementById('teamSearch')?.value || '').toLowerCase();
  let anyVisible = false;

  document.querySelectorAll('.league-block').forEach(block => {
    const regions = block.dataset.region || '';
    const matchRegion = currentLeague === 'all' || regions.includes(currentLeague);

    // Filter clubs inside
    let clubVisible = 0;
    block.querySelectorAll('.club-card').forEach(card => {
      const name = (card.dataset.name || '').toLowerCase();
      const show = matchRegion && (!q || name.includes(q) || block.querySelector('h3')?.textContent.toLowerCase().includes(q));
      card.style.display = show ? '' : 'none';
      if (show) clubVisible++;
    });

    const show = matchRegion && (q === '' || clubVisible > 0 || block.querySelector('h3')?.textContent.toLowerCase().includes(q));
    block.style.display = show ? '' : 'none';
    if (show) anyVisible = true;
  });

  const noRes = document.getElementById('noTeamResults');
  if (noRes) noRes.style.display = anyVisible ? 'none' : 'block';
}

// ===== NEWS FILTER =====
function filterNews(cat, btn) {
  document.querySelectorAll('.nf-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  document.querySelectorAll('.nfg-card').forEach(card => {
    card.style.display = (cat === 'all' || card.dataset.cat === cat) ? '' : 'none';
  });
  showToast(`Showing: ${cat === 'all' ? 'All news' : cat.charAt(0).toUpperCase() + cat.slice(1) + ' news'}`, '');
}

function loadMoreNews(btn) {
  btn.textContent = 'Loading…';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = '✅ All articles loaded';
    showToast('All articles have been loaded', 'success');
  }, 1500);
}

function openArticle(e, title) {
  e.preventDefault();
  const content = {
    'AI Engine v5.0': 'The Adaptive AI Engine v5.0 represents a fundamental reimagining of how eFootball simulates football intelligence. Using a 3-layer neural decision framework, each CPU-controlled player independently evaluates 240+ contextual variables every frame — including ball position, teammate proximity, scoring probability, fatigue, and tactical instructions. The result is a CPU opponent that genuinely adapts to your playstyle, mid-match. If you consistently score with through balls, the CPU will close down your channels. If you rely on set pieces, they will assign man-markers. This is real football intelligence.',
    'Master League Returns': 'Master League in eFootball 2027 is the culmination of 20 years of career mode development. For the first time, players experience narrative-driven storylines based on their in-game decisions. Sign a legendary player and the press reacts. Win the league with a small club and sponsorship offers flood in. Lose five in a row and the board calls a crisis meeting. The transfer engine uses real-world salary data, agent negotiations, and player loyalty systems — making every transfer feel consequential.',
    'African Leagues': 'KONAMI has signed a landmark licensing agreement with the Confederation of African Football (CAF). eFootball 2027 now includes the CAF Champions League, AFCON qualification rounds, the Egyptian Premier League, Kenyan Premier League, South African Premier Soccer League, Moroccan Botola Pro, Tanzanian Premier League, and the Tunisian Ligue Professionnelle 1. Over 80 clubs are fully licensed with authentic kits, crests, and player likenesses.',
    'Dream Team Season 1': 'Season 1 brings 500 new Legend and Iconic Moment cards. Highlights include a Prime Ronaldinho 99-rated icon, a 2027 Ballon d\'Or special card, AFCON Heroes collection featuring African legends, and a weekly Iconic Moments series tied to real match results. The new Icon Exchange market lets players trade duplicates for targeted cards, eliminating the frustration of repeated pack openings.',
    'World Championship 2027': 'The eFootball World Championship 2027 offers a $5,000,000 prize pool — the largest in eFootball history. Qualifiers run from January to April 2027 across all platforms. Regional champions from Europe, Americas, Asia, Africa, and Oceania will compete at the Grand Finals in Tokyo in June 2027. KONAMI has partnered with 40 professional clubs to run affiliated academies, feeding talent into the competitive scene.',
    'Dev Blog #12': 'Our facial scanning process uses a proprietary 128-camera photogrammetry dome. Players spend 20 minutes inside the rig while every angle of their face is captured at 8K resolution. AI facial reconstruction then rebuilds the mesh in real-time 3D, while a trained neural style transfer engine applies correct skin tone, eye colour, and micro-expression data. 500 players have been scanned for Season 1, with an additional 300 planned for mid-season updates.',
    '128 Stadiums': '128 officially licensed stadiums bring every major footballing arena to life. New additions for 2027 include the Mohammed Bin Zayed Stadium (Abu Dhabi), FNB Stadium (Johannesburg), Stade Mohammed V (Casablanca), Cairo International Stadium, the new National Stadium of Kenya, and 12 other African venues. Each stadium features dynamic day/night cycles, 3D crowd audio, and weather-reactive pitch surfaces.',
    'Haaland Challenge': 'The Haaland Golden Boot Weekly Challenge runs until November 30, 2026. Score 5 goals with Erling Haaland in a single Dream Team match on any difficulty. Rewards: Haaland Gold Iconic Card (96 rated), 500 eFootball Coins, and the exclusive \'Hat-Trick Hero\' goal celebration animation. Up to 3 completions per account. Cross-platform progress tracking enabled.',
  };
  const modal = document.getElementById('articleModal');
  if (!modal) return;
  document.getElementById('articleTitle').textContent = title;
  document.getElementById('articleContent').textContent = content[title] || 'Full article coming soon. Stay tuned to the official eFootball 2027 news channel.';
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeArticleModal() {
  document.getElementById('articleModal')?.classList.remove('open');
  document.body.style.overflow = '';
}
document.getElementById('articleModal')?.addEventListener('click', function(e) {
  if (e.target === this) closeArticleModal();
});

// ===== DOWNLOAD PAGE =====
function startDownload(e, platform) {
  e.preventDefault();
  const modal = document.getElementById('dlModal');
  if (!modal) return;
  document.getElementById('dlPlatformName').textContent = platform;
  document.getElementById('dlStatus').textContent = 'Connecting to KONAMI servers…';
  document.getElementById('dlBar').style.width = '0%';
  document.getElementById('dlCloseBtn').disabled = true;
  modal.classList.add('open');
  document.body.style.overflow = 'hidden';

  const steps = [
    [500, '15%', 'Verifying platform compatibility…'],
    [1200, '35%', 'Preparing download package…'],
    [2000, '62%', 'Downloading eFootball™ 2027 launcher…'],
    [3000, '85%', 'Finalising installation files…'],
    [4000, '100%', '✅ Ready! Redirecting to store…'],
  ];

  steps.forEach(([delay, width, text]) => {
    setTimeout(() => {
      document.getElementById('dlBar').style.width = width;
      document.getElementById('dlStatus').textContent = text;
      if (width === '100%') {
        document.getElementById('dlCloseBtn').disabled = false;
        showToast(`🎮 Redirecting to ${platform} store…`, 'fire');
      }
    }, delay);
  });
}

function closeDlModal() {
  document.getElementById('dlModal')?.classList.remove('open');
  document.body.style.overflow = '';
}

function selectEdition(name) {
  if (name === 'Free') {
    document.getElementById('dlModal') ? (document.getElementById('dlPlatformName').textContent = 'Free Edition', startDownload({ preventDefault: () => {} }, 'Free Edition'), document.getElementById('dlModal').classList.add('open'), document.body.style.overflow = 'hidden') : showToast('Redirecting to download…', 'fire');
    return;
  }
  showToast(`✅ ${name} selected! Redirecting to checkout…`, 'success');
  setTimeout(() => showToast('💳 Secure checkout powered by KONAMI Store', 'fire'), 2000);
}

// ===== KEYBOARD SHORTCUTS =====
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeTrailer();
    closeArticleModal();
    closeDlModal();
    document.body.style.overflow = '';
  }
});

// ===== PLAYER CARD HOVER GLOW =====
document.querySelectorAll('.player-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 20;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -20;
    card.style.transform = `scale(1.05) translateY(-8px) rotateY(${x}deg) rotateX(${y}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.4s ease';
  });
});

// ===== ACTIVE NAV ON LOAD =====
(function highlightNav() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === page);
  });
})();

// ===== CURSOR GLOW EFFECT =====
(function addCursorGlow() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position:fixed;width:300px;height:300px;border-radius:50%;pointer-events:none;
    background:radial-gradient(circle, rgba(255,69,0,0.06) 0%, transparent 70%);
    transform:translate(-50%,-50%);transition:left 0.1s,top 0.1s;z-index:9998;
  `;
  document.body.appendChild(glow);
  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
})();

// ===== PAGE LOAD ANIMATION =====
window.addEventListener('load', () => {
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  requestAnimationFrame(() => {
    requestAnimationFrame(() => { document.body.style.opacity = '1'; });
  });
});
