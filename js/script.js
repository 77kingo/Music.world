// Simple Music Player script (HTMLAudio API)
const playlist = [
  { id: "t1", title_en: "Dream Loop", title_ne: "ड्रीम लूप", artist_en: "Saurav", artist_ne: "सौरव", src: "/assets/audio/track1  (1).mp3", cover: "assets/covers/cover1.svg" },
  { id: "t2", title_en: "Skyline", title_ne: "स्काइलाइन", artist_en: "Saurav", artist_ne: "सौरव", src: "/assets/audio/track1  (10).mp3", cover: "assets/covers/cover2.svg" },
  { id: "t3", title_en: "Neptune", title_ne: "नेप्च्यून", artist_en: "Saurav", artist_ne: "सौरव", src: "/assets/audio/track1  (11).mp3", cover: "assets/covers/cover3.svg" },
  { id: "t3", title_en: "Neptune", title_ne: "नेप्च्यून", artist_en: "Saurav", artist_ne: "सौरव", src: "/assets/audio/track1  (12).mp3", cover: "/assets/covers/ai-generated-8567846_1280.png" },
{ id: "t1", title_en: "Dream Loop", title_ne: "ड्रीम लूप", artist_en: "Saurav", artist_ne: "सौरव", src: "/assets/audio/track1  (13).mp3", cover: "/assets/covers/blogs-music-2646784_1280.png" },
 { id: "t1", title_en: "Dream Loop", title_ne: "ड्रीम लूप", artist_en: "Saurav", artist_ne: "सौरव", src: "/assets/audio/track1  (14).mp3", cover: "/assets/covers/cat-8037321_1280.jpg" },
{id:    "t4", title_en: "Dream lopp", title_ne:"ड्रीम लूप", artist_en: "Saurav", artist_: "सौरव", src:"/assets/audio/track1  (15).mp3", cover:"/assets/covers/dark-4736238_1280.jpg"},
{id:   "t5",  title_en: "Dream loop",title_ne: "ड्रीम लूप",artist_en: "Saurav", artist_ne: "सौरव",src:"/assets/audio/track1  (16).mp3", cover:"/assets/covers/darkness-3144595_1280.jpg"},
{ id: "t1", title_en: "Dream Loop", title_ne: "ड्रीम लूप", artist_en: "Saurav", artist_ne: "सौरव", src: "/assets/audio/track1  (9).mp3", cover: "/assets/covers/drums-745077_1280.jpg" },
{ id: "t1", title_en: "Dream Loop", title_ne: "ड्रीम लूप", artist_en: "Saurav", artist_ne: "सौरव", src: "/assets/audio/track1  (8).mp3", cover: "/assets/covers/guitar-2057556_1280.jpg" },
{ id: "t1", title_en: "Dream Loop", title_ne: "ड्रीम लूप", artist_en: "Saurav", artist_ne: "सौरव", src: "/assets/audio/track1  (7).mp3", cover: "/assets/covers/microphone-6069470_1280.jpg" },
{ id: "t1", title_en: "Dream Loop", title_ne: "ड्रीम लूप", artist_en: "Saurav", artist_ne: "सौरव", src: "/assets/audio/track1  (6).mp3", cover: "/assets/covers/music-2438748_1280.jpg" },
{ id: "t1", title_en: "Dream Loop", title_ne: "ड्रीम लूप", artist_en: "Saurav", artist_ne: "सौरव", src: "/assets/audio/track1  (5).mp3", cover: "/assets/covers/music-3510326_1280.jpg" },
{ id: "t1", title_en: "Dream Loop", title_ne: "ड्रीम लूप", artist_en: "Saurav", artist_ne: "सौरव", src: "/assets/audio/track1  (4).mp3", cover: "/assets/covers/OIP (1).webp" },
{ id: "t1", title_en: "Dream Loop", title_ne: "ड्रीम लूप", artist_en: "Saurav", artist_ne: "सौरव", src: "/assets/audio/track1  (2).mp3", cover: "/assets/covers/OIP.webp" },
];

const i18n = {
  en: {
    playlists_title: "Playlists",
    now_playing: "Now Playing",
    play: "Play ▸",
    pause: "Pause ❚❚",
    next: "Next",
    prev: "Prev",
    volume: "Volume"
  },
  ne: {
    playlists_title: "प्लेलिस्ट",
    now_playing: "अब प्ले हुँदैछ",
    play: "प्ले गर्नुहोस् ▸",
    pause: "रोक्नुहोस् ❚❚",
    next: "अर्को",
    prev: "अघिल्लो",
    volume: "भोल्युम"
  }
};

// DOM refs
const playlistEl = document.getElementById('playlist');
const coverImg = document.getElementById('cover-img');
const trackTitle = document.getElementById('track-title');
const trackArtist = document.getElementById('track-artist');
const nowPlayingLabel = document.getElementById('now-playing');

