# Simple Music Playlist UI — Template

This project is a simple music player UI built with HTML, CSS and the HTMLAudio API.
Features:
- Playlists with album covers
- Play / Pause / Next / Previous controls
- Progress bar with seek
- Volume and playback speed controls
- Simple cover animation while playing
- Language switcher (English / Nepali) saved to localStorage
- Sample WAV files included (short tones) — replace with your own tracks easily
- Ready for GitHub Pages deployment

## How to run locally
1. Unzip the `music_player.zip` file.
2. Open `index.html` in your browser (Chrome/Firefox/Edge). No server required.

## Customize
- Replace the sample audio files in `assets/audio/` with your own audio (supported: WAV/MP3/Ogg). Keep file paths in `js/script.js` playlist array updated if you rename files.
- Update cover images in `assets/covers/` (SVG or PNG/JPG) and change `cover` path in the playlist entries if needed.
- Edit `playlist` array in `js/script.js` to change titles/artists and add more tracks.

## Deploy to GitHub Pages
1. Create a new GitHub repository (e.g. `music-player`).
2. Push the project to the `main` branch (root). Example commands:
```bash
git init
git add .
git commit -m "Initial commit: music player"
git branch -M main
git remote add origin https://github.com/your-username/music-player.git
git push -u origin main
```
3. On GitHub: go to **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)` and save. Your site will be available at `https://your-username.github.io/music-player/` (or similar).

## Notes
- The included sample audio files are short generated WAV tones to demonstrate functionality; replace them with real music files (ensure you have the rights to publish them).
- If you add MP3 files and they don't play locally due to browser codec support, test across browsers.
- To use real album art, replace the SVGs in `assets/covers/` with your images and keep file names consistent.

Enjoy! Want me to inject your track list or add playlists persistence to localStorage?