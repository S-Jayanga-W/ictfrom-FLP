// =========================================================
// LESSON PAGE SCRIPT  (ALL lessons walatama ekama file eka)
// Lesson 01, 02, 03, 04, Paper Discussion — hama folder ekema
// script.js eka methanin wenas karanna epa. Meka copy-paste karanna.
// Popup eke CSS & HTML eka me file eken ma hadanawa, so
// style.css ho index.html wenas karanna one na.
//
// Episode list eka "data.js" eke thiyenawa (single source of truth).
// =========================================================
const LESSON = window.CURRENT_LESSON;
const episodes = LESSON.episodes;
const LESSON_ID = LESSON.lessonId;

const playIcon = `<svg viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>`;
const lockIcon = `<svg viewBox="0 0 24 24" fill="white"><path d="M12 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm6-9h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2zM8.9 6a3.1 3.1 0 0 1 6.2 0v2H8.9V6z"/></svg>`;

const grid = document.getElementById('grid');
const episodePlayers = {}; // ep number -> play function (search eken auto-open karanna)

// =========================================================
// VIDEO POPUP PLAYER (CSS + HTML me JS eken ma add wenawa)
// =========================================================
(function buildPopup(){
  const css = document.createElement('style');
  css.textContent = `
    .vp-overlay{ position:fixed; inset:0; z-index:9990; display:none; align-items:center; justify-content:center;
      padding:20px; background:rgba(0,0,0,.82); backdrop-filter:blur(5px); }
    .vp-overlay.show{ display:flex; }
    .vp-box{ width:100%; max-width:960px; background:#141414; border:1px solid #e6231e; border-radius:14px;
      overflow:hidden; box-shadow:0 24px 70px -10px rgba(230,35,30,.4); display:flex; flex-direction:column; }
    .vp-bar{ display:flex; align-items:center; gap:10px; padding:9px 12px; background:#1b1b1b;
      border-bottom:1px solid rgba(255,255,255,.09); }
    .vp-title{ flex:1; min-width:0; color:#f5f5f5; font-size:13.5px; font-weight:600;
      white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
    .vp-btn{ width:30px; height:30px; border-radius:6px; cursor:pointer; flex-shrink:0;
      border:1px solid rgba(255,255,255,.15); background:transparent; color:#ddd; font-size:15px; line-height:1; transition:.2s; }
    .vp-btn:hover{ border-color:#e6231e; color:#e6231e; }
    .vp-frame-wrap{ position:relative; width:100%; aspect-ratio:16/9; background:#000; }
    .vp-frame-wrap iframe{ position:absolute; inset:0; width:100%; height:100%; border:0; }
    /* minimized: kuda player eka bottom-right, page eka use karanna puluwan */
    .vp-overlay.mini{ inset:auto 18px 18px auto; width:340px; padding:0; background:transparent; backdrop-filter:none; display:flex; }
    .vp-overlay.mini .vp-box{ max-width:none; }
    .vp-overlay.mini .vp-bar{ padding:6px 8px; }
    .vp-overlay.mini .vp-title{ font-size:12px; }
    .vp-overlay.mini .vp-btn{ width:26px; height:26px; font-size:13px; }
    @media (max-width:600px){
      .vp-overlay{ padding:10px; }
      .vp-overlay.mini{ width:240px; inset:auto 10px 10px auto; }
    }
  `;
  document.head.appendChild(css);

  const wrap = document.createElement('div');
  wrap.className = 'vp-overlay';
  wrap.id = 'vpOverlay';
  wrap.innerHTML = `
    <div class="vp-box">
      <div class="vp-bar">
        <div class="vp-title" id="vpTitle">Now Playing</div>
        <button type="button" class="vp-btn" id="vpMin" title="Minimize">&#8212;</button>
        <button type="button" class="vp-btn" id="vpClose" title="Close">&#10005;</button>
      </div>
      <div class="vp-frame-wrap" id="vpFrameWrap"></div>
    </div>`;
  document.body.appendChild(wrap);
})();

const vpOverlay   = document.getElementById('vpOverlay');
const vpTitle     = document.getElementById('vpTitle');
const vpFrameWrap = document.getElementById('vpFrameWrap');
const vpMinBtn    = document.getElementById('vpMin');
const vpCloseBtn  = document.getElementById('vpClose');

// watch.html eke popup eka athule pennanna one nathi kotas hide karanawa
// (back button, footer wage). Same site nisa meka wada karanawa.
function tidyEmbeddedPage(frame){
  try{
    const doc = frame.contentDocument;
    if(!doc) return;
    const st = doc.createElement('style');
    st.textContent = `
      footer, .back, .back-btn, .btn-back, #backBtn, #back, a[href*="back"], .noise-layer { display:none !important; }
      body{ margin:0 !important; }
    `;
    doc.head.appendChild(st);
  }catch(err){ /* iframe eka read karanna bari unoth ignore karanawa */ }
}

function openPlayer(url, title){
  vpTitle.textContent = title || 'Now Playing';
  vpFrameWrap.innerHTML = '';
  const frame = document.createElement('iframe');
  frame.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
  frame.allowFullscreen = true;
  frame.addEventListener('load', () => tidyEmbeddedPage(frame));
  frame.src = url;
  vpFrameWrap.appendChild(frame);
  vpOverlay.classList.remove('mini');
  vpMinBtn.innerHTML = '&#8212;';
  vpMinBtn.title = 'Minimize';
  vpOverlay.classList.add('show');
}

