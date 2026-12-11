import { chromium } from '@playwright/test';
import { createServer } from 'vite';
import { createManagementApp } from '../../project_state_backend/src/management.js';
import { mkdtemp,rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import assert from 'node:assert/strict';
const directory=await mkdtemp(path.join(tmpdir(),'lab-upload-browser-'));
const app=createManagementApp(()=>({execute:async(sql)=>[sql.startsWith('SELECT u.')?[{id:1,name:'Test',email:'test@example.test'}]:[]]}),{uploadDir:directory});
const server=app.listen(0,'127.0.0.1');await new Promise(resolve=>server.on('listening',resolve));
const vite=await createServer({server:{port:5188,strictPort:true,proxy:{'/api':`http://127.0.0.1:${server.address().port}`}}});await vite.listen();
let browser;
try {
 browser=await chromium.launch({channel:'msedge',headless:true});const page=await browser.newPage();page.setDefaultTimeout(12000);
 await page.context().addCookies([{name:'lab_session',value:'a'.repeat(64),url:'http://127.0.0.1:5188',httpOnly:true}]);
 await page.goto('http://127.0.0.1:5188/#/admin/nouveau');
 await page.getByLabel('Image représentative du projet').setInputFiles('../project_state_frontend/public/brand/LOGO LAB-VIVANT.png');
 await page.getByAltText('Aperçu de l’image du projet').waitFor();
 await page.waitForFunction(()=>{const img=document.querySelector('.image-preview');return img?.complete&&img.naturalWidth>0});
 assert.equal(await page.getByRole('alert').count(),0);
 const favicon=await page.locator('link[rel="icon"]').getAttribute('href');assert.equal((await page.request.get('http://127.0.0.1:5188'+favicon)).status(),200);
 console.log('PASS : fichier PNG disque → navigateur → proxy Vite → Express → stockage → aperçu chargé ; favicon HTTP 200. SQL simulé, aucun compte personnel utilisé.');
}finally{if(browser)await browser.close();await vite.close();await new Promise(resolve=>server.close(resolve));await rm(directory,{recursive:true,force:true})}
