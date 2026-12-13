const tracks = [
  {
    id: 'elbimbo',
    title: 'Ang Huling El Bimbo',
    artist: 'Eraserheads',
    genre: 'Alt Rock',
    tag: 'Classic Pinoy',
    cover: 'https://coverartarchive.org/release-group/caa36f59-4ae0-46bf-910d-aadd29d2ffaa/front',
  },
  {
    id: 'tadhana',
    title: 'Tadhana',
    artist: 'Up Dharma Down',
    genre: 'Indie',
    tag: 'OPM Pop',
    cover: 'assets/capacities.jpg',
  },
  {
    id: 'raining',
    title: 'Raining in Manila',
    artist: 'Lola Amour',
    genre: 'OPM Pop',
    tag: 'Indie',
    cover: 'assets/raining-in-manila.jpg',
  },
  {
    id: 'kisan',
    title: 'Kisapmata',
    artist: 'Rivermaya',
    genre: 'Alt Rock',
    tag: 'Classic Pinoy',
    cover: 'assets/trip.jpg',
  },
  {
    id: 'halukay',
    title: 'Halukay Ube',
    artist: 'Sexbomb Girls',
    genre: 'OPM Pop',
    tag: 'Classic Pinoy',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/31/d5/07/31d5075b-f9f7-3c73-a8ed-dd4ae0c85538/mzi.tzsrumus.jpg/800x800cc.jpg',
  },
  {
    id: 'jeepney',
    title: 'Jeepney Love Story',
    artist: 'Yeng Constantino',
    genre: 'Indie',
    tag: 'OPM Pop',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/37/69/c0/3769c0f5-692d-039a-2902-6a66ac2ff3a7/197188112141.jpg/1200x1200bb.jpg',
  },
  {
    id: 'oo',
    title: 'Oo',
    artist: 'Up Dharma Down',
    genre: 'Indie',
    tag: 'OPM Pop',
    cover: 'assets/raining-in-manila.jpg',
  },
  {
    id: 'spoliarium',
    title: 'Spoliarium',
    artist: 'Eraserheads',
    genre: 'Alt Rock',
    tag: 'Classic Pinoy',
    cover: 'https://coverartarchive.org/release-group/37502601-1fb5-3ce4-9559-782b32387785/front',
  },
  {
    id: 'araw',
    title: 'Araw-Araw',
    artist: 'Ben&Ben',
    genre: 'Indie',
    tag: 'OPM Pop',
    cover: 'assets/capacities.jpg',
  },
  {
    id: 'torete',
    title: 'Torete',
    artist: 'Moonstar88',
    genre: 'Alt Rock',
    tag: 'Classic Pinoy',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/61/65/19/61651906-ddb8-bf54-bd43-7490b2da5839/4806022100492.jpg/1200x1200bb.jpg',
  },
  {
    id: 'asap',
    title: 'ASAP',
    artist: 'NewJeans',
    genre: 'K-pop',
    tag: 'K-pop',
    cover: 'assets/asap.jpg',
  },
  {
    id: 'attention',
    title: 'Attention',
    artist: 'NewJeans',
    genre: 'K-pop',
    tag: 'K-pop',
    cover: 'assets/attention.jpg',
  },
  {
    id: 'ditto-nj',
    title: 'Hype Boy',
    artist: 'NewJeans',
    genre: 'K-pop',
    tag: 'K-pop',
    cover: 'assets/ditto.jpg',
  },
  {
    id: 'omg',
    title: 'OMG',
    artist: 'NewJeans',
    genre: 'K-pop',
    tag: 'K-pop',
    cover: 'assets/OMG.jpg',
  },
  {
    id: 'better-than-revenge',
    title: 'Better Than Revenge',
    artist: 'Taylor Swift',
    genre: 'Pop Rock',
    tag: 'Taylor Swift',
    cover: 'assets/Better Than Revenge.jpg',
  },
  {
    id: 'betty',
    title: 'betty',
    artist: 'Taylor Swift',
    genre: 'Folk',
    tag: 'Taylor Swift',
    cover: 'assets/Betty.jpg',
  },
  {
    id: 'ditto-taylor',
    title: 'Ditto',
    artist: 'NewJeans',
    genre: 'K-pop',
    tag: 'K-pop',
    cover: 'assets/ditto.jpg',
  },
  {
    id: 'false-god',
    title: 'False God',
    artist: 'Taylor Swift',
    genre: 'R&B Pop',
    tag: 'Taylor Swift',
    cover: 'assets/False God.jpg',
  },
  {
    id: 'father-figure',
    title: 'Father Figure',
    artist: 'Taylor Swift',
    genre: 'Pop',
    tag: 'Taylor Swift',
    cover: 'assets/Father Figure.jpg',
  },
  {
    id: 'hey-stephen',
    title: 'Hey Stephen',
    artist: 'Taylor Swift',
    genre: 'Country Pop',
    tag: 'Taylor Swift',
    cover: 'assets/Hey Stephen.jpg',
  },
  {
    id: 'pantropiko',
    title: 'Pantropiko',
    artist: 'BINI',
    genre: 'OPM Pop',
    tag: 'P-pop',
    cover: 'https://pbs.twimg.com/media/G9gb-KiaoAErPXk.jpg',
  },
  {
    id: 'salamin-salamin',
    title: 'Salamin, Salamin',
    artist: 'BINI',
    genre: 'OPM Pop',
    tag: 'P-pop',
    cover:
      'https://m.media-amazon.com/images/M/MV5BYTEzN2VmNjAtZWFhNS00ZjFkLWJjNjQtZDJkMjIyODBhMWY2XkEyXkFqcGc%40._V1_FMjpg_UX1000_.jpg',
  },
  {
    id: 'multo',
    title: 'Multo',
    artist: 'Cup of Joe',
    genre: 'OPM Pop',
    tag: 'OPM',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/bb/0f/b1/bb0fb116-d017-2a94-dab6-0a82a60ecd29/cover.jpg/1440x1440bb.jpg',
  },
  {
    id: 'birds-of-a-feather',
    title: 'BIRDS OF A FEATHER',
    artist: 'Billie Eilish',
    genre: 'Alt Pop',
    tag: 'Pop',
    cover:
      'https://npr.brightspotcdn.com/cc/bd/73d567ab49f6b6d21ca276fecbe7/billie-hit-me-hard-cover-10x10-pc-petros-studio-1.jpg',
  },
  {
    id: 'espresso',
    title: 'Espresso',
    artist: 'Sabrina Carpenter',
    genre: 'Pop',
    tag: 'Pop',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/cb/64/8c/cb648cf7-e7bb-bd00-efe0-d744312c29a8/24UMGIM32304.rgb.jpg/1200x630bf-60.jpg',
  },
  {
    id: 'super-shy',
    title: 'Super Shy',
    artist: 'NewJeans',
    genre: 'K-pop',
    tag: 'K-pop',
    cover:
      'https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/f6/29/42/f629426e-92fe-535c-cbe4-76e70850819b/196922287107_Cover.jpg/1200x630bb.jpg',
  },
  {
    id: 'love-dive',
    title: 'LOVE DIVE',
    artist: 'IVE',
    genre: 'K-pop',
    tag: 'K-pop',
    cover:
      'https://static.wikia.nocookie.net/ive/images/f/f2/LOVE_DIVE_album_cover.png/revision/latest/scale-to-width-down/1200?cb=20221102125058',
  },
  {
    id: 'die-with-a-smile',
    title: 'Die With A Smile',
    artist: 'Lady Gaga, Bruno Mars',
    genre: 'Pop',
    tag: 'Pop',
    cover:
      'https://s-cache.s3.cloudworks.ro/kissfm/cache/1280/0/0/articole/2024/08/16/unnamed-2024-08-16t151428866_7a6e1f7bbb886e6833a5bf971fcbb644.jpg',
  },
];

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const byId = (id) => tracks.find((t) => t.id === id);

