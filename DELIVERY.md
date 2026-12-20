# Portfolio refresh
Use Node 24, npm ci and npm run dev. For a release run npm run build and serve dist at the domain root after review. The existing Vite plugin generates metadata and discovery files. No additional secrets or APIs are needed.

App.tsx composes the typed portfolio data and navigation. main.tsx now loads the new design through App and studio.css. Midnight blue artwork and a local Inter Heavy font are served from public. The hero combines live text, a masked foreground, SVG light trails and an optional cursor halo. Magnet.tsx comes from DavidHDev/react-bits (src/ts-default/Animations/Magnet), with the upstream notice in public/react-bits-license.txt. The existing React and React DOM lockfile is retained. index.html removes unused remote fonts. The previous design appears as an archive in projects.ts. Velora has only an image.

## Verification
npm run typecheck and npm run build passed. Vite warned about extensionless imports under a future native configuration loader. npm audit --omit=dev reported zero known production dependency vulnerabilities. No configured lint or unit suite. Production JavaScript is about 69.3 KB gzip.

Serve dist on 127.0.0.1 port 8766. With Python Playwright and Chromium installed, run python tests/portfolio.py. CHROME_BIN optionally chooses an executable. Chromium checks cover 320, 375, 768 and 1440 px, all eight project images, list mode, navigation, all process steps, FAQ, email and WhatsApp destinations. Set AXE_JS to the path of axe.min.js to scan each viewport. Physical devices and third-party sites were not verified.