function closePlayer(){
  vpOverlay.classList.remove('show', 'mini');
  vpFrameWrap.innerHTML = ''; // iframe eka ain karama video eka nawathenawa
}

function toggleMinimize(){
  const mini = vpOverlay.classList.toggle('mini');
  vpMinBtn.innerHTML = mini ? '&#9633;' : '&#8212;';
  vpMinBtn.title = mini ? 'Expand' : 'Minimize';
}

vpMinBtn.addEventListener('click', toggleMinimize);
vpCloseBtn.addEventListener('click', closePlayer);
vpOverlay.addEventListener('click', (ev)=>{
  if (ev.target === vpOverlay && !vpOverlay.classList.contains('mini')) toggleMinimize();
});
document.addEventListener('keydown', (ev)=>{
  if (ev.key === 'Escape' && vpOverlay.classList.contains('show')) toggleMinimize();
});

// =========================================================
// EPISODE CARDS
// =========================================================
async function init(){
  const access = await window.FLP.getLessonAccess(LESSON_ID);

  episodes.forEach((e, i) => {
    const unlocked = access.full || !!access.episodes[e.ep];

    const card = document.createElement('div');
    card.className = 'card' + (unlocked ? '' : ' locked');
    card.id = 'ep-' + e.ep; // Home search eken #ep=01 wage jump wenna
    card.style.animationDelay = (i * 0.08) + 's';

    card.innerHTML = `
      <div class="ep-tag">EP ${e.ep}</div>
      <div class="thumb" data-idx="${i}">
        <button class="play-btn" title="${unlocked ? 'Watch' : 'Locked — contact admin'}">${unlocked ? playIcon : lockIcon}</button>
        <span class="duration">${e.duration}</span>
        ${unlocked ? '' : '<div class="lock-badge">🔒 Locked</div>'}
      </div>
      <div class="body">
        <div class="unit">${e.unit}</div>
        <div class="title">${e.title}</div>
        <div class="tags">${e.tags}</div>
      </div>
    `;
    grid.appendChild(card);

    const thumb = card.querySelector('.thumb');
    const btn = card.querySelector('.play-btn');

    if (e.thumb) {
      const probe = new Image();
      probe.onload = () => { thumb.style.backgroundImage = `url('${e.thumb}')`; };
      probe.onerror = () => { thumb.classList.add('no-thumb'); };
      probe.src = e.thumb;
    } else {
      thumb.classList.add('no-thumb');
    }

    // Click: unlocked nam POPUP eke video eka play wenawa, locked nam alert ekak.
    function playEpisode(){
      if (!unlocked) {
        alert('🔒 මෙම විඩියෝව තවම Lock වී ඇත.\nUnlock කරගැනීමට admin ව සම්බන්ධ කරගන්න.');
        return;
      }

      const ROOT = (typeof window.SITE_ROOT === 'string') ? window.SITE_ROOT : '../../';

      const params = new URLSearchParams({
        lesson: LESSON_ID,
        ep: e.ep,
        title: e.title,
        unit: e.unit,
        back: window.location.pathname + window.location.hash,
        embed: '1'
      });

      openPlayer(ROOT + 'watch.html?' + params.toString(), 'EP ' + e.ep + ' · ' + e.title);
    }

    episodePlayers[e.ep] = playEpisode;

    thumb.addEventListener('click', playEpisode);
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      playEpisode();
    });
  });

  jumpToEpisodeFromHash();
}

// =========================================================
// HOME SEARCH eken awama (index.html#ep=03):
// Search karapu episode eka highlight wela, bounce animation ekak
// ekka pennanawa. Popup auto-open wenne NA. Anith episodes
// okkoma ehema ma pennanawa.
// =========================================================
(function addBounceStyle(){
  const st = document.createElement('style');
  st.textContent = `
    @keyframes epBounce{
      0%,100%{ transform:translateY(0) scale(1); }
      20%{ transform:translateY(-22px) scale(1.04); }
      40%{ transform:translateY(0) scale(1); }
      60%{ transform:translateY(-12px) scale(1.02); }
      80%{ transform:translateY(0) scale(1); }
    }
    @keyframes epGlow{
      0%,100%{ box-shadow:0 0 0 2px #e6231e, 0 0 18px 2px rgba(230,35,30,.55); }
      50%{ box-shadow:0 0 0 3px #ff2e28, 0 0 42px 8px rgba(230,35,30,.85); }
    }
    .card.search-hit{
      position:relative; z-index:5; border-radius:14px;
      animation:epBounce 1.1s ease-in-out 3, epGlow 1.1s ease-in-out infinite !important;
    }
    .card.search-hit::after{
      content:"🔎 Search Match"; position:absolute; top:-12px; right:12px; z-index:6;
      background:#e6231e; color:#fff; font-size:11px; font-weight:700; letter-spacing:.03em;
      padding:4px 10px; border-radius:6px; font-family:monospace;
    }
  `;
  document.head.appendChild(st);
})();

function jumpToEpisodeFromHash(){
  const match = window.location.hash.match(/ep=(\d+)/);
  if (!match) return;

  const epNum = match[1].padStart(2, '0');
  const targetCard = document.getElementById('ep-' + epNum);
  if (!targetCard) return;

  // card eka madata scroll karala, bounce + glow start karanawa
  setTimeout(() => {
    targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setTimeout(() => targetCard.classList.add('search-hit'), 450);
  }, 250);

  // seconds 7kin passe highlight eka ain wenawa (ho click kalama)
  const clear = () => targetCard.classList.remove('search-hit');
  setTimeout(clear, 7500);
  targetCard.addEventListener('click', clear, { once: true });
}

init();
