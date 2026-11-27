const LESSON = window.CURRENT_LESSON;
const episodes = LESSON.episodes;
const LESSON_ID = LESSON.lessonId;

const playIcon = `<svg viewBox="0 0 24 24" fill="white"><path d="M8 5v14l11-7z"/></svg>`;
const lockIcon = `<svg viewBox="0 0 24 24" fill="white"><path d="M12 17a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm6-9h-1V6a5 5 0 0 0-10 0v2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2zM8.9 6a3.1 3.1 0 0 1 6.2 0v2H8.9V6z"/></svg>`;

const grid = document.getElementById('grid');

function extractYouTubeId(input){
  if (!input) return null;
  const match = input.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([A-Za-z0-9_-]{11})/);
  if (match) return match[1];
  if (/^[A-Za-z0-9_-]{11}$/.test(input.trim())) return input.trim();
  return null;
}

async function init(){
  const access = await window.FLP.getLessonAccess(LESSON_ID);

  episodes.forEach((e, i) => {
    const unlocked = access.full || !!access.episodes[e.ep];

    const card = document.createElement('div');
    card.className = 'card' + (unlocked ? '' : ' locked');
    card.id = 'ep-' + e.ep;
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

    function goToWatchPage(ev){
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
        back: window.location.pathname + window.location.hash
      });

      const targetUrl = ROOT + 'watch.html?' + params.toString();

      if (typeof window.FLP_spiderNavigate === 'function') {
        window.FLP_spiderNavigate(targetUrl, ev);
      } else {
        window.location.href = targetUrl;
      }
    }

    thumb.addEventListener('click', goToWatchPage);
    btn.addEventListener('click', (ev) => {
      ev.stopPropagation();
      goToWatchPage(ev);
    });
  });

  jumpToEpisodeFromHash();
}

function jumpToEpisodeFromHash(){
  const match = window.location.hash.match(/ep=(\d+)/);
  if (!match) return;

  const epNum = match[1].padStart(2, '0');
  const targetCard = document.getElementById('ep-' + epNum);
  if (!targetCard) return;

  const allCards = Array.from(document.querySelectorAll('.card'));

  setTimeout(() => {
    targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
    targetCard.classList.add('highlight');

    allCards.forEach(c => {
      if (c !== targetCard) c.classList.add('dimmed');
    });

    const badge = document.createElement('div');
    badge.className = 'match-badge';
    badge.textContent = '🔎 Search Match';
    targetCard.appendChild(badge);

    setTimeout(() => {
      targetCard.classList.remove('highlight');
      allCards.forEach(c => c.classList.remove('dimmed'));
      badge.classList.add('fade-out');
      setTimeout(() => badge.remove(), 500);
    }, 3800);
  }, 300);
}

init();
