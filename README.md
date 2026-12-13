# V!BE

V!BE is a Spotify-inspired music website built with plain HTML, CSS, and JavaScript. It was made by Group V!BE for the CC101 final project at Quezon City University.

## Features

- **Home**: hero section, daily visit streak with a 7-day tracker, and featured track rows
- **Tracks**: search and genre filters across the full track list, with a track details view
- **Library**: liked songs and playlists you create, with an in-page playlist picker
- **My Profile**: display name, bio, favorite genres, a Top 5 of favorite songs, top artists, and theme settings
- **Lyric Attack**: a fill-in-the-blank lyric game with points, streaks, and hints
- **Karaoke Studio**: choose a song, load your own vocal and instrumental audio files, and sing along
- **Player bar**: play queue, shuffle, repeat, volume control, and short audio previews when available
- **Six color themes** that are remembered between visits
- **Demo accounts** that are stored in the browser only

## Run locally

Open `index.html` in a modern browser. No build step or installation is needed. An internet connection is needed for the cover images and audio previews that come from outside services.

## Deploy

V!BE is a static site. On Vercel, import the repository, choose the **Other** framework preset, and leave the build command and output directory empty. GitHub Pages also works with the repository root as the source.

## Project structure

```
index.html        Page structure
style.css         Main styles and themes
extra-style.css   Additional components and layout
karaoke.css       Karaoke Studio styles
script.js         Core data, rendering, profile, and game logic
extra-script.js   Player engine, queue, previews, and dialogs
karaoke.js        Karaoke Studio logic
assets/           Cover images, vinyl image, and local font files
```

## How data is saved

Everything a user saves, such as likes, playlists, the Top 5, scores, streaks, theme, and demo accounts, is stored in the browser with `localStorage` under keys that start with `vibe`. Nothing is sent to a server, and the data stays on that device and browser.

## Credits and sources

- **Inspiration:** the layout and feature ideas come from [Spotify](https://open.spotify.com). No Spotify code, audio, or data is used.
- **Audio previews:** the [iTunes Search API](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/iTuneSearchAPI/) provided by Apple.
- **Cover art:** images belong to their respective artists and labels. They come from the local `assets` folder and from public image hosts including Apple Music, Cover Art Archive, and others.
- **Fonts:** Anton, Space Mono, Elsie, and Karla, used under the SIL Open Font License. The license files are included in `assets/Fonts`.
- **Disclaimer:** song titles, artist names, and cover art belong to their owners and are used for educational purposes in a class project. This site is not for sale or commercial use.
