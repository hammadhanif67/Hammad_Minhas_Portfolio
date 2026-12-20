# Portfolio refresh
Use Node 24, npm ci and npm run dev. For a release run npm run build and serve dist at the domain root after review. The existing Vite plugin generates metadata and discovery files. No additional secrets or APIs are needed.

App.tsx composes the typed portfolio data and navigation. main.tsx now loads the new design through App and studio.css. Selected uses native scrolling and buttons. Glass.tsx renders glass.frag with WebGL2 at reduced resolution during drag and full resolution on release. public/glass.webp is a still exported from the shader for unsupported devices. Magnet.tsx comes from DavidHDev/react-bits (src/ts-default/Animations/Magnet), with the upstream notice in public/react-bits-license.txt. The existing React and React DOM lockfile is retained. index.html removes unused remote fonts. The previous design appears as an archive in projects.ts. Velora has only an image.

## Verification
npm run typecheck and npm run build passed. Vite warned about extensionless imports under a future native configuration loader. npm audit --omit=dev reported zero known production dependency vulnerabilities. No configured lint or unit suite. Production JavaScript is about 71.67 KB gzip.

Serve dist on 127.0.0.1 port 8766. With Python Playwright and Chromium installed, run python tests/portfolio.py. CHROME_BIN optionally chooses an executable. Chromium checks covered 360, 768 and 1440 px, menu Escape, project navigation, images, view switch, keyboard FAQ, contact destination and gallery navigation, drag, arrow keys and a no-WebGL fallback. An additional axe-core scan after FAQ and contact interaction returned zero violations at each width. This is not manual accessibility certification. External sites, real devices and other browser engines were not tested.
