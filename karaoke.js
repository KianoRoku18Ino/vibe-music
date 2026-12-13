(() => {
  const $k = (id) => document.getElementById(id);
  const audio = $k('karaokeAudio');

  if (!audio || typeof tracks === 'undefined') return;

  let vocalUrl = '';
  let instrumentalUrl = '';
  let instrumentalOn = false;
  let activeAudioKind = 'vocal';

  const trackSelect = $k('karaokeTrackSelect');
  const trackGrid = $k('karaokeTrackGrid');
  const lyrics = $k('karaokeLyrics');
  const playBtn = $k('karaokePlay');
  const modeBtn = $k('karaokeInstrumentalToggle');
  const status = $k('karaokeStatus');

  const fmt = (value) => {
    if (!Number.isFinite(value)) return '0:00';

    const m = Math.floor(value / 60);
    const s = Math.floor(value % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  trackSelect.innerHTML = tracks
    .map((t) => `<option value="${t.id}">${t.title} — ${t.artist}</option>`)
    .join('');

  if (trackGrid) {
    trackGrid.innerHTML = tracks
      .map(
        (t) =>
          `<button class="karaoke-track-card" type="button" data-karaoke-pick="${t.id}" aria-label="Choose ${t.title} by ${t.artist}"><img src="${t.cover}" alt="${t.title} cover art" loading="lazy"><span><strong>${t.title}</strong><small>${t.artist}</small></span></button>`,
      )
      .join('');
  }

  function current() {
    return tracks.find((t) => t.id === trackSelect.value) || tracks[0];
  }

  function loadTrack() {
    const t = current();
    if (!t) return;

    $k('karaokeCover').src = t.cover;
    $k('karaokeCover').alt = `${t.title} cover`;
    $k('karaokeTitle').textContent = t.title;
    $k('karaokeArtist').textContent = t.artist;
    lyrics.value = localStorage.getItem(`vibeKaraokeLyrics_${t.id}`) || '';

    if (trackGrid) {
      trackGrid.querySelectorAll('[data-karaoke-pick]').forEach((card) => {
        card.classList.toggle('active', card.dataset.karaokePick === t.id);
      });
    }

    status.textContent = 'Add an audio file to begin. Your files stay on this device.';
  }

  function setSource(kind, autoplay = false) {
    const url = kind === 'instrumental' ? instrumentalUrl : vocalUrl;
    if (!url) {
      status.textContent =
        kind === 'instrumental'
          ? 'Load an instrumental file first.'
          : 'Choose an audio file to start your session.';
      return;
    }

    const wasPlaying = !audio.paused;
    audio.src = url;
    activeAudioKind = kind;
    audio.load();
    modeBtn.querySelector('b').textContent = kind === 'instrumental' ? 'ON' : 'OFF';
    modeBtn.setAttribute('aria-pressed', String(kind === 'instrumental'));

    if (autoplay || wasPlaying) {
      audio
        .play()
        .then(() => {
          playBtn.textContent = 'Ⅱ';
        })
        .catch(() => {
          status.textContent = 'Press play to start your audio.';
        });
    }

    status.textContent =
      kind === 'instrumental'
        ? 'Instrumental backing track loaded.'
        : 'Original / vocal audio loaded.';
  }

  if (trackGrid) {
    trackGrid.addEventListener('click', (e) => {
      const card = e.target.closest('[data-karaoke-pick]');
      if (!card) return;

      trackSelect.value = card.dataset.karaokePick;
      trackSelect.dispatchEvent(new Event('change'));
    });
  }

  trackSelect.addEventListener('change', () => {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    playBtn.textContent = '▶';
    instrumentalOn = false;
    modeBtn.disabled = !instrumentalUrl;
    modeBtn.querySelector('b').textContent = 'OFF';
    modeBtn.setAttribute('aria-pressed', 'false');
    loadTrack();
  });

  $k('karaokeVocalFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (vocalUrl) URL.revokeObjectURL(vocalUrl);
    vocalUrl = URL.createObjectURL(file);
    instrumentalOn = false;
    setSource('vocal');
  });

  $k('karaokeInstrumentalFile').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (instrumentalUrl) URL.revokeObjectURL(instrumentalUrl);
    instrumentalUrl = URL.createObjectURL(file);
    modeBtn.disabled = false;
    status.textContent =
      'Instrumental track ready. Switch on Instrumental Mode when you want to sing.';
  });

  modeBtn.addEventListener('click', () => {
    if (modeBtn.disabled) return;

    instrumentalOn = !instrumentalOn;
    setSource(instrumentalOn ? 'instrumental' : 'vocal', true);
  });

  playBtn.addEventListener('click', () => {
    if (!audio.src) {
      status.textContent = 'Load your audio file first.';
      return;
    }

    if (audio.paused) {
      audio
        .play()
        .then(() => {
          playBtn.textContent = 'Ⅱ';
        })
        .catch(() => {
          status.textContent = 'This audio file could not be played. Try another format.';
        });
    } else {
      audio.pause();
      playBtn.textContent = '▶';
    }
  });

  audio.addEventListener('timeupdate', () => {
    $k('karaokeCurrentTime').textContent = fmt(audio.currentTime);
    $k('karaokeSeek').value = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
  });

  audio.addEventListener('loadedmetadata', () => {
    $k('karaokeDuration').textContent = fmt(audio.duration);
  });

  audio.addEventListener('ended', () => {
    playBtn.textContent = '▶';
  });

  audio.addEventListener('error', () => {
    status.textContent = 'Unable to read that audio file. Please try an MP3, WAV, or M4A file.';
    playBtn.textContent = '▶';
  });

  $k('karaokeSeek').addEventListener('input', (e) => {
    if (audio.duration) {
      audio.currentTime = audio.duration * (Number(e.target.value) / 100);
    }
  });

  lyrics.addEventListener('input', () => {
    const t = current();
    if (t) {
      localStorage.setItem(`vibeKaraokeLyrics_${t.id}`, lyrics.value);
    }
  });

  $k('karaokeClearLyrics').addEventListener('click', () => {
    const t = current();
    lyrics.value = '';

    if (t) {
      localStorage.removeItem(`vibeKaraokeLyrics_${t.id}`);
    }
  });

  loadTrack();
})();