const rawGet = (key, fallback = '') => {
  try {
    const v = localStorage.getItem(key);
    return v === null ? fallback : v;
  } catch {
    return fallback;
  }
};
const rawSet = (key, value) => {
  try {
    localStorage.setItem(key, String(value));
  } catch {}
};
const read = (key, fallback) => {
  try {
    const v = JSON.parse(localStorage.getItem(key));
    return v ?? fallback;
  } catch {
    return fallback;
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
};

let currentFilter = 'All';
let crateSort = rawGet('vibeSort', 'default');
let crateView = rawGet('vibeView', 'grid');
let currentTrack = -1;
let isPlaying = false;
let topFive = read('vibeFive', []);
let likes = read('vibeLikes', []);
let selectedGenres = read('vibeGenres', []);
let activeLibraryList = 'liked';
let userPlaylists = read('vibePlaylists', [
  { id: 'late-night', name: 'LATE NIGHT LOOP', tracks: ['tadhana', 'raining', 'oo'] },
  { id: 'opm-classics', name: 'OPM CLASSICS', tracks: ['elbimbo', 'kisan', 'spoliarium'] },
  { id: 'soft-hours', name: 'SOFT HOURS', tracks: ['araw', 'jeepney'] },
]);
const savePlaylists = () => write('vibePlaylists', userPlaylists);

const PAGE_TITLES = {
  home: 'Home',
  crates: 'All Tracks',
  library: 'Library',
  profile: 'My Profile',
  lyric: 'Lyric Attack',
  about: 'About',
  karaoke: 'Karaoke Studio',
  auth: 'Account',
};
function go(page, opts = {}) {
  if (!$('#page-' + page)) page = 'home';
  $$('.page').forEach((p) => p.classList.toggle('active', p.id === 'page-' + page));
  $$('.nav-link').forEach((b) => {
    const on = b.dataset.page === page;
    b.classList.toggle('active', on);
    if (on) b.setAttribute('aria-current', 'page');
    else b.removeAttribute('aria-current');
  });
  window.scrollTo({ top: 0, behavior: opts.instant ? 'auto' : 'smooth' });
  document.title = `${PAGE_TITLES[page] || 'V!BE'} — V!BE`;
  if (!opts.fromHistory) {
    try {
      if (location.hash.slice(1) !== page) history.pushState(null, '', '#' + page);
    } catch {}
  }
  if (page === 'profile') {
    renderFive();
    loadProfile();
  }
  if (page === 'library') renderLibrary();
  if (page === 'home') renderExpandedHome();
  if (typeof vpOnPage === 'function') vpOnPage(page);
}
document.addEventListener('click', (e) => {
  const nav = e.target.closest('[data-page]');
  if (nav) return go(nav.dataset.page);
  const jump = e.target.closest('[data-go]');
  if (jump) {
    closeAllOverlays();
    go(jump.dataset.go);
  }
});
window.addEventListener('popstate', () =>
  go(location.hash.slice(1) || 'home', { fromHistory: true, instant: true }),
);

function localDay(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function dayOffset(day, n) {
  const d = new Date(`${day}T12:00:00`);
  d.setDate(d.getDate() + n);
  return localDay(d);
}
function updateDailyStreak() {
  const today = localDay();
  const last = rawGet('vibeLastVisit');
  const history = read('vibeVisitDays', []);
  let days = Number(rawGet('vibeDailyStreak', 0));
  if (last !== today) {
    days = last === dayOffset(today, -1) ? days + 1 : 1;
    history.push(today);
    rawSet('vibeLastVisit', today);
    rawSet('vibeDailyStreak', days);
    rawSet('vibeBestDailyStreak', Math.max(days, Number(rawGet('vibeBestDailyStreak', 0))));
    write('vibeVisitDays', [...new Set(history)].slice(-30));
  }
  const current = Number(rawGet('vibeDailyStreak', 1)) || 1;
  ['dailyStreakTop', 'dailyStreakHome'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.textContent = current;
  });
  const dots = $('#weekDots');
  if (dots) {
    dots.innerHTML = Array.from({ length: 7 }, (_, i) => {
      const date = dayOffset(today, i - 6);
      const done = history.includes(date) || date === today;
      const label = new Date(`${date}T12:00:00`).toLocaleDateString('en', { weekday: 'short' });
      return `<span class="week-day ${done ? 'checked' : ''}" title="${date}"><b>${done ? '✓' : '·'}</b><small>${label}</small></span>`;
    }).join('');
  }
}

function albumCard(t) {
  const liked = likes.includes(t.id);
  const cur = currentTrack >= 0 && tracks[currentTrack].id === t.id;
  return `<article class="album-card${cur ? ' is-current' : ''}${cur && isPlaying ? ' is-playing' : ''}" data-id="${t.id}">
    <div class="art-wrap">
      <img class="album-art" src="${t.cover}" alt="${esc(t.title)} cover art" loading="lazy">
      <button class="card-play" data-play="${t.id}" aria-label="Play ${esc(t.title)}">▶</button>
      <span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>
    </div>
    <div class="album-meta">
      <strong>${esc(t.title)}</strong>
      <small>${esc(t.artist)} · ${esc(t.genre)}</small>
      <div class="album-actions">
        <button data-play="${t.id}">PLAY ↗</button>
        <button class="more-btn" data-menu="${t.id}" aria-label="More options for ${esc(t.title)}" title="More options">⋯</button>
        <button class="like-btn${liked ? ' is-liked' : ''}" data-like="${t.id}" aria-pressed="${liked}" aria-label="${liked ? 'Unlike' : 'Like'} ${esc(t.title)}">${liked ? '♥' : '♡'}</button>
      </div>
    </div>
  </article>`;
}
function renderHome() {
  $('#homeAlbums').innerHTML = tracks.slice(0, 12).map(albumCard).join('');
}
const SORTS = {
  default: null,
  title: (a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: 'base' }),
  artist: (a, b) =>
    a.artist.localeCompare(b.artist, undefined, { sensitivity: 'base' }) ||
    a.title.localeCompare(b.title),
  genre: (a, b) => a.genre.localeCompare(b.genre) || a.title.localeCompare(b.title),
  liked: (a, b) => likes.includes(b.id) - likes.includes(a.id),
  newest: (a, b) => tracks.indexOf(b) - tracks.indexOf(a),
};
function visibleCrateTracks() {
  const q = $('#crateSearch').value.trim().toLowerCase();
  const list = tracks.filter(
    (t) =>
      (currentFilter === 'All' || t.genre === currentFilter || t.tag === currentFilter) &&
      `${t.title} ${t.artist} ${t.genre} ${t.tag}`.toLowerCase().includes(q),
  );
  const fn = SORTS[crateSort];
  return fn ? [...list].sort(fn) : list;
}
function renderCrates() {
  const visible = visibleCrateTracks();
  const grid = $('#crateAlbums');
  grid.classList.toggle('is-list', crateView === 'list');
  grid.innerHTML = visible.length
    ? visible.map(albumCard).join('')
    : '<div class="empty-state"><strong>NO RECORDS FOUND</strong><p>Try another search or clear the filter.</p><button class="btn ghost" id="clearCrateFilters" type="button">CLEAR FILTERS</button></div>';
  const count = $('#crateCount');
  if (count) count.textContent = `${visible.length} ${visible.length === 1 ? 'TRACK' : 'TRACKS'}`;
  $$('[data-view]').forEach((b) => b.classList.toggle('active', b.dataset.view === crateView));
  const sel = $('#crateSort');
  if (sel) sel.value = crateSort;
}
function setFilter(f) {
  currentFilter = f;
  $$('.filter').forEach((x) => x.classList.toggle('active', x.dataset.filter === f));
  $$('.crate-genre-grid [data-browse-genre]').forEach((x) =>
    x.classList.toggle('active', x.dataset.browseGenre === f),
  );
  renderCrates();
}
$('#crateSearch').addEventListener('input', renderCrates);
$$('.filter').forEach((b) => {
  b.onclick = () => setFilter(b.dataset.filter);
});
$('#searchJump').onclick = () => {
  go('crates');
  setTimeout(() => $('#crateSearch').focus(), 50);
};
$('#crateSort').addEventListener('change', (e) => {
  crateSort = e.target.value;
  rawSet('vibeSort', crateSort);
  renderCrates();
});
$$('[data-view]').forEach((b) =>
  b.addEventListener('click', () => {
    crateView = b.dataset.view;
    rawSet('vibeView', crateView);
    renderCrates();
  }),
);
document.addEventListener('click', (e) => {
  if (e.target.closest('#clearCrateFilters')) {
    $('#crateSearch').value = '';
    setFilter('All');
  }
});
$$('[data-browse-genre]').forEach((b) =>
  b.addEventListener('click', () => {
    go('crates');
    $('#crateSearch').value = '';
    setFilter(b.dataset.browseGenre);
  }),
);

