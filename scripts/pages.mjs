import { copyFile, mkdir } from 'node:fs/promises';

// GitHub Pages serves static files, so each BrowserRouter route needs an entry point.
for (const route of ['about', 'education', 'projects']) {
  await mkdir(`dist/${route}`, { recursive: true });
  await copyFile('dist/index.html', `dist/${route}/index.html`);
}
await copyFile('dist/index.html', 'dist/404.html');
await copyFile('CNAME', 'dist/CNAME');
