import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs/promises';

const BASE = path.join(process.cwd(), 'public', 'assets');

// Products that need fixing — use IndiaMART search which always works
const FIXES = [
  ['CP Plus', 'CCTV - Analog Kits', 'CP Plus 16 channel CCTV DVR kit'],
  ['CP Plus', 'Attendance - CPTAMS Unit', 'CP Plus biometric attendance machine'],
  ['CP Plus', 'VDP - 701MTA', 'CP Plus video door phone 701MTA'],
  ['Crystal', 'Intercom - Society Link', 'Crystal intercom system society'],
  ['NEC', 'EPABX - SL2100', 'NEC SL2100 EPABX system'],
  ['NEC', 'Intercom - IP Solution', 'NEC IP phone intercom system'],
  ['Panasonic', 'VDP - VL-SV71', 'Panasonic VL-SV71 video door phone'],
  ['Hikvision', 'Attendance - Ultra Face ID', 'Hikvision face recognition attendance terminal'],
  ['Hikvision', 'VDP - Hybrid VDP', 'Hikvision video door phone'],
  ['Hikvision', 'Barriers - Gate Barriers', 'Hikvision boom barrier gate'],
];

(async () => {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

  for (const [company, product, query] of FIXES) {
    const folder = path.join(BASE, company, product);
    const imgPath = path.join(folder, 'product.png');
    const searchUrl = 'https://dir.indiamart.com/search.mp?ss=' + encodeURIComponent(query);

    try {
      await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 20000 });
      await new Promise(r => setTimeout(r, 3000));
      
      // IndiaMART search results — the first product card has an image
      // Try clicking the first product result to get a clean product page
      const firstProduct = await page.$('.prd-card a, .lstng a, .prod-cont a');
      if (firstProduct) {
        await firstProduct.click();
        await new Promise(r => setTimeout(r, 3000));
        // Screenshot the product detail page
        await page.screenshot({ path: imgPath, clip: { x: 0, y: 50, width: 750, height: 650 } });
      } else {
        // Fallback: screenshot the search results (shows product images in grid)
        await page.screenshot({ path: imgPath, clip: { x: 0, y: 100, width: 1000, height: 650 } });
      }
      console.log('[FIXED] ' + company + ' / ' + product);
    } catch (e) {
      try {
        await page.screenshot({ path: imgPath });
        console.log('[FB] ' + company + ' / ' + product);
      } catch(e2) {
        console.log('[FAIL] ' + company + ' / ' + product);
      }
    }
  }

  await browser.close();
  console.log('\n=== FIXES APPLIED ===');
})();
