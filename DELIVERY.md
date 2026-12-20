# Signal portfolio

Use Node 24, npm ci, npm run dev. npm run build emits dist for Vercel. Vite generates metadata from the same four entries in src/data/projects.ts as the gallery. The public landing pages were opened in Chromium at 1440 × 850 for the WebP previews. The university portal and hosting project are presented as demos.

Fibers.tsx and fibers.vert render procedural WebGL2 ribbons with instanced geometry, glow and particle passes. Offscreen canvases stop rendering. Reduced motion renders a still frame. Browsers without WebGL2 use SVG paths. The Open Graph JPEG is a still of the site for link previews. React Bits Magnet and Inter notices are in public.

Serve dist at 127.0.0.1 port 8766 and run python tests/portfolio.py with Python Playwright and Chromium. Set CHROME_BIN to a custom executable, AXE_JS to axe.min.js and CAPTURE to save full page test screenshots under /tmp. The suite covers 320, 375, 768 and 1440 CSS pixels, project selection, keyboard navigation, modal dismissal, process, FAQ, contact destinations, animation controls and fallback. Browser emulation cannot verify frame rates on physical devices. No configured lint or unit suite.
