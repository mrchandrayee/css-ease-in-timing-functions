# CSS ease-in timing function

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/css-ease-in-timing-functions/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, runnable recreation of the uploaded screen recording.

## Demos shown in the video
1. `linear` — constant animation speed.
2. `ease-in` — starts slowly and accelerates.
3. `ease-out` — starts quickly and slows down.
4. `ease-in-out` — eases at the beginning and end.
5. `custom (bouncy)` — custom cubic-bezier easing curve.

## CSS declarations readable in the recording
```css
animation-timing-function: linear;
animation-timing-function: ease-in;
animation-timing-function: ease-out;
animation-timing-function: ease-in-out;
cubic-bezier(.68, -.6, .32, 1.6);
```

The custom curve is displayed as a timing-function value in the video. The original full animation declaration and keyframes are not fully shown; the demo supplies a simple left-to-right animation so the timing curves can be compared.

## Files
- `index.html` — demo cards and labels.
- `style.css` — layout, balls, keyframes and easing functions.
- `script.js` — click a card to restart its animation.

## Run
Extract the ZIP and open `index.html` in a modern browser, or use VS Code Live Server. No dependencies or build process required.

## Source fidelity
The visible title, five timing-function labels and code declarations are transcribed from the video. The surrounding HTML/CSS and animation track are recreated to make a complete runnable project; they are not claimed to be the exact original source.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
