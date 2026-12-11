// Vérification locale du branchement Vite → Express, sans connexion MySQL.
// Ports dédiés : 5174 et 3001 ; arrêter toute autre API sur 3001 avant exécution.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { fileURLToPath } from 'node:url';
import { chromium, expect } from '@playwright/test';

const frontend = fileURLToPath(new URL('../', import.meta.url));
const backend = fileURLToPath(new URL('../../project_state_backend/', import.meta.url));
const processes = [];
let browser;
function start(script, cwd, env, args = []) {
  const child = spawn(process.execPath, [script, ...args], { cwd, env: { ...process.env, ...env }, stdio: 'pipe', windowsHide: true });
  child.stdout.on('data', chunk => process.stdout.write(chunk));
  child.stderr.on('data', chunk => process.stderr.write(chunk));
  processes.push(child);
  return child;
}
async function ready(url, child) {
  for (let attempt = 0; attempt < 40; attempt++) {
    if (child.exitCode !== null) throw new Error(`Serveur arrêté : ${url}`);
    try { await fetch(url); return; } catch { await new Promise(resolve => setTimeout(resolve, 250)); }
  }
  throw new Error(`Serveur indisponible : ${url}`);
}
try {
  // Refuser de vérifier accidentellement un serveur déjà présent.
  for (const url of ['http://127.0.0.1:3001', 'http://127.0.0.1:5174']) {
    let occupied = false;
    try { await fetch(url); occupied = true; } catch { /* port libre */ }
    if (occupied) throw new Error(`Arrêter le serveur existant sur ${url}`);
  }
  const api = start('src/server.js', backend, { DB_NAME: '', HOST: '127.0.0.1', PORT: '3001' });
  await ready('http://127.0.0.1:3001/api/projects?status=en_cours', api);
  const vite = start('node_modules/vite/bin/vite.js', frontend, { VITE_DATA_MODE: 'api', VITE_API_BASE_URL: '' }, ['--port', '5174']);
  await ready('http://127.0.0.1:5174', vite);
  browser = await chromium.launch({ channel: 'msedge' });
  const page = await browser.newPage({ viewport: { width: 375, height: 900 } });
  const responsePromise = page.waitForResponse(response => response.url().includes('/api/projects?status=en_cours'));
  await page.goto('http://127.0.0.1:5174');
  const response = await responsePromise;
  expect(response.status()).toBe(503);
  await expect(page.getByRole('alert')).toContainText('Impossible de charger');
  await expect(page.getByText('Mode API', { exact: true })).toBeVisible();
  await expect(page.getByText('Atelier média de démonstration')).toHaveCount(0);
  await page.getByRole('button', { name: 'Réessayer' }).focus();
  await expect(page.getByRole('button', { name: 'Réessayer' })).toBeFocused();
  await page.screenshot({ path: fileURLToPath(new URL('../../rapports/preuves/S1-BE-api-503.png', import.meta.url)), fullPage: true });
  const invalid = await fetch('http://127.0.0.1:3001/api/projects?status=invalide');
  expect(invalid.status).toBe(400);
  console.log('RÉUSSI : Vite → Express réel, 503 sans DB_NAME, erreur rendue, aucun repli fictif ; filtre invalide 400. Aucune lecture MySQL.');
} finally {
  await browser?.close();
  for (const child of processes.reverse()) {
    if (child.exitCode === null) { const stopped = once(child, 'exit'); child.kill(); await stopped; }
  }
}