function toggleLike(id) {
  const t = byId(id);
  const wasLiked = likes.includes(id);
  likes = wasLiked ? likes.filter((x) => x !== id) : [...likes, id];
  write('vibeLikes', likes);
  refreshAll();
  if (t && typeof toast === 'function')
    toast(
      wasLiked ? `Removed “${t.title}” from Liked Songs` : `Saved “${t.title}” to Liked Songs`,
      wasLiked ? '' : '♥',
    );
}

document.addEventListener('click', (e) => {
  const like = e.target.closest('[data-like]');
  if (like) {
    e.stopPropagation();
    return toggleLike(like.dataset.like);
  }
  const play = e.target.closest('[data-play]');
  if (play) {
    e.stopPropagation();
    return playFromUI(play.dataset.play, play);
  }
  const menu = e.target.closest('[data-menu]');
  if (menu) {
    e.stopPropagation();
    return trackMenu(menu.dataset.menu);
  }
});
function refreshAll() {
  $('#likeCount').textContent = likes.length;
  renderHome();
  renderCrates();
  renderFive();
  renderLibrary();
  renderExpandedHome();
  if (typeof vpSyncPlayer === 'function') vpSyncPlayer();
}

function renderExpandedHome() {
  const recent = read('vibeRecent', []).map(byId).filter(Boolean);
  const top = topFive.map(byId).filter(Boolean);
  $('#jumpBackAlbums').innerHTML = (recent.length ? recent : tracks.slice(3, 7))
    .map(albumCard)
    .join('');
  $('#opmAlbums').innerHTML = tracks
    .filter((t) => t.tag === 'OPM Pop')
    .slice(0, 4)
    .map(albumCard)
    .join('');
  $('#homeFiveAlbums').innerHTML = (top.length ? top : tracks.slice(0, 4)).map(albumCard).join('');
  const jumpTitle = $('#jumpBackTitle');
  if (jumpTitle) jumpTitle.textContent = recent.length ? 'JUMP BACK IN' : 'START HERE';
}

