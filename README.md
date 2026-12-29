# Zigzag

**Public beta candidate · AREL — The Game Project**

Guide a glowing ball down a winding neon path. The ball moves automatically. Each direction change earns a point, and one collision ends the run.

[Play Zigzag on GitHub Pages](https://dzareldeveloper.github.io/zigzag-game/) · [Original single-file source](https://github.com/DzarelDeveloper/Game-Web/blob/main/ZigZag.html)

## How to play

1. Use the arrows to choose a ball color, then press Play.
2. Tap the track, click, or press Space to turn. Aim for the center of a corner.
3. After Game Over, tap or press Space to return to the menu and start again.

Your best score and ball color stay in this browser under `zhscore` and `zplayerBg` when local storage is available. Portrait mode gives you the largest play area on a phone.

## Screenshots

| Pick a color | Follow the track |
| :---: | :---: |
| <img src="./docs/menu.png" width="240" alt="Blue ball between two selection arrows above Play"> | <img src="./docs/play.png" width="240" alt="Green ball moving along the neon track"> |

## Run locally

Keep `index.html`, `style.css` and `main.js` together. Open the HTML file or serve this folder with a static HTTP server for consistent browser storage. No build step or package manager is required.

## About this beta

Zigzag is the game featured in Season 2 of **AREL — The Game Project**, an Indonesian animation series about programming a game for Zemah. This edition splits DzarelDeveloper’s original ZigZag.html into HTML, CSS and JavaScript. It keeps the Canvas 2D renderer, particle effects, generated track and original scoring rules.

Audio cues use Web Audio after interaction. Third-party recordings are excluded. The original Teko typeface is requested from Google Fonts with system fallbacks. Browser storage and audio availability depend on device settings.

Code by Muhamad Dzarel Alghifari (DzarelDeveloper) · [MIT license](./LICENSE)
