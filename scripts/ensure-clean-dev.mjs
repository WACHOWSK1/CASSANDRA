import fs from 'node:fs';
import path from 'node:path';

const nextDir = path.join(process.cwd(), '.next');

if (fs.existsSync(nextDir)) {
  const hasProdBuildId = fs.existsSync(path.join(nextDir, 'BUILD_ID'));
  const hasServerPage = fs.existsSync(path.join(nextDir, 'server', 'app', 'page.js'));
  const hasClientPage = fs.existsSync(path.join(nextDir, 'static', 'chunks', 'app', 'page.js'));
  const hasLayoutCss = fs.existsSync(path.join(nextDir, 'static', 'css', 'app', 'layout.css'));

  // Se houver artefatos de produção misturados ou build dev corrompido/parcial, limpa .next antes do next dev
  if (hasProdBuildId || (hasServerPage && (!hasClientPage || !hasLayoutCss))) {
    try {
      fs.rmSync(nextDir, { recursive: true, force: true });
      console.log('[predev] Cache .next incompatível/corrompido removido automaticamente.');
    } catch (err) {
      console.warn('[predev] Aviso ao limpar .next:', err?.message || err);
    }
  }
}