function renderLibrary() {
  $('#likedSummary').textContent =
    `${likes.length} ${likes.length === 1 ? 'song' : 'songs'} you love.`;
  $('#playlistGrid').innerHTML = userPlaylists.length
    ? userPlaylists
        .map((p) => {
          const first = byId(p.tracks[0]) || tracks[0];
          return `<button class="playlist-card${activeLibraryList === p.id ? ' selected' : ''}" data-playlist="${esc(p.id)}"><img src="${first.cover}" alt="" loading="lazy"><span class="eyebrow">YOUR PLAYLIST</span><strong>${esc(p.name)}</strong><small>${p.tracks.length} ${p.tracks.length === 1 ? 'TRACK' : 'TRACKS'}</small></button>`;
        })
        .join('')
    : '<div class="empty-state"><strong>NO PLAYLISTS YET</strong><p>Create one to start collecting songs.</p></div>';
  renderLibraryTracks();
}
function renderLibraryTracks() {
  const pl = userPlaylists.find((p) => p.id === activeLibraryList);
  if (activeLibraryList !== 'liked' && !pl) activeLibraryList = 'liked';
  const ids = activeLibraryList === 'liked' ? likes : pl.tracks;
  const chosen = ids.map(byId).filter(Boolean);
  $('#libraryTrackTitle').textContent = activeLibraryList === 'liked' ? 'LIKED SONGS' : pl.name;
  $('#libraryTracks').innerHTML = chosen.length
    ? chosen.map(albumCard).join('')
    : `<div class="empty-state"><strong>NOTHING HERE YET</strong><p>${activeLibraryList === 'liked' ? 'Tap a heart on any track to save it.' : 'Use the ⋯ menu on any track to add it here.'}</p><button class="btn lime" data-go="crates" type="button">BROWSE TRACKS ↗</button></div>`;
  const tools = $('#libraryTools');
  if (tools) {
    tools.hidden = !chosen.length && activeLibraryList === 'liked';
    $('#playlistOnly').hidden = activeLibraryList === 'liked';
    $('#libraryPlayAll').disabled = !chosen.length;
    $('#libraryShuffle').disabled = !chosen.length;
  }
  $$('.playlist-card').forEach((c) =>
    c.classList.toggle('selected', c.dataset.playlist === activeLibraryList),
  );
}
$('#playlistGrid').addEventListener('click', (e) => {
  const card = e.target.closest('[data-playlist]');
  if (!card) return;
  activeLibraryList = card.dataset.playlist;
  renderLibraryTracks();
  $('#libraryTrackTitle').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
$('#libraryBack').addEventListener('click', () => {
  activeLibraryList = 'liked';
  renderLibraryTracks();
});
$$('[data-library-filter]').forEach((b) =>
  b.addEventListener('click', () => {
    activeLibraryList = 'liked';
    renderLibraryTracks();
    $('#libraryTrackTitle').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }),
);

function renderFive() {
  topFive = topFive.filter((id, i) => byId(id) && topFive.indexOf(id) === i).slice(0, 5);
  const chosen = topFive.map(byId).filter(Boolean);
  $('#profileSongCount').textContent = chosen.length;
  $('#profileGenreCount').textContent = selectedGenres.length;
  $('#profileDailyStreak').textContent = Number(rawGet('vibeDailyStreak', 1)) || 1;
  renderProfileArtists(chosen);
  renderTasteBars(chosen);
  $('#fiveSlots').innerHTML = Array.from({ length: 5 }, (_, i) => {
    const t = chosen[i];
    return t
      ? `<article class="five-slot"><span class="rank">0${i + 1}</span><button class="slot-remove" data-remove="${t.id}" aria-label="Remove ${esc(t.title)} from top five">REMOVE ×</button><img class="album-art" src="${t.cover}" alt=""><div class="slot-title">${esc(t.title)}</div><p class="slot-artist">${esc(t.artist)}</p></article>`
      : `<article class="five-slot"><span class="rank">0${i + 1}</span><div class="empty-slot"><div class="empty-plus">＋</div><div class="slot-title">OPEN SLOT</div><p class="slot-artist">Add from below</p></div></article>`;
  }).join('');
  $$('[data-remove]').forEach((b) => {
    b.onclick = () => {
      topFive = topFive.filter((x) => x !== b.dataset.remove);
      saveFive();
    };
  });
  renderQuickPicks();
  const share = $('#shareVibe');
  if (share) share.disabled = !chosen.length;
}
function renderProfileArtists(chosen) {
  const artists = [...new Map(chosen.map((t) => [t.artist, t])).values()];
  const host = $('#profileArtists');
  host.innerHTML = artists.length
    ? artists
        .map(
          (t) =>
            `<article class="artist-circle-card"><div class="artist-circle"><img src="${t.cover}" alt=""></div><strong>${esc(t.artist)}</strong><small>ARTIST</small></article>`,
        )
        .join('')
    : '<p class="helper-caption">Choose songs for your Top Five to see your artists here.</p>';
}
function renderTasteBars(chosen) {
  const host = $('#tasteBars');
  if (!host) return;
  if (!chosen.length) {
    host.innerHTML =
      '<p class="helper-caption">Add songs to your Top Five to see your sound breakdown.</p>';
    return;
  }
  const counts = {};
  chosen.forEach((t) => {
    counts[t.genre] = (counts[t.genre] || 0) + 1;
  });
  host.innerHTML = Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .map(([g, n]) => {
      const pct = Math.round((n / chosen.length) * 100);
      return `<div class="taste-row"><span>${esc(g.toUpperCase())}</span><div class="taste-track"><i style="width:${pct}%"></i></div><b>${pct}%</b></div>`;
    })
    .join('');
}
function renderQuickPicks() {
  const q = $('#profileSongSearch').value.trim().toLowerCase();
  const matches = tracks.filter(
    (t) => !topFive.includes(t.id) && `${t.title} ${t.artist} ${t.genre}`.toLowerCase().includes(q),
  );
  const full = topFive.length >= 5;
  $('#quickPicks').innerHTML = matches.length
    ? matches
        .map(
          (t) =>
            `<div class="quick-pick"><img src="${t.cover}" alt="" loading="lazy"><div><strong>${esc(t.title)}</strong><small>${esc(t.artist)}</small></div><button data-add="${t.id}" title="${full ? 'Top five is full' : 'Add ' + esc(t.title)}" aria-label="Add ${esc(t.title)} to top five" ${full ? 'disabled' : ''}>+</button></div>`,
        )
        .join('')
    : '<p class="helper-caption">No matching tracks. Try another search.</p>';
  $$('[data-add]').forEach((b) => {
    b.onclick = () => {
      if (topFive.length >= 5) return;
      topFive.push(b.dataset.add);
      saveFive();
    };
  });
}
function saveFive() {
  write('vibeFive', topFive);
  renderFive();
  renderExpandedHome();
}
$('#profileSongSearch').addEventListener('input', renderQuickPicks);
function loadProfile() {
  $('#profileName').value = rawGet('vibeProfileName');
  $('#profileBio').value = rawGet('vibeProfileBio');
  $$('[data-genre]').forEach((b) => {
    const on = selectedGenres.includes(b.dataset.genre);
    b.classList.toggle('selected', on);
    b.setAttribute('aria-pressed', on);
  });
  $('#genreCount').textContent = `${selectedGenres.length} / 5 SELECTED`;
  updateProfileHeader();
}
function updateProfileHeader() {
  const raw = rawGet('vibeProfileName').trim();
  const name = raw || 'YOUR FREQUENCY';
  const bio =
    rawGet('vibeProfileBio').trim() || 'A little profile of the music that makes you, you.';
  $('#profileDisplayName').textContent = name.toUpperCase();
  $('#profileAvatarInitial').textContent = raw
    ? raw
        .split(/\s+/)
        .slice(0, 2)
        .map((x) => x[0])
        .join('')
        .toUpperCase()
    : 'V!';
  $('#profileHeroBio').textContent = bio;
  $('#profileGenreCount').textContent = selectedGenres.length;
  $('#profileDailyStreak').textContent = Number(rawGet('vibeDailyStreak', 1)) || 1;
  if (typeof vpGreeting === 'function') vpGreeting();
}
$('#profileName').addEventListener('input', (e) => {
  rawSet('vibeProfileName', e.target.value);
  updateProfileHeader();
});
$('#profileBio').addEventListener('input', (e) => {
  rawSet('vibeProfileBio', e.target.value);
  updateProfileHeader();
});
$$('[data-genre]').forEach((b) => {
  b.addEventListener('click', () => {
    const genre = b.dataset.genre;
    if (selectedGenres.includes(genre)) selectedGenres = selectedGenres.filter((x) => x !== genre);
    else if (selectedGenres.length < 5) selectedGenres.push(genre);
    else {
      $('#genreCount').textContent = 'MAXIMUM 5 SELECTED';
      return;
    }
    write('vibeGenres', selectedGenres);
    loadProfile();
    renderFive();
  });
});
$('#settingsToggle').addEventListener('click', () => {
  const panel = $('#profileSettings');
  const open = panel.hidden;
  panel.hidden = !open;
  $('#settingsToggle').setAttribute('aria-expanded', String(open));
  if (open) panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

const THEMES = ['violet', 'blue', 'orange', 'mint', 'sunset'];
function applyTheme(theme) {
  if (theme !== 'pink' && !THEMES.includes(theme)) theme = 'pink';
  document.body.classList.remove(...THEMES.map((t) => 'theme-' + t));
  if (theme !== 'pink') document.body.classList.add('theme-' + theme);
  rawSet('vibeTheme', theme);
  $$('.theme-card').forEach((x) => {
    const on = x.dataset.theme === theme;
    x.classList.toggle('selected', on);
    x.setAttribute('aria-pressed', on);
  });
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta)
    meta.content =
      getComputedStyle(document.body).getPropertyValue('--surface-base').trim() || '#0f111d';
}
$$('[data-theme]').forEach((b) => {
  b.onclick = () => applyTheme(b.dataset.theme);
});
applyTheme(rawGet('vibeTheme', 'pink'));

async function hashPassword(password, salt) {
  try {
    if (!window.crypto?.subtle) return null;
    const buf = await crypto.subtle.digest(
      'SHA-256',
      new TextEncoder().encode(`${salt}:${password}`),
    );
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    return null;
  }
}
function authTab(tab) {
  $('#loginForm').hidden = tab !== 'login';
  $('#signupForm').hidden = tab !== 'signup';
  $$('[data-auth-tab]').forEach((b) => b.classList.toggle('active', b.dataset.authTab === tab));
  authMessage('');
}
function authMessage(message, isError = false) {
  $('#authMessage').textContent = message;
  $('#authMessage').classList.toggle('error', isError);
}
function updateAuthHeader() {
  const user = read('vibeCurrentUser', null);
  $('#openLogin').hidden = !!user;
  $('#openSignup').hidden = !!user;
  $('#signedInLabel').hidden = !user;
  $('#logoutBtn').hidden = !user;
  if (user) $('#signedInLabel').textContent = 'HI, ' + user.name.toUpperCase();
}
$('#openLogin').addEventListener('click', () => {
  authTab('login');
  go('auth');
});
$('#openSignup').addEventListener('click', () => {
  authTab('signup');
  go('auth');
});
$$('[data-auth-tab]').forEach((b) => b.addEventListener('click', () => authTab(b.dataset.authTab)));
$('#signupForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = $('#signupName').value.trim();
  const email = $('#signupEmail').value.trim().toLowerCase();
  const password = $('#signupPassword').value;
  if (password.length < 6) return authMessage('PASSWORD MUST BE AT LEAST 6 CHARACTERS.', true);
  if (password !== $('#signupConfirm').value)
    return authMessage('PASSWORDS DO NOT MATCH. PLEASE TRY AGAIN.', true);
  const users = read('vibeDemoUsers', []);
  if (users.some((u) => u.email === email))
    return authMessage('AN ACCOUNT WITH THIS EMAIL ALREADY EXISTS. LOG IN INSTEAD.', true);
  const salt = Math.random().toString(36).slice(2);
  const hash = await hashPassword(password, salt);
  users.push(hash ? { name, email, salt, hash } : { name, email, password });
  write('vibeDemoUsers', users);
  write('vibeCurrentUser', { name, email });
  rawSet('vibeProfileName', name);
  $('#profileName').value = name;
  updateProfileHeader();
  updateAuthHeader();
  authMessage('ACCOUNT CREATED. WELCOME TO V!BE!');
  setTimeout(() => go('profile'), 500);
});
$('#loginForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = $('#loginEmail').value.trim().toLowerCase();
  const password = $('#loginPassword').value;
  const user = read('vibeDemoUsers', []).find((u) => u.email === email);
  let ok = false;
  if (user)
    ok = user.hash
      ? (await hashPassword(password, user.salt)) === user.hash
      : user.password === password;
  if (!ok)
    return authMessage('EMAIL OR PASSWORD NOT RECOGNIZED. CHECK YOUR DETAILS OR SIGN UP.', true);
  write('vibeCurrentUser', { name: user.name, email: user.email });
  rawSet('vibeProfileName', user.name);
  $('#profileName').value = user.name;
  updateProfileHeader();
  updateAuthHeader();
  authMessage('YOU’RE LOGGED IN. WELCOME BACK!');
  setTimeout(() => go('profile'), 500);
});
$('#logoutBtn').addEventListener('click', () => {
  try {
    localStorage.removeItem('vibeCurrentUser');
  } catch {}
  updateAuthHeader();
  go('home');
});

function openTrackDetail(t) {
  if (!t) return;
  const related = tracks.filter((x) => x.artist === t.artist && x.id !== t.id);
  $('#trackDetailContent').innerHTML = `
    <div class="detail-hero">
      <img src="${t.cover}" alt="${esc(t.title)} cover">
      <div>
        <span class="eyebrow">TRACK DETAILS</span>
        <h1>${esc(t.title)}</h1>
        <button class="detail-artist" data-artist="${esc(t.artist)}">${esc(t.artist)} ↗</button>
        <p>${esc(t.genre)} · ${esc(t.tag)}</p>
        <div class="detail-actions">
          <button class="btn lime" data-detail-play="${t.id}">PLAY TRACK ↗</button>
          <button class="detail-heart" data-detail-like="${t.id}">${likes.includes(t.id) ? '♥ LIKED' : '♡ LIKE TRACK'}</button>
          <button class="detail-heart" data-menu="${t.id}">⋯ MORE</button>
        </div>
      </div>
    </div>
    ${related.length ? `<section class="detail-related"><span class="eyebrow">MORE FROM ${esc(t.artist.toUpperCase())}</span><div class="album-row">${related.map(relatedBtn).join('')}</div></section>` : ''}`;
  const modal = $('#trackDetailModal');
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  $('#closeTrackDetail').focus();
}
const relatedBtn = (x) =>
  `<button class="related-track" data-related="${x.id}"><img src="${x.cover}" alt=""><strong>${esc(x.title)}</strong></button>`;
function closeTrackDetail() {
  $('#trackDetailModal').classList.remove('open');
  $('#trackDetailModal').setAttribute('aria-hidden', 'true');
  syncBodyLock();
}
function syncBodyLock() {
  const anyOpen =
    $('#nowPlayingView').classList.contains('open') ||
    $('#trackDetailModal').classList.contains('open') ||
    $('#queueDrawer')?.classList.contains('open') ||
    $('.vp-dialog-backdrop.open');
  document.body.classList.toggle('modal-open', !!anyOpen);
}
function closeAllOverlays() {
  closeTrackDetail();
  toggleNowPlaying(false);
  if (typeof toggleQueue === 'function') toggleQueue(false);
}
$('#closeTrackDetail').addEventListener('click', closeTrackDetail);
document.addEventListener('click', (e) => {
  const card = e.target.closest('.album-card');
  if (card && !e.target.closest('button')) return openTrackDetail(byId(card.dataset.id));
  const play = e.target.closest('[data-detail-play]');
  if (play) {
    playFromUI(play.dataset.detailPlay);
    closeTrackDetail();
    return toggleNowPlaying(true);
  }
  const like = e.target.closest('[data-detail-like]');
  if (like) {
    toggleLike(like.dataset.detailLike);
    return openTrackDetail(byId(like.dataset.detailLike));
  }
  const artist = e.target.closest('[data-artist]');
  if (artist) {
    const name = artist.dataset.artist;
    const list = tracks.filter((x) => x.artist === name);
    $('#trackDetailContent').innerHTML =
      `<div class="artist-detail"><span class="eyebrow">ARTIST PROFILE</span><h1>${esc(name)}</h1><p>${list.length} ${list.length === 1 ? 'track' : 'tracks'} in the V!BE collection.</p><div class="detail-actions"><button class="btn lime" data-play-artist="${esc(name)}">PLAY ALL ↗</button></div><div class="album-row">${list.map(relatedBtn).join('')}</div></div>`;
    return;
  }
  const related = e.target.closest('[data-related]');
  if (related) openTrackDetail(byId(related.dataset.related));
});
function toggleNowPlaying(open) {
  const view = $('#nowPlayingView');
  view.classList.toggle('open', open);
  view.setAttribute('aria-hidden', String(!open));
  syncBodyLock();
  if (open) {
    $('#closeNowPlaying').focus();
    if (typeof vpRenderNow === 'function') vpRenderNow();
  }
}
$('#closeNowPlaying').addEventListener('click', () => toggleNowPlaying(false));
$('#nowLike').addEventListener('click', () => {
  if (currentTrack >= 0) toggleLike(tracks[currentTrack].id);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeAllOverlays();
});

const heart = $('#likeCount').parentElement;
heart.style.cursor = 'pointer';
heart.setAttribute('role', 'button');
heart.setAttribute('tabindex', '0');
heart.setAttribute('aria-label', 'Open liked songs');
heart.addEventListener('click', () => {
  activeLibraryList = 'liked';
  go('library');
});
heart.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    heart.click();
  }
});

updateDailyStreak();
updateAuthHeader();
$('#likeCount').textContent = likes.length;
renderHome();
renderCrates();
renderFive();
loadProfile();
renderLibrary();
renderExpandedHome();
