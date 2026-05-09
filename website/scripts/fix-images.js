import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs/promises';

const BASE = path.join(process.cwd(), 'public', 'assets');

// FIXED URLs using IndiaMART and Amazon which have reliable product pages
const PRODUCTS = [
  // CP Plus — IndiaMART/Amazon
  ['CP Plus', 'CCTV - Analog Kits', 'https://www.amazon.in/Plus-Channal-1080p-Outdoor-Camera/dp/B082Q3P4BT'],
  ['CP Plus', 'Attendance - CPTAMS Unit', 'https://www.indiamart.com/proddetail/cp-plus-biometric-fingerprint-attendance-machine-2853283001748.html'],
  ['CP Plus', 'VDP - 701MTA', 'https://www.indiamart.com/proddetail/cp-plus-video-door-phone-2853283094830.html'],

  // Crystal
  ['Crystal', 'EPABX - Inspire 308', 'https://www.indiamart.com/proddetail/crystal-308-epabx-system-2851913128748.html'],
  ['Crystal', 'Intercom - Society Link', 'https://www.indiamart.com/proddetail/crystal-intercom-system-2851913130530.html'],

  // NEC
  ['NEC', 'EPABX - SL2100', 'https://www.indiamart.com/proddetail/nec-sl2100-epabx-system-23152159330.html'],
  ['NEC', 'Intercom - IP Solution', 'https://www.indiamart.com/proddetail/nec-sl2100-ip-intercom-system-23152159548.html'],

  // Panasonic — Amazon
  ['Panasonic', 'EPABX - KX-TES824', 'https://www.indiamart.com/proddetail/panasonic-kx-tes824-epabx-system-13244434262.html'],
  ['Panasonic', 'VDP - VL-SV71', 'https://www.indiamart.com/proddetail/panasonic-video-door-phone-vl-sv71-22521877062.html'],

  // Hikvision — official India or Amazon
  ['Hikvision', 'CCTV - Turbo HD Kits', 'https://www.amazon.in/HIKVISION-Channel-Cameras-Recording-USEWELL/dp/B09XXL93LN/'],
  ['Hikvision', 'Attendance - Ultra Face ID', 'https://www.indiamart.com/proddetail/hikvision-face-recognition-terminal-22312185130.html'],
  ['Hikvision', 'VDP - Hybrid VDP', 'https://www.indiamart.com/proddetail/hikvision-video-door-phone-22312185488.html'],
  ['Hikvision', 'Barriers - Gate Barriers', 'https://www.indiamart.com/proddetail/hikvision-boom-barrier-24131766530.html'],
];

(async () => {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  await page.setViewport({ width: 1400, height: 900 });
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');

  let ok = 0, fail = 0;

  for (const [company, product, url] of PRODUCTS) {
    const folder = path.join(BASE, company, product);
    await fs.mkdir(folder, { recursive: true });
    const imgPath = path.join(folder, 'product.png');

    try {
      await page.goto(url, { waitUntil: 'networkidle2', timeout: 25000 });
      await new Promise(r => setTimeout(r, 3000));

      if (url.includes('amazon.in')) {
        // Amazon - product image centered in left panel
        await page.screenshot({ path: imgPath, clip: { x: 30, y: 100, width: 700, height: 650 } });
      } else if (url.includes('indiamart.com')) {
        // IndiaMART - product image top section
        await page.screenshot({ path: imgPath, clip: { x: 0, y: 50, width: 750, height: 650 } });
      } else {
        await page.screenshot({ path: imgPath, clip: { x: 0, y: 100, width: 900, height: 650 } });
      }
      ok++;
      console.log('[OK] ' + company + ' / ' + product);
    } catch (e) {
      try {
        await page.screenshot({ path: imgPath });
        ok++;
        console.log('[OK*] ' + company + ' / ' + product + ' (fallback)');
      } catch(e2) {
        fail++;
        console.log('[FAIL] ' + company + ' / ' + product);
      }
    }
  }

  await browser.close();
  console.log('\n=== FIXED: ' + ok + ' OK, ' + fail + ' FAILED ===');
})();
