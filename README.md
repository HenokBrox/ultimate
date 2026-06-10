# Henok Birhanu — Website

## 📁 Project Structure

```
henok-birhanu/
├── index.html                  # Main HTML file
├── css/
│   └── styles.css              # All styles (reset, layout, animations, responsive)
├── js/
│   ├── main.js                 # Preloader, navigation, scroll effects, skills orbit, popups
│   ├── chain-animation.js      # 3D chain animation (Contact section)
│   └── pc-and-services.js      # PC 3D drafts (About section) & service render popups
├── assets/
│   ├── 3d-objects/             # 3D model files (.glb, .gltf, .obj, .fbx)
│   ├── images/                 # Images (.png, .jpg, .svg, .webp)
│   ├── videos/                 # Video files (.mp4, .webm)
│   ├── fonts/                  # Custom font files (.woff2, .woff, .ttf)
│   └── icons/                  # Icon files (.svg, .ico)
└── README.md                   # This file
```

## 🚀 Getting Started

1. Open `index.html` in a browser, or
2. Serve with any local server:
   ```bash
   # Python
   python -m http.server 8000

   # Node.js
   npx serve .

   # VS Code
   Use the Live Server extension
   ```

## 📦 Asset Folders

| Folder | Purpose | Formats |
|--------|---------|---------|
| `assets/3d-objects/` | 3D models for model-viewer & scenes | `.glb`, `.gltf`, `.obj`, `.fbx` |
| `assets/images/` | Photos, backgrounds, textures | `.png`, `.jpg`, `.svg`, `.webp` |
| `assets/videos/` | Background videos, demos | `.mp4`, `.webm` |
| `assets/fonts/` | Custom typography | `.woff2`, `.woff`, `.ttf` |
| `assets/icons/` | Favicons, UI icons | `.svg`, `.ico`, `.png` |

## 🎨 External Dependencies

- [Space Grotesk Font](https://fontsource.org/fonts/space-grotesk) (via CDN)
- [Google Model Viewer](https://modelviewer.dev/) (via CDN)

## ✏️ Adding Assets

To reference assets in the HTML/CSS:
```html
<!-- Images -->
<img src="assets/images/hero-bg.jpg" alt="..." />

<!-- 3D Models -->
<model-viewer src="assets/3d-objects/building.glb"></model-viewer>

<!-- Videos -->
<video src="assets/videos/demo.mp4"></video>
```

In CSS:
```css
background-image: url('../assets/images/texture.webp');
```

## 📄 License

© Henok Birhanu. All rights reserved.
"# ultimate" 
