# StickGen

A browser-based animation and video creation studio. This redesign introduces a category-first launcher and focused workshop navigation while preserving the original animation, prompt, player, cast, text-video and code tools.

## Structure

```text
Stickgen/
├── index.html
├── css/styles.css
├── js/app.js       # Main application and animation logic
├── js/cast.js      # Cast Studio module
├── js/kinetic.js   # Text animation module
└── assets/         # Brand assets and future product media
```

## Run
Open `index.html` in a modern browser or serve this directory with a static server. Three.js and Lottie are loaded from their existing CDN URLs.

## Deploy
This is a static site and can be deployed from the repository root on Vercel or GitHub Pages.