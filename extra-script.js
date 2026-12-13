const LYRIC_BANK = [
  {
    prompt: 'Kamukha mo si ______, nung tayo ay bata pa',
    credit: 'Ang Huling El Bimbo — Eraserheads',
    answer: ['michael jackson'],
    hint: 'A famous pop icon from the 80s.',
  },
  {
    prompt: 'Hindi ko na ______ ang dating tayo',
    credit: 'OPM lyric memory / demo round',
    answer: ['maalala', 'makalimutan'],
    hint: 'A word about remembering.',
  },
  {
    prompt: 'Ikaw ang ______ sa buhay ko',
    credit: 'OPM lyric memory / demo round',
    answer: ['tahanan', 'liwanag'],
    hint: 'A place that feels like home.',
  },
  {
    prompt: 'Sa bawat ______, ikaw ang naaalala',
    credit: 'OPM lyric memory / demo round',
    answer: ['sandali', 'umaga'],
    hint: 'A moment in time.',
  },
  {
    prompt: 'At kung ______ man ang mundo',
    credit: 'OPM lyric memory / demo round',
    answer: ['gumuho', 'magbago'],
    hint: 'When something falls apart.',
  },
];
(() => {
  'use strict';

  const fmt = (s) => {
    if (!isFinite(s) || s < 0) s = 0;
    return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  };
  const shuffled = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const typing = (el) =>
    !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
  const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function toast(message, icon = '✦') {
    const host = $('#toastHost');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<b>${esc(icon || '')}</b><span>${esc(message)}</span>`;
    host.appendChild(el);
    while (host.children.length > 3) host.firstChild.remove();
    requestAnimationFrame(() => el.classList.add('show'));
    setTimeout(() => {
      el.classList.remove('show');
      setTimeout(() => el.remove(), 300);
    }, 2800);
  }
  window.toast = toast;

  let dialogReturnFocus = null;
  function closeDialog() {
    const host = $('#vpDialogHost');
    host.classList.remove('open');
    host.innerHTML = '';
    syncBodyLock();
    if (dialogReturnFocus && document.contains(dialogReturnFocus)) dialogReturnFocus.focus();
    dialogReturnFocus = null;
  }
  function openDialog({ title, sub = '', html = '', wide = false }) {
    const host = $('#vpDialogHost');
    if (!host.classList.contains('open')) dialogReturnFocus = document.activeElement;
    host.innerHTML = `<div class="vp-dialog${wide ? ' wide' : ''}" role="dialog" aria-modal="true" aria-labelledby="vpDialogTitle">
      <button class="vp-dialog-x" data-dialog-close aria-label="Close">×</button>
      <span class="eyebrow">V!BE</span>
      <h2 id="vpDialogTitle">${esc(title)}</h2>
      ${sub ? `<p class="vp-dialog-sub">${esc(sub)}</p>` : ''}
      <div class="vp-dialog-body">${html}</div>
    </div>`;
    host.classList.add('open');
    document.body.classList.add('modal-open');
    const first =
      host.querySelector('[data-autofocus]') ||
      host.querySelector('input') ||
      host.querySelector('button:not(.vp-dialog-x)');
    if (first) first.focus();
    return host.firstElementChild;
  }
  $('#vpDialogHost').addEventListener('click', (e) => {
    if (e.target.id === 'vpDialogHost' || e.target.closest('[data-dialog-close]')) closeDialog();
  });

  document.addEventListener(
    'keydown',
    (e) => {
      const host = $('#vpDialogHost');
      if (!host.classList.contains('open')) return;
      if (e.key === 'Escape') {
        e.stopPropagation();
        closeDialog();
        return;
      }
      if (e.key !== 'Tab') return;
      const f = [
        ...host.querySelectorAll('button, input, select, [tabindex]:not([tabindex="-1"])'),
      ].filter((x) => !x.disabled && x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0],
        last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    },
    true,
  );
  function askName({ title, sub, placeholder, value = '', cta = 'SAVE' }) {
    return new Promise((resolve) => {
      const d = openDialog({
        title,
        sub,
        html: `<form class="vp-form"><input class="profile-input" maxlength="32" placeholder="${esc(placeholder)}" value="${esc(value)}" aria-label="${esc(title)}" required><div class="vp-dialog-actions"><button class="btn ghost" type="button" data-dialog-close>CANCEL</button><button class="btn lime" type="submit">${esc(cta)}</button></div></form>`,
      });
      const input = d.querySelector('input');
      input.select();
      let done = false;
      d.querySelector('form').addEventListener('submit', (e) => {
        e.preventDefault();
        const v = input.value.trim();
        if (!v) return;
        done = true;
        closeDialog();
        resolve(v);
      });
      new MutationObserver((_, obs) => {
        if (!$('#vpDialogHost').classList.contains('open') && !done) {
          obs.disconnect();
          resolve(null);
        }
      }).observe($('#vpDialogHost'), { attributes: true });
    });
  }
  function confirmBox({ title, sub, cta = 'CONFIRM', danger = false }) {
    return new Promise((resolve) => {
      const d = openDialog({
        title,
        sub,
        html: `<div class="vp-dialog-actions"><button class="btn ghost" data-dialog-close>CANCEL</button><button class="btn ${danger ? 'pink' : 'lime'}" data-confirm data-autofocus>${esc(cta)}</button></div>`,
      });
      let done = false;
      d.querySelector('[data-confirm]').addEventListener('click', () => {
        done = true;
        closeDialog();
        resolve(true);
      });
      new MutationObserver((_, obs) => {
        if (!$('#vpDialogHost').classList.contains('open') && !done) {
          obs.disconnect();
          resolve(false);
        }
      }).observe($('#vpDialogHost'), { attributes: true });
    });
  }

  const audio = new Audio();
  audio.preload = 'auto';
  const eng = {
    mode: 'idle',
    label: 'IDLE',
    simT: 0,
    dur: 30,
    simTimer: null,
    simLast: 0,
    token: 0,
  };
  let playContext = tracks.map((t) => t.id);
  let playHistory = [];
  let playQueue = read('vibeQueue', []).filter(byId);
  let shuffleOn = rawGet('vibeShuffle') === '1';
  let repeatMode = rawGet('vibeRepeat', 'off');
  let vol = Math.min(100, Math.max(0, Number(rawGet('vibeVolume', 80))));
  let muted = false;
  let previewsOn = rawGet('vibePreviews', '1') === '1';
  const cur = () => (currentTrack >= 0 ? tracks[currentTrack] : null);
  const pos = () => (eng.mode === 'audio' ? audio.currentTime || 0 : eng.simT);
  const dur = () =>
    eng.mode === 'audio'
      ? isFinite(audio.duration) && audio.duration > 0
        ? audio.duration
        : 30
      : eng.dur;
  async function resolveSource(t) {
    if (t.audio) return { url: t.audio, label: 'YOUR FILE' };
    if (!previewsOn) return null;
    const cache = read('vibePreviewCache', {});
    if (cache[t.id]) return { url: cache[t.id], label: '30s PREVIEW' };
    if (navigator.onLine === false) return null;
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 4500);
      const q = encodeURIComponent(`${t.title} ${t.artist}`);
      const res = await fetch(
        `https://itunes.apple.com/search?term=${q}&media=music&entity=song&limit=8`,
        { signal: ctl.signal },
      );
      clearTimeout(timer);
      const data = await res.json();
      const norm = (s) =>
        String(s)
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '');
      const hit = (data.results || []).find(
        (x) =>
          x.previewUrl &&
          norm(x.artistName).includes(norm(t.artist).slice(0, 6)) &&
          norm(x.trackName).includes(norm(t.title).slice(0, 6)),
      );
      if (hit) {
        cache[t.id] = hit.previewUrl;
        write('vibePreviewCache', cache);
        return { url: hit.previewUrl, label: '30s PREVIEW' };
      }
    } catch {}
    return null;
  }
  function stopAll() {
    clearInterval(eng.simTimer);
    eng.simTimer = null;
    audio.onended = audio.onerror = audio.ontimeupdate = audio.onloadedmetadata = null;
    audio.pause();
    eng.simT = 0;
  }
  function startSim(from = 0) {
    clearInterval(eng.simTimer);
    eng.mode = 'sim';
    eng.label = 'DEMO';
    eng.dur = 30;
    eng.simT = from;
    eng.simLast = performance.now();
    isPlaying = true;
    eng.simTimer = setInterval(() => {
      const now = performance.now();
      eng.simT = Math.min(eng.dur, eng.simT + (now - eng.simLast) / 1000);
      eng.simLast = now;
      tick();
      if (eng.simT >= eng.dur) onEnded();
    }, 250);
    syncUI();
  }
  async function loadAndPlay(id, { noHistory = false } = {}) {
    const idx = tracks.findIndex((t) => t.id === id);
    if (idx < 0) return;
    const prev = cur();
    if (prev && prev.id !== id && !noHistory) {
      playHistory.push(prev.id);
      if (playHistory.length > 60) playHistory.shift();
    }
    currentTrack = idx;
    const t = tracks[idx];
    const token = ++eng.token;
    stopAll();
    eng.mode = 'loading';
    eng.label = 'LOADING…';
    isPlaying = true;
    rawSet('vibeLast', id);
    remember(id);
    syncUI();
    const src = await resolveSource(t);
    if (token !== eng.token) return;
    if (!src) return startSim();
    eng.mode = 'audio';
    eng.label = src.label;
    audio.src = src.url;
    audio.volume = muted ? 0 : vol / 100;
    audio.ontimeupdate = tick;
    audio.onloadedmetadata = tick;
    audio.onended = onEnded;
    audio.onerror = () => {
      if (token !== eng.token) return;
      if (!t.audio) {
        const c = read('vibePreviewCache', {});
        delete c[t.id];
        write('vibePreviewCache', c);
      }
      startSim();
    };
    try {
      await audio.play();
    } catch (err) {
      if (token !== eng.token) return;
      if (err && err.name === 'NotAllowedError') {
        isPlaying = false;
        syncUI();
        toast('Press play to start the music', '▶');
      } else startSim();
      return;
    }
    if (token === eng.token) {
      isPlaying = true;
      syncUI();
    }
  }
  function remember(id) {
    const recent = read('vibeRecent', []).filter((x) => x !== id);
    recent.unshift(id);
    write('vibeRecent', recent.slice(0, 8));
  }
  function togglePlay() {
    if (currentTrack < 0) {
      const id = (playContext.length ? playContext : tracks.map((t) => t.id))[0];
      return loadAndPlay(shuffleOn ? pick(playContext) : id);
    }
    if (eng.mode === 'idle') return loadAndPlay(cur().id, { noHistory: true });
    if (eng.mode === 'loading') return;
    if (isPlaying) {
      isPlaying = false;
      if (eng.mode === 'audio') audio.pause();
      else {
        clearInterval(eng.simTimer);
        eng.simTimer = null;
      }
      syncUI();
    } else if (eng.mode === 'audio') {
      audio
        .play()
        .then(() => {
          isPlaying = true;
          syncUI();
        })
        .catch(() => startSim(0));
    } else {
      startSim(eng.simT >= eng.dur ? 0 : eng.simT);
    }
  }
  function nextId(auto) {
    if (playQueue.length) {
      const id = playQueue.shift();
      write('vibeQueue', playQueue);
      renderQueue();
      return id;
    }
    const list = playContext.length ? playContext : tracks.map((t) => t.id);
    const c = cur()?.id;
    if (shuffleOn && list.length > 1) {
      const recent = new Set([c, ...playHistory.slice(-3)]);
      let pool = list.filter((id) => !recent.has(id));
      if (!pool.length) pool = list.filter((id) => id !== c);
      return pick(pool);
    }
    const i = list.indexOf(c);
    const n = i + 1;
    if (n >= list.length) return repeatMode === 'all' || !auto ? list[0] : null;
    return list[n];
  }
  function onEnded() {
    if (repeatMode === 'one' && cur()) return loadAndPlay(cur().id, { noHistory: true });
    const id = nextId(true);
    if (id) return loadAndPlay(id);

    stopAll();
    isPlaying = false;
    eng.mode = 'idle';
    eng.label = 'IDLE';
    syncUI();
    tick();
  }
  const next = () => {
    const id = nextId(false);
    if (id) loadAndPlay(id);
  };
  function prev() {
    if (currentTrack < 0) return;
    if (pos() > 3) return seekTo(0);
    const id = playHistory.pop();
    if (id) return loadAndPlay(id, { noHistory: true });
    const list = playContext.length ? playContext : tracks.map((t) => t.id);
    const i = list.indexOf(cur().id);
    loadAndPlay(list[(i - 1 + list.length) % list.length], { noHistory: true });
  }
  function seekTo(fraction) {
    if (currentTrack < 0 || eng.mode === 'loading' || eng.mode === 'idle') return;
    fraction = Math.min(1, Math.max(0, fraction));
    if (eng.mode === 'audio') audio.currentTime = fraction * dur();
    else eng.simT = fraction * eng.dur;
    tick();
  }
  const seekBy = (sec) => {
    if (currentTrack >= 0) seekTo((pos() + sec) / dur());
  };
  function setVolume(v, persist = true) {
    vol = Math.min(100, Math.max(0, v));
    if (vol > 0) muted = false;
    audio.volume = muted ? 0 : vol / 100;
    if (persist) rawSet('vibeVolume', vol);
    $('#volume').value = muted ? 0 : vol;
    $('#muteBtn').textContent = muted || vol === 0 ? '🔇' : vol < 50 ? '🔉' : '🔊';
    $('#volume').style.setProperty('--fill', `${muted ? 0 : vol}%`);
  }
  function toggleMute() {
    muted = !muted;
    if (!muted && vol === 0) vol = 60;
    setVolume(vol, false);
  }
  function toggleShuffle(force) {
    shuffleOn = typeof force === 'boolean' ? force : !shuffleOn;
    rawSet('vibeShuffle', shuffleOn ? '1' : '0');
    syncUI();
    renderQueue();
    if (typeof force !== 'boolean') toast(shuffleOn ? 'Shuffle on' : 'Shuffle off', '🔀');
  }
  function cycleRepeat() {
    repeatMode = repeatMode === 'off' ? 'all' : repeatMode === 'all' ? 'one' : 'off';
    rawSet('vibeRepeat', repeatMode);
    syncUI();
    toast({ off: 'Repeat off', all: 'Repeat all', one: 'Repeat this song' }[repeatMode], '🔁');
  }

  const trackBg = (t) => `url("${t.cover}")`;
  function tick() {
    const d = dur(),
      p = Math.min(pos(), d);
    const pct = d ? (p / d) * 100 : 0;
    const shown = currentTrack < 0 || (eng.mode === 'idle' && !isPlaying && p === 0) ? 0 : pct;
    $('#progressFill').style.width = shown + '%';
    $('#barFill').style.width = shown + '%';
    $('#nowSeek .vp-seek-fill').style.width = shown + '%';
    const label = fmt(p),
      total = fmt(d);
    $('#timeElapsed').textContent = label;
    $('#timeTotal').textContent = total;
    $('#nowElapsed').textContent = label;
    $('#nowTotal').textContent = total;
    ['#playerSeek', '#barSeek', '#nowSeek'].forEach((sel) => {
      const el = $(sel);
      el.setAttribute('aria-valuenow', Math.round(shown));
      el.setAttribute('aria-valuetext', `${label} of ${total}`);
    });
    const t = cur();
    if (t && t.lyrics && t.lyrics.length) {
      const i = Math.min(t.lyrics.length - 1, Math.floor((pct / 100) * t.lyrics.length));
      const lines = $$('#nowLyrics p');
      lines.forEach((l, n) => l.classList.toggle('lyric-current', n === i));
      const active = lines[i];
      if (active && $('#nowPlayingView').classList.contains('open'))
        active.scrollIntoView({ block: 'center', behavior: reduceMotion() ? 'auto' : 'smooth' });
    }
  }
  function syncUI() {
    const t = cur();
    const playing = isPlaying && eng.mode !== 'idle';
    document.body.classList.toggle('is-playing', playing);
    $$('.record').forEach((r) => r.classList.toggle('is-playing', playing));
    $$('[data-ctl="play"]').forEach((b) => {
      b.textContent = eng.mode === 'loading' ? '…' : playing ? '❚❚' : '▶';
      b.setAttribute('aria-label', playing ? 'Pause' : 'Play');
    });
    $$('[data-ctl="shuffle"]').forEach((b) => {
      b.classList.toggle('on', shuffleOn);
      b.setAttribute('aria-pressed', shuffleOn);
    });
    $$('[data-ctl="repeat"]').forEach((b) => {
      b.classList.toggle('on', repeatMode !== 'off');
      b.setAttribute('aria-pressed', repeatMode !== 'off');
      b.textContent = repeatMode === 'one' ? '🔂' : '🔁';
    });
    const badge = $('#sourceBadge');
    badge.textContent = eng.mode === 'idle' ? (t ? 'READY' : 'IDLE') : eng.label;
    badge.dataset.kind = eng.mode === 'audio' ? 'audio' : eng.mode === 'sim' ? 'demo' : 'idle';
    if (t) {
      $('#playerTitle').textContent = t.title;
      $('#playerArtist').textContent = t.artist;
      $('#playerCover').style.backgroundImage = trackBg(t);
      $$('.record-center-art').forEach((a) => {
        a.src = t.cover;
        a.alt = `${t.title} cover`;
      });
      $('#nowCover').src = t.cover;
      $('#nowCover').alt = `${t.title} album artwork`;
      $('#nowTitle').textContent = t.title;
      $('#nowArtist').textContent = t.artist;
      const liked = likes.includes(t.id);
      $('#nowLike').textContent = liked ? '♥ SAVED TO LIKED SONGS' : '♡ SAVE TO LIKED SONGS';
      const pl = $('#playerLike');
      pl.textContent = liked ? '♥' : '♡';
      pl.classList.toggle('is-liked', liked);
      document.title = playing ? `▶ ${t.title} — V!BE` : document.title.replace(/^▶ /, '');
    } else {
      $('#playerCover').style.backgroundImage = '';
    }
    $$('.album-card').forEach((c) => {
      const on = !!t && c.dataset.id === t.id;
      c.classList.toggle('is-current', on);
      c.classList.toggle('is-playing', on && playing);
    });
    $$('.card-play').forEach((b) => {
      const on = !!t && b.dataset.play === t.id && playing;
      b.textContent = on ? '❚❚' : '▶';
    });
    const q = playQueue.length;
    $('#queueCount').hidden = !q;
    $('#queueCount').textContent = q;
    mediaSession();
    renderTotd();
    if ($('#nowPlayingView').classList.contains('open')) renderNow();
    tick();
  }
  window.vpSyncPlayer = syncUI;
  function mediaSession() {
    if (!('mediaSession' in navigator)) return;
    try {
      const t = cur();
      if (!t) return;
      navigator.mediaSession.metadata = new MediaMetadata({
        title: t.title,
        artist: t.artist,
        album: 'V!BE',
        artwork: [{ src: new URL(t.cover, location.href).href, sizes: '512x512' }],
      });
      navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
      navigator.mediaSession.setActionHandler('play', togglePlay);
      navigator.mediaSession.setActionHandler('pause', togglePlay);
      navigator.mediaSession.setActionHandler('nexttrack', next);
      navigator.mediaSession.setActionHandler('previoustrack', prev);
    } catch {}
  }

  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-ctl]');
    if (!c) return;
    ({ play: togglePlay, next, prev, shuffle: () => toggleShuffle(), repeat: cycleRepeat })[
      c.dataset.ctl
    ]?.();
  });
  $('#playerTitle').addEventListener('click', () => toggleNowPlaying(true));
  $('#playerCover').addEventListener('click', () => toggleNowPlaying(true));
  $('#playerLike').addEventListener('click', () => {
    if (cur()) toggleLike(cur().id);
    else toast('Pick a track first', '♪');
  });
  $('#muteBtn').addEventListener('click', toggleMute);
  $('#volume').addEventListener('input', (e) => setVolume(Number(e.target.value)));
  $('#queueBtn').addEventListener('click', () => toggleQueue());
  $('#sourceBadge').addEventListener('click', () => {
    previewsOn = !previewsOn;
    rawSet('vibePreviews', previewsOn ? '1' : '0');
    toast(
      previewsOn ? 'Online 30s previews on' : 'Online previews off — using demo timer',
      previewsOn ? '🌐' : '⏱',
    );
  });
  $('#sourceBadge').setAttribute('role', 'button');
  $('#sourceBadge').setAttribute('tabindex', '0');
  $('#sourceBadge').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.target.click();
    }
  });

  function bindSeek(el) {
    const frac = (e) => {
      const r = el.getBoundingClientRect();
      return (e.clientX - r.left) / r.width;
    };
    let drag = false;
    el.addEventListener('pointerdown', (e) => {
      drag = true;
      el.setPointerCapture(e.pointerId);
      seekTo(frac(e));
    });
    el.addEventListener('pointermove', (e) => {
      if (drag) seekTo(frac(e));
    });
    el.addEventListener('pointerup', () => {
      drag = false;
    });
    el.addEventListener('pointercancel', () => {
      drag = false;
    });
    el.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 }[e.key];
      if (step) {
        e.preventDefault();
        e.stopPropagation();
        seekBy(step);
      } else if (e.key === 'Home') {
        e.preventDefault();
        seekTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        seekTo(0.999);
      }
    });
  }
  ['#playerSeek', '#barSeek', '#nowSeek'].forEach((s) => bindSeek($(s)));

  function contextFrom(el, id) {
    const host = el && el.closest('.album-grid, .album-row');
    if (host) {
      const ids = [
        ...new Set([...host.querySelectorAll('.album-card[data-id]')].map((c) => c.dataset.id)),
      ];
      if (ids.includes(id)) return ids;
    }
    return tracks.map((t) => t.id);
  }
  window.playFromUI = (id, el) => {
    if (cur() && cur().id === id && eng.mode !== 'idle') return togglePlay();
    playContext = contextFrom(el, id);
    loadAndPlay(id);
  };
  function playList(ids, { shuffle = false, label = '' } = {}) {
    if (!ids.length) return;
    playContext = [...ids];
    if (shuffle) toggleShuffle(true);
    loadAndPlay(shuffle ? pick(ids) : ids[0]);
    if (label) toast(label, shuffle ? '🔀' : '▶');
  }

  function upcoming(n = 8) {
    const list = playContext.length ? playContext : tracks.map((t) => t.id);
    const c = cur()?.id;
    const i = list.indexOf(c);
    const out = [];
    for (let k = 1; k <= list.length - 1 && out.length < n; k++) {
      const id = list[(i + k + list.length) % list.length];
      if (i + k >= list.length && repeatMode === 'off') break;
      out.push(id);
    }
    return out;
  }
  function addToQueue(id, atFront = false) {
    if (atFront) playQueue.unshift(id);
    else playQueue.push(id);
    write('vibeQueue', playQueue);
    renderQueue();
    syncUI();
    toast(`${atFront ? 'Playing next' : 'Added to queue'}: ${byId(id).title}`, '≡');
  }
  const rowHtml = (t, attrs, extra = '', cls = '') =>
    `<div class="q-row ${cls}" ${attrs}><img src="${t.cover}" alt=""><div><strong>${esc(t.title)}</strong><small>${esc(t.artist)}</small></div>${extra}</div>`;
  function renderQueue() {
    const host = $('#queueBody');
    const t = cur();
    const ups = shuffleOn ? [] : upcoming(8);
    host.innerHTML = `
      <h3>NOW PLAYING</h3>
      ${t ? rowHtml(t, 'data-qnow', '', 'now') : '<p class="helper-caption">Nothing playing yet.</p>'}
      <h3>NEXT IN QUEUE <span>${playQueue.length}</span>${playQueue.length ? '<button class="text-link" data-qclear>CLEAR</button>' : ''}</h3>
      ${playQueue.length ? playQueue.map((id, i) => rowHtml(byId(id), `data-qplay="${i}"`, `<button class="q-x" data-qremove="${i}" aria-label="Remove ${esc(byId(id).title)} from queue">×</button>`)).join('') : '<p class="helper-caption">Use the ⋯ menu on any track to add it here.</p>'}
      <h3>${shuffleOn ? 'SHUFFLE IS ON' : 'NEXT FROM LIST'}</h3>
      ${shuffleOn ? '<p class="helper-caption">The next song is a surprise.</p>' : ups.length ? ups.map((id) => rowHtml(byId(id), `data-id-play="${id}"`)).join('') : '<p class="helper-caption">End of the list.</p>'}`;
  }
  function toggleQueue(open) {
    const d = $('#queueDrawer');
    open = typeof open === 'boolean' ? open : !d.classList.contains('open');
    d.classList.toggle('open', open);
    $('#queueScrim').classList.toggle('open', open);
    d.setAttribute('aria-hidden', String(!open));
    if (open) {
      renderQueue();
      $('#closeQueue').focus();
    }
    syncBodyLock();
  }
  window.toggleQueue = toggleQueue;
  $('#closeQueue').addEventListener('click', () => toggleQueue(false));
  $('#queueScrim').addEventListener('click', () => toggleQueue(false));
  $('#queueBody').addEventListener('click', (e) => {
    const rm = e.target.closest('[data-qremove]');
    if (rm) {
      e.stopPropagation();
      playQueue.splice(Number(rm.dataset.qremove), 1);
      write('vibeQueue', playQueue);
      renderQueue();
      return syncUI();
    }
    if (e.target.closest('[data-qclear]')) {
      playQueue = [];
      write('vibeQueue', playQueue);
      renderQueue();
      return syncUI();
    }
    const qp = e.target.closest('[data-qplay]');
    if (qp) {
      const [id] = playQueue.splice(Number(qp.dataset.qplay), 1);
      write('vibeQueue', playQueue);
      return loadAndPlay(id);
    }
    const ip = e.target.closest('[data-id-play]');
    if (ip) loadAndPlay(ip.dataset.idPlay);
  });

  window.trackMenu = (id) => {
    const t = byId(id);
    if (!t) return;
    const inPlaylist =
      activeLibraryList !== 'liked' && $('#page-library').classList.contains('active')
        ? userPlaylists.find((p) => p.id === activeLibraryList && p.tracks.includes(id))
        : null;
    const liked = likes.includes(id);
    const d = openDialog({
      title: t.title,
      sub: `${t.artist} · ${t.genre}`,
      html: `<div class="menu-list">
        <button data-m="play">▶ <span>PLAY NOW</span></button>
        <button data-m="next">⏭ <span>PLAY NEXT</span></button>
        <button data-m="queue">≡ <span>ADD TO QUEUE</span></button>
        <button data-m="playlist">＋ <span>ADD TO PLAYLIST…</span></button>
        <button data-m="like">${liked ? '♥' : '♡'} <span>${liked ? 'REMOVE FROM LIKED' : 'SAVE TO LIKED SONGS'}</span></button>
        <button data-m="five">★ <span>${topFive.includes(id) ? 'REMOVE FROM TOP FIVE' : 'ADD TO TOP FIVE'}</span></button>
        <button data-m="details">ℹ <span>VIEW DETAILS</span></button>
        <button data-m="share">⧉ <span>COPY SHARE TEXT</span></button>
        ${inPlaylist ? `<button data-m="remove" class="danger">✕ <span>REMOVE FROM “${esc(inPlaylist.name)}”</span></button>` : ''}
      </div>`,
    });
    d.addEventListener('click', (e) => {
      const b = e.target.closest('[data-m]');
      if (!b) return;
      const action = b.dataset.m;
      closeDialog();
      if (action === 'play') {
        playContext = tracks.map((x) => x.id);
        loadAndPlay(id);
      } else if (action === 'next') addToQueue(id, true);
      else if (action === 'queue') addToQueue(id);
      else if (action === 'playlist') pickPlaylist(id);
      else if (action === 'like') toggleLike(id);
      else if (action === 'five') {
        if (topFive.includes(id)) topFive = topFive.filter((x) => x !== id);
        else if (topFive.length >= 5) return toast('Your top five is full — remove one first', '★');
        else topFive.push(id);
        saveFive();
        toast(
          topFive.includes(id) ? `Added “${t.title}” to your top five` : 'Removed from top five',
          '★',
        );
      } else if (action === 'details') openTrackDetail(t);
      else if (action === 'share')
        copyText(`🎧 ${t.title} — ${t.artist}  ·  found on V!BE`).then(() =>
          toast('Copied to clipboard', '⧉'),
        );
      else if (action === 'remove') {
        inPlaylist.tracks = inPlaylist.tracks.filter((x) => x !== id);
        savePlaylists();
        renderLibrary();
        toast(`Removed from ${inPlaylist.name}`, '✕');
      }
    });
  };
  function pickPlaylist(trackId) {
    const t = byId(trackId);
    const draw = () => {
      const body = $('#vpDialogHost .vp-dialog-body');
      body.innerHTML = `<div class="menu-list">${userPlaylists.map((p) => `<button data-pl="${esc(p.id)}" class="${p.tracks.includes(trackId) ? 'on' : ''}">${p.tracks.includes(trackId) ? '✓' : '＋'} <span>${esc(p.name)}</span><small>${p.tracks.length}</small></button>`).join('') || '<p class="helper-caption">No playlists yet.</p>'}
        <button data-pl-new class="accent">✦ <span>NEW PLAYLIST…</span></button></div><div class="vp-dialog-actions"><button class="btn lime" data-dialog-close>DONE</button></div>`;
    };
    const d = openDialog({ title: 'Add to playlist', sub: t.title, html: '' });
    draw();
    d.addEventListener('click', async (e) => {
      const row = e.target.closest('[data-pl]');
      if (row) {
        const p = userPlaylists.find((x) => x.id === row.dataset.pl);
        if (p.tracks.includes(trackId)) {
          p.tracks = p.tracks.filter((x) => x !== trackId);
          toast(`Removed from ${p.name}`, '✕');
        } else {
          p.tracks.push(trackId);
          toast(`Added to ${p.name}`, '✓');
        }
        savePlaylists();
        renderLibrary();
        draw();
      }
      if (e.target.closest('[data-pl-new]')) {
        closeDialog();
        const p = await createPlaylist(trackId);
        if (p) toast(`Created ${p.name} with “${t.title}”`, '✓');
      }
    });
  }
  async function createPlaylist(firstTrackId) {
    const name = await askName({
      title: 'New playlist',
      sub: 'Give it a name that sounds like a mood.',
      placeholder: 'e.g. Rainy day drive',
      cta: 'CREATE',
    });
    if (!name) return null;
    const p = {
      id: 'playlist-' + Date.now(),
      name: name.toUpperCase().slice(0, 32),
      tracks: firstTrackId ? [firstTrackId] : [],
    };
    userPlaylists.push(p);
    savePlaylists();
    renderLibrary();
    return p;
  }
  $('#createPlaylist').addEventListener('click', async () => {
    const p = await createPlaylist();
    if (p) toast(`Created ${p.name}`, '✓');
  });
  $('#renamePlaylist').addEventListener('click', async () => {
    const p = userPlaylists.find((x) => x.id === activeLibraryList);
    if (!p) return;
    const name = await askName({
      title: 'Rename playlist',
      placeholder: 'Playlist name',
      value: p.name,
      cta: 'RENAME',
    });
    if (name) {
      p.name = name.toUpperCase().slice(0, 32);
      savePlaylists();
      renderLibrary();
    }
  });
  $('#deletePlaylist').addEventListener('click', async () => {
    const p = userPlaylists.find((x) => x.id === activeLibraryList);
    if (!p) return;
    if (
      await confirmBox({
        title: `Delete “${p.name}”?`,
        sub: 'The songs stay in V!BE — only the playlist goes away.',
        cta: 'DELETE',
        danger: true,
      })
    ) {
      userPlaylists = userPlaylists.filter((x) => x.id !== p.id);
      savePlaylists();
      activeLibraryList = 'liked';
      renderLibrary();
      toast('Playlist deleted', '🗑');
    }
  });
  const libraryIds = () => {
    const p = userPlaylists.find((x) => x.id === activeLibraryList);
    return (activeLibraryList === 'liked' ? likes : p ? p.tracks : []).filter(byId);
  };
  $('#libraryPlayAll').addEventListener('click', () =>
    playList(libraryIds(), { label: 'Playing your library' }),
  );
  $('#libraryShuffle').addEventListener('click', () =>
    playList(libraryIds(), { shuffle: true, label: 'Shuffling your library' }),
  );
  $('#cratePlayAll').addEventListener('click', () =>
    playList(
      visibleCrateTracks().map((t) => t.id),
      { label: 'Playing the list' },
    ),
  );
  $('#crateShuffle').addEventListener('click', () =>
    playList(
      visibleCrateTracks().map((t) => t.id),
      { shuffle: true, label: 'Shuffling the list' },
    ),
  );
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-play-artist]');
    if (a) {
      const ids = tracks.filter((t) => t.artist === a.dataset.playArtist).map((t) => t.id);
      closeTrackDetail();
      playList(ids, { label: `Playing ${a.dataset.playArtist}` });
    }
  });

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext)
      return navigator.clipboard.writeText(text).catch(() => legacyCopy(text));
    return Promise.resolve(legacyCopy(text));
  }
  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
    } catch {}
    ta.remove();
  }

  function renderNow() {
    const t = cur();
    const panel = $('#nowLyrics');
    const src = $('#nowSource');
    if (!t) {
      $('#nowPanelEyebrow').textContent = 'UP NEXT';
      $('#nowPanelTitle').textContent = 'KEEP IT SPINNING';
      src.textContent = 'Pick a track to start.';
      panel.innerHTML = '<p class="lyric-current">Nothing playing yet.</p>';
      return;
    }
    src.textContent =
      {
        'YOUR FILE': 'Playing your own audio file.',
        '30s PREVIEW': 'Playing a free 30-second preview.',
        DEMO: 'No audio found for this song, so a silent 30-second demo timer is running. Add an audio file in script.js to play your own music.',
        'LOADING…': 'Finding a preview…',
      }[eng.label] || '';
    if (t.lyrics && t.lyrics.length) {
      $('#nowPanelEyebrow').textContent = 'SING ALONG';
      $('#nowPanelTitle').textContent = 'THE LYRICS CORNER';
      panel.innerHTML = t.lyrics.map((l) => `<p>${esc(l)}</p>`).join('');
    } else {
      $('#nowPanelEyebrow').textContent = 'UP NEXT';
      $('#nowPanelTitle').textContent = 'KEEP IT SPINNING';
      const ups = [...playQueue, ...(shuffleOn ? [] : upcoming(5))].slice(0, 5);
      const similar = tracks
        .filter((x) => x.id !== t.id && (x.artist === t.artist || x.genre === t.genre))
        .slice(0, 4);
      panel.innerHTML = `<p class="lyric-current">${esc(t.title)}</p>
        ${ups.length ? ups.map((id) => `<p class="np-row" data-id-play="${id}">↳ ${esc(byId(id).title)} <small>${esc(byId(id).artist)}</small></p>`).join('') : `<p>${shuffleOn ? 'Shuffle is on — the next song is a surprise.' : 'End of the list.'}</p>`}
        ${similar.length ? `<p class="np-sub">MORE LIKE THIS</p>${similar.map((x) => `<p class="np-row" data-id-play="${x.id}">♪ ${esc(x.title)} <small>${esc(x.artist)}</small></p>`).join('')}` : ''}`;
    }
  }
  window.vpRenderNow = () => {
    renderNow();
    tick();
  };
  $('#nowLyrics').addEventListener('click', (e) => {
    const r = e.target.closest('[data-id-play]');
    if (r) loadAndPlay(r.dataset.idPlay);
  });

  function greeting() {
    const h = new Date().getHours();
    const part =
      h < 5 ? 'STILL UP' : h < 12 ? 'GOOD MORNING' : h < 18 ? 'GOOD AFTERNOON' : 'GOOD EVENING';
    const name = rawGet('vibeProfileName').trim().split(/\s+/)[0];
    const el = $('#vpGreet');
    if (el) el.textContent = `${part}${name ? ', ' + name.toUpperCase() : ''} ✦`;
  }
  window.vpGreeting = greeting;
  function renderTotd() {
    const host = $('#totd');
    if (!host) return;
    const day = Math.floor(new Date(localDay() + 'T00:00:00').getTime() / 864e5);
    const t = tracks[day % tracks.length];
    const liked = likes.includes(t.id);
    const playing = cur() && cur().id === t.id && isPlaying;
    const html = `<img src="${t.cover}" alt="${esc(t.title)} cover"><div class="totd-copy"><span class="eyebrow">TRACK OF THE DAY</span><h2>${esc(t.title)}</h2><p>${esc(t.artist)} · ${esc(t.genre)}</p></div>
      <div class="totd-actions"><button class="btn lime" data-play="${t.id}">${playing ? '❚❚ PAUSE' : '▶ PLAY IT'}</button><button class="chip-btn" data-like="${t.id}" aria-label="${liked ? 'Unlike' : 'Like'}">${liked ? '♥ LIKED' : '♡ LIKE'}</button><button class="chip-btn" data-menu="${t.id}" aria-label="More options">⋯</button></div>`;
    if (host.dataset.sig !== html) {
      host.innerHTML = html;
      host.dataset.sig = html;
    }
  }
  function renderMarquee() {
    const items = tracks
      .map(
        (t) => `<span>${esc(t.title.toUpperCase())} <i>—</i> ${esc(t.artist.toUpperCase())}</span>`,
      )
      .join('<b>✦</b>');
    $('#marqueeTrack').innerHTML =
      `<div>${items}<b>✦</b></div><div aria-hidden="true">${items}<b>✦</b></div>`;
  }
  $$('[data-quick]').forEach((b) =>
    b.addEventListener('click', () => {
      const k = b.dataset.quick,
        all = tracks.map((t) => t.id);
      if (k === 'shuffle') playList(all, { shuffle: true, label: 'Shuffling everything' });
      else if (k === 'surprise') {
        playContext = all;
        loadAndPlay(pick(all));
        toast('Here’s a surprise', '🎲');
      } else if (k === 'liked') {
        const ids = likes.filter(byId);
        ids.length
          ? playList(ids, { label: 'Playing your liked songs' })
          : toast('Like a few songs first — tap the ♡ on any track', '♡');
      }
    }),
  );
  const hero = $('#vinyl-record');
  hero.addEventListener('click', togglePlay);
  hero.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      togglePlay();
    }
  });

  $('#shareVibe').addEventListener('click', () => {
    const chosen = topFive.map(byId).filter(Boolean);
    if (!chosen.length) return toast('Add songs to your top five first', '★');
    const name = rawGet('vibeProfileName').trim() || 'My';
    const text =
      `🎧 ${name === 'My' ? 'My' : name + '’s'} V!BE — top ${chosen.length}\n` +
      chosen.map((t, i) => `${i + 1}. ${t.title} — ${t.artist}`).join('\n');
    copyText(text).then(() => toast('Your vibe is copied — paste it anywhere', '⧉'));
  });

  const MODES = {
    cover: {
      title: 'NAME THAT COVER',
      tape: '✦   NAME THAT COVER   ✦',
      sub: 'THE ART STARTS BLURRY AND SHARPENS AS TIME RUNS OUT. NAME THE SONG.',
      limit: 15,
      kind: 'choice',
    },
    artist: {
      title: 'WHO SINGS IT?',
      tape: '✦   WHO SINGS IT   ✦',
      sub: 'WE SHOW THE TITLE. YOU PICK THE ARTIST.',
      limit: 12,
      kind: 'choice',
    },
    lyric: {
      title: 'FILL IN THE BLANK',
      tape: '✦   LYRIC ATTACK   ✦',
      sub: 'COMPLETE THE LYRIC. TYPE THE MISSING WORD.',
      limit: 25,
      kind: 'typed',
    },
  };
  const ROUND = 5;
  const G = {
    mode: MODES[rawGet('vibeMode')] ? rawGet('vibeMode') : 'cover',
    qs: [],
    i: 0,
    score: 0,
    streak: 0,
    bestStreak: 0,
    correct: 0,
    answered: false,
    hinted: false,
    remaining: 0,
    limit: 15,
    running: false,
    raf: 0,
    last: 0,
    active: false,
  };
  const stat = (k, d = 0) => Number(rawGet(k, d)) || 0;
  function renderGameStats() {
    $('#score').textContent = G.score;
    $('#streak').textContent = G.streak;
    $('#bestRound').textContent = stat('vibeBestRound');
    $('#bestRoundStreak').textContent = stat('vibeBestRoundStreak');
    $('#questionsAnswered').textContent = stat('vibeQuestionsAnswered');
    $('#allTimeScore').textContent = stat('vibeScore');
    $('#questionCount').textContent =
      `${String(Math.min(G.i + 1, G.qs.length || ROUND)).padStart(2, '0')} / ${String(G.qs.length || ROUND).padStart(2, '0')}`;
  }
  function buildQuestions(mode) {
    if (mode === 'cover') {
      const coverCount = {};
      tracks.forEach((t) => {
        coverCount[t.cover] = (coverCount[t.cover] || 0) + 1;
      });
      const pool = tracks.filter((t) => coverCount[t.cover] === 1);
      return shuffled(pool)
        .slice(0, ROUND)
        .map((t) => {
          const wrong = shuffled(
            tracks.filter(
              (x) =>
                x.id !== t.id &&
                x.cover !== t.cover &&
                x.title.toLowerCase() !== t.title.toLowerCase(),
            ),
          ).slice(0, 3);
          const opts = shuffled([t, ...wrong]).map((x) => ({
            label: x.title,
            sub: x.artist,
            ok: x.id === t.id,
          }));
          return {
            type: 'choice',
            track: t,
            prompt: 'WHICH SONG IS THIS?',
            opts,
            reveal: `${t.title} — ${t.artist}`,
          };
        });
    }
    if (mode === 'artist') {
      const artists = [...new Set(tracks.map((t) => t.artist))];
      return shuffled(tracks)
        .slice(0, ROUND)
        .map((t) => {
          const wrong = shuffled(artists.filter((a) => a !== t.artist)).slice(0, 3);
          const opts = shuffled([t.artist, ...wrong]).map((a) => ({
            label: a,
            ok: a === t.artist,
          }));
          return {
            type: 'choice',
            track: t,
            prompt: t.title,
            credit: 'WHO SINGS THIS?',
            opts,
            reveal: `${t.title} — ${t.artist}`,
          };
        });
    }
    return shuffled(LYRIC_BANK)
      .slice(0, ROUND)
      .map((q) => ({
        type: 'typed',
        prompt: q.prompt,
        credit: q.credit,
        answer: q.answer,
        hint: q.hint,
        reveal: q.answer[0].toUpperCase(),
      }));
  }
  function startRound(mode = G.mode) {
    cancelAnimationFrame(G.raf);
    G.running = false;
    G.mode = mode;
    rawSet('vibeMode', mode);
    Object.assign(G, {
      qs: buildQuestions(mode),
      i: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      correct: 0,
    });
    const m = MODES[mode];
    $('#gameTitle').textContent = m.title;
    $('#gameSubtitle').textContent = `${m.sub} +10 PER ANSWER, PLUS SPEED & STREAK BONUSES.`;
    $('#paperTape').innerHTML = m.tape;
    $$('.mode-tab').forEach((b) => {
      const on = b.dataset.mode === mode;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', on);
    });
    showQuestion();
  }
  function showQuestion() {
    const q = G.qs[G.i],
      m = MODES[G.mode];
    G.answered = false;
    G.hinted = false;
    G.limit = m.limit;
    G.remaining = m.limit;
    const paper = $('#gamePaper'),
      cover = $('#gameCover'),
      grid = $('#choiceGrid'),
      form = $('#lyricForm');
    paper.dataset.mode = G.mode;
    $('#lyricPrompt').textContent = q.prompt;
    $('#lyricCredit').textContent = q.type === 'choice' ? q.credit || 'PICK ONE' : q.credit;
    $('#gameFeedback').textContent =
      q.type === 'choice' ? 'PICK AN ANSWER TO PLAY. (KEYS 1–4)' : 'TYPE YOUR ANSWER TO PLAY.';
    $('#gameFeedback').className = '';
    $('#nextQuestion').hidden = true;
    const hint = $('#hintBtn');
    hint.disabled = false;
    hint.hidden = false;
    hint.textContent = q.type === 'choice' ? 'REMOVE 2 WRONG (−3 PTS)' : 'GET A HINT (−3 PTS)';
    if (G.mode === 'cover') {
      cover.hidden = false;
      cover.src = q.track.cover;
      cover.alt = 'Blurred album cover';
      cover.style.filter = 'blur(22px)';
      paper.classList.add('has-cover');
    } else {
      cover.hidden = true;
      paper.classList.remove('has-cover');
    }
    grid.hidden = q.type !== 'choice';
    form.hidden = q.type !== 'typed';
    if (q.type === 'choice') {
      grid.innerHTML = q.opts
        .map(
          (o, i) =>
            `<button class="choice" data-i="${i}"><kbd>${i + 1}</kbd><span>${esc(o.label)}${o.sub ? `<small>${esc(o.sub)}</small>` : ''}</span></button>`,
        )
        .join('');
    } else {
      $('#lyricAnswer').value = '';
      $('#lyricAnswer').disabled = false;
      $('#lyricForm button').disabled = false;
    }
    renderGameStats();
    startTimer();
    if (q.type === 'typed' && G.active) setTimeout(() => $('#lyricAnswer').focus(), 30);
  }
  function startTimer() {
    cancelAnimationFrame(G.raf);
    G.running = G.active;
    G.last = performance.now();
    const loop = (now) => {
      if (!G.running) return;
      G.remaining = Math.max(0, G.remaining - Math.min(0.1, (now - G.last) / 1000));
      G.last = now;
      const pct = (G.remaining / G.limit) * 100;
      const fill = $('#timerFill');
      fill.style.width = pct + '%';
      fill.classList.toggle('low', pct < 30);
      $('#timerText').textContent = `${Math.ceil(G.remaining)}s`;
      const q = G.qs[G.i];
      if (G.mode === 'cover' && !G.answered)
        $('#gameCover').style.filter = `blur(${((22 * pct) / 100).toFixed(1)}px)`;
      if (G.remaining <= 0) {
        G.running = false;
        return resolveAnswer(null);
      }
      G.raf = requestAnimationFrame(loop);
    };
    G.raf = requestAnimationFrame(loop);
  }
  function pauseTimer() {
    G.running = false;
    cancelAnimationFrame(G.raf);
  }
  function resumeTimer() {
    if (G.qs.length && !G.answered) {
      G.running = true;
      G.last = performance.now();
      startTimer();
    }
  }
  function resolveAnswer(choiceIndex, typed = null) {
    if (G.answered) return;
    G.answered = true;
    pauseTimer();
    const q = G.qs[G.i];
    let ok = false;
    if (q.type === 'choice') ok = choiceIndex !== null && q.opts[choiceIndex].ok;
    else ok = typed !== null && q.answer.some((a) => normalize(a) === normalize(typed));
    const fb = $('#gameFeedback');
    let pts = 0;
    if (ok) {
      G.streak++;
      G.correct++;
      G.bestStreak = Math.max(G.bestStreak, G.streak);
      const speed = Math.round((G.remaining / G.limit) * 5);
      const streakBonus = G.streak >= 3 ? 5 : 0;
      pts = Math.max(5, 10 + speed + streakBonus - (G.hinted ? 3 : 0));
      G.score += pts;
      fb.textContent = `THAT’S THE ONE! +${pts} PTS${speed ? ` (SPEED +${speed})` : ''}${streakBonus ? ' · STREAK +5' : ''} ✦`;
      fb.className = 'good';
    } else {
      G.streak = 0;
      fb.textContent =
        (choiceIndex === null && typed === null ? 'TIME’S UP — ' : 'NOT QUITE — ') +
        'THE ANSWER WAS: ' +
        q.reveal.toUpperCase();
      fb.className = 'bad';
    }
    rawSet('vibeScore', stat('vibeScore') + pts);
    rawSet('vibeQuestionsAnswered', stat('vibeQuestionsAnswered') + 1);
    rawSet('vibeBestRoundStreak', Math.max(stat('vibeBestRoundStreak'), G.bestStreak));
    if (q.type === 'choice') {
      $$('#choiceGrid .choice').forEach((b, i) => {
        b.disabled = true;
        b.classList.toggle('right', q.opts[i].ok);
        b.classList.toggle('wrong', i === choiceIndex && !q.opts[i].ok);
      });
      if (G.mode === 'cover') {
        const c = $('#gameCover');
        c.style.filter = 'blur(0)';
      }
      $('#lyricCredit').textContent = q.reveal;
    } else {
      $('#lyricAnswer').disabled = true;
      $('#lyricForm button').disabled = true;
      $('#lyricCredit').textContent = q.credit;
    }
    $('#hintBtn').disabled = true;
    const last = G.i === G.qs.length - 1;
    const n = $('#nextQuestion');
    n.hidden = false;
    n.textContent = last ? 'SEE RESULTS ↗' : 'NEXT QUESTION ↗';
    n.focus({ preventScroll: true });
    $('#timerFill').classList.remove('low');
    renderGameStats();
  }
  function normalize(v) {
    return String(v)
      .toLocaleLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9 ]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }
  function endRound() {
    const total = G.qs.length;
    const prevBest = stat('vibeBestRound');
    const isBest = G.score > prevBest;
    if (isBest) rawSet('vibeBestRound', G.score);
    const ratio = G.correct / total;
    const grade =
      ratio === 1
        ? ['CERTIFIED MELOPHILE', '👑']
        : ratio >= 0.8
          ? ['LYRICS BY HEART', '🔥']
          : ratio >= 0.6
            ? ['SOLID VIBES', '🎧']
            : ratio >= 0.4
              ? ['WARMING UP', '🎶']
              : ['TUNE IN AGAIN', '📻'];
    const d = openDialog({
      title: `${grade[1]} ${grade[0]}`,
      sub: `${MODES[G.mode].title} — round complete`,
      html: `<div class="result-grid"><div><small>SCORE</small><b>${G.score}</b></div><div><small>CORRECT</small><b>${G.correct}/${total}</b></div><div><small>BEST STREAK</small><b>${G.bestStreak}</b></div></div>
        ${isBest && G.score > 0 ? '<p class="new-best">★ NEW PERSONAL BEST ★</p>' : `<p class="helper-caption">Your best round is ${Math.max(prevBest, G.score)} pts.</p>`}
        <div class="vp-dialog-actions wrap"><button class="btn ghost" data-r="copy">COPY SCORE</button><button class="btn ghost" data-r="mode">CHANGE MODE</button><button class="btn lime" data-r="again" data-autofocus>PLAY AGAIN ↗</button></div>`,
    });
    d.addEventListener('click', (e) => {
      const b = e.target.closest('[data-r]');
      if (!b) return;
      if (b.dataset.r === 'copy')
        return copyText(
          `🎤 V!BE ${MODES[G.mode].title}: ${G.correct}/${total} · ${G.score} pts · best streak ${G.bestStreak}`,
        ).then(() => toast('Score copied', '⧉'));
      closeDialog();
      if (b.dataset.r === 'again') startRound(G.mode);
      if (b.dataset.r === 'mode') {
        const order = Object.keys(MODES);
        startRound(order[(order.indexOf(G.mode) + 1) % order.length]);
      }
    });
    renderGameStats();
  }
  $('#nextQuestion').addEventListener('click', () => {
    if (G.i === G.qs.length - 1) return endRound();
    G.i++;
    showQuestion();
  });
  $('#choiceGrid').addEventListener('click', (e) => {
    const b = e.target.closest('.choice');
    if (b && !b.disabled) resolveAnswer(Number(b.dataset.i));
  });
  $('#lyricForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (G.answered) return;
    const v = $('#lyricAnswer').value;
    if (!v.trim()) {
      $('#gameFeedback').textContent = 'TYPE AN ANSWER FIRST.';
      return;
    }
    resolveAnswer(null, v);
  });
  $('#hintBtn').addEventListener('click', () => {
    if (G.answered || G.hinted) return;
    const q = G.qs[G.i];
    G.hinted = true;
    if (q.type === 'choice') {
      const wrong = shuffled(q.opts.map((o, i) => i).filter((i) => !q.opts[i].ok)).slice(0, 2);
      wrong.forEach((i) => {
        const b = $(`#choiceGrid .choice[data-i="${i}"]`);
        b.disabled = true;
        b.classList.add('eliminated');
      });
      $('#gameFeedback').textContent = 'TWO WRONG ANSWERS REMOVED. ANSWERS WORTH 3 FEWER POINTS.';
    } else {
      $('#gameFeedback').textContent = 'HINT: ' + q.hint;
    }
    $('#hintBtn').disabled = true;
  });
  $('#restartGame').addEventListener('click', () => startRound(G.mode));
  $$('.mode-tab').forEach((b) => b.addEventListener('click', () => startRound(b.dataset.mode)));

  window.vpOnPage = (page) => {
    G.active = page === 'lyric';
    if (G.active) {
      if (!G.qs.length) startRound(G.mode);
      else {
        renderGameStats();
        resumeTimer();
      }
    } else pauseTimer();
    if (booted) $('#mainContent').focus({ preventScroll: true });
  };
  function showShortcuts() {
    const rows = [
      ['Space', 'Play / pause'],
      ['← →', 'Seek 5 seconds'],
      ['Shift + ← →', 'Previous / next song'],
      ['N / P', 'Next / previous song'],
      ['L', 'Like current song'],
      ['S', 'Shuffle'],
      ['R', 'Repeat'],
      ['M', 'Mute'],
      ['Q', 'Open queue'],
      ['/', 'Search tracks'],
      ['1 – 4', 'Answer in the game'],
      ['?', 'This list'],
    ];
    openDialog({
      title: 'Keyboard shortcuts',
      html: `<dl class="kbd-list">${rows
        .map(
          ([k, v]) =>
            `<div><dt>${k
              .split(' ')
              .map((x) => (['+', '/', '–'].includes(x) ? x : `<kbd>${x}</kbd>`))
              .join(' ')}</dt><dd>${v}</dd></div>`,
        )
        .join('')}</dl>
      <p class="helper-caption">Tip: click the badge in the player (PREVIEW / DEMO) to switch online previews on or off.</p>`,
    });
  }
  $('#shortcutsBtn').addEventListener('click', showShortcuts);
  document.addEventListener('keydown', (e) => {
    if (
      e.ctrlKey ||
      e.metaKey ||
      e.altKey ||
      typing(e.target) ||
      $('#vpDialogHost').classList.contains('open')
    )
      return;
    const onControl = !!e.target.closest(
      'button, a, [role="slider"], [role="button"], [role="tab"], summary',
    );
    const k = e.key;
    if (k === ' ' && !onControl) {
      e.preventDefault();
      return togglePlay();
    }
    if (k === 'ArrowRight') {
      if (e.shiftKey) return next();
      if (!onControl) return seekBy(5);
    }
    if (k === 'ArrowLeft') {
      if (e.shiftKey) return prev();
      if (!onControl) return seekBy(-5);
    }
    const lower = k.toLowerCase();
    if (
      /^[1-4]$/.test(k) &&
      $('#page-lyric').classList.contains('active') &&
      !G.answered &&
      !$('#choiceGrid').hidden
    ) {
      const b = $(`#choiceGrid .choice[data-i="${Number(k) - 1}"]`);
      if (b && !b.disabled) return b.click();
    }
    if (lower === 'n') return next();
    if (lower === 'p') return prev();
    if (lower === 'l') {
      if (cur()) toggleLike(cur().id);
      return;
    }
    if (lower === 's') return toggleShuffle();
    if (lower === 'r') return cycleRepeat();
    if (lower === 'm') return toggleMute();
    if (lower === 'q') return toggleQueue();
    if (k === '/') {
      e.preventDefault();
      return $('#searchJump').click();
    }
    if (k === '?') return showShortcuts();
  });

  let booted = false;
  setVolume(vol, false);
  greeting();
  renderMarquee();
  renderTotd();
  const last = byId(rawGet('vibeLast'));
  if (last) {
    currentTrack = tracks.indexOf(last);
  }
  syncUI();
  const initial = location.hash.slice(1);
  if (initial && initial !== 'home') go(initial, { fromHistory: true, instant: true });
  else vpOnPage('home');
  renderGameStats();
  booted = true;
})();