const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const progress = document.getElementById('progress');
const progressFilled = document.getElementById('progress-filled');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volume');
const playbackSpeed = document.getElementById('playback-speed');
const langSelect = document.getElementById('lang-select');
const coverWrap = document.querySelector('.cover-wrap');
const appTitle = document.getElementById('app-title');
const appSub = document.getElementById('app-sub');

let currentIndex = 0;
let audio = new Audio();
let isPlaying = false;

// load language preference
const savedLang = localStorage.getItem('music_lang') || 'en';
langSelect.value = savedLang;

// initialize
function init(){
  renderPlaylist();
  loadTrack(currentIndex);
  attachListeners();
  applyI18n(savedLang);
  volumeSlider.value = 0.8;
  audio.volume = parseFloat(volumeSlider.value);
  playbackSpeed.value = 1;
  audio.playbackRate = 1;
}

function renderPlaylist(){
  playlistEl.innerHTML = '';
  playlist.forEach((t, idx) => {
    const li = document.createElement('li');
    li.dataset.index = idx;
    li.innerHTML = `<img src="${t.cover}" alt="${t.title_en} cover"><div><strong class="title">${escapeHtml(t.title_en)}</strong><div class="muted small artist">${escapeHtml(t.artist_en)}</div></div>`;
    li.addEventListener('click', () => {
      loadTrack(idx);
      playAudio();
    });
    playlistEl.appendChild(li);
  });
  highlightActive();
}

function loadTrack(index){
  currentIndex = index;
  const t = playlist[currentIndex];
  audio.src = t.src;
  audio.load();
  coverImg.src = t.cover;
  trackTitle.textContent = getText(t, 'title');
  trackArtist.textContent = getText(t, 'artist');
  highlightActive();
  // when metadata loaded, show duration
  audio.onloadedmetadata = () => {
    durationEl.textContent = formatTime(audio.duration);
  };
}

function playAudio(){
  audio.play().then(() => {
    isPlaying = true;
    playBtn.textContent = i18n[langSelect.value].pause;
    coverWrap.classList.add('cover-rotating');
  }).catch(err => console.warn('Play prevented', err));
}

function pauseAudio(){
  audio.pause();
  isPlaying = false;
  playBtn.textContent = i18n[langSelect.value].play;
  coverWrap.classList.remove('cover-rotating');
}

function togglePlay(){
  if(isPlaying){ pauseAudio(); }
  else { playAudio(); }
}

// events and controls
function attachListeners(){
  playBtn.addEventListener('click', togglePlay);
  prevBtn.addEventListener('click', () => { skip(-1); });
  nextBtn.addEventListener('click', () => { skip(1); });
  audio.ontimeupdate = updateProgress;
  audio.onended = () => { skip(1); };
  progress.addEventListener('click', seek);
  volumeSlider.addEventListener('input', (e) => { audio.volume = parseFloat(e.target.value); });
  playbackSpeed.addEventListener('change', (e) => { audio.playbackRate = parseFloat(e.target.value); });
  langSelect.addEventListener('change', () => {
    localStorage.setItem('music_lang', langSelect.value);
    applyI18n(langSelect.value);
    renderPlaylist(); // re-render to update text in selected language
  });
  // keyboard: space toggles play/pause
  document.addEventListener('keydown', (e) => {
    if(e.code === 'Space' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA'){
      e.preventDefault();
      togglePlay();
    }
  });
}

function skip(dir){
  currentIndex = (currentIndex + dir + playlist.length) % playlist.length;
  loadTrack(currentIndex);
  playAudio();
}

function updateProgress(){
  if(!audio.duration) return;
  const percent = (audio.currentTime / audio.duration) * 100;
  progressFilled.style.width = percent + '%';
  currentTimeEl.textContent = formatTime(audio.currentTime);
}

function seek(e){
  const rect = progress.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const pct = x / rect.width;
  if(audio.duration){ audio.currentTime = pct * audio.duration; updateProgress(); }
}

function highlightActive(){
  Array.from(playlistEl.children).forEach(li => li.classList.remove('active'));
  const active = playlistEl.querySelector(`li[data-index="${currentIndex}"]`);
  if(active) active.classList.add('active');
}

// helpers
function formatTime(sec){
  if(!isFinite(sec)) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2,'0');
  return `${m}:${s}`;
}

function getText(item, field){
  const lang = langSelect.value || localStorage.getItem('music_lang') || 'en';
  if(field === 'title') return item['title_' + lang] || item.title_en;
  if(field === 'artist') return item['artist_' + lang] || item.artist_en;
  return '';
}

function escapeHtml(text){ return String(text).replace(/[&<>"']/g, function(m){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]; }); }

function applyI18n(lang){
  document.querySelector('[data-i18n="now_playing"]').textContent = i18n[lang].now_playing;
  document.querySelector('[data-i18n="playlists_title"]').textContent = i18n[lang].playlists_title;
  playBtn.textContent = isPlaying ? i18n[lang].pause : i18n[lang].play;
}

document.addEventListener('DOMContentLoaded', init);
