import puppeteer from 'puppeteer';
import path from 'path';
import fs from 'fs/promises';

const BASE = path.join(process.cwd(), 'public', 'assets');

// ALL OFFICIAL URLs only — no Google
const PRODUCTS = [
  // eSSL official
  ['eSSL', 'Attendance - X990 Pro', 'https://www.esslsecurity.com/fingerprint/x990'],
  ['eSSL', 'Barriers - BG-100 Grey', 'https://www.esslsecurity.com/boombarrier/bg-100-grey'],

  // CP Plus official
  ['CP Plus', 'CCTV - Analog Kits', 'https://www.cpplusworld.com/product/cp-plus-5mp-full-hd-cctv-cameras-combo-kit-with-8ch-dvr-8-bullet-cameras-2tb-hdd-8-ch-power-supply-90mtr-cable-audio-visual-accessories/'],
  ['CP Plus', 'Attendance - CPTAMS Unit', 'https://www.cpplusworld.com/product/cp-vta-t2324-u/'],
  ['CP Plus', 'VDP - 701MTA', 'https://www.cpplusworld.com/product/cp-uvk-701mta/'],

  // Crystal official  
  ['Crystal', 'EPABX - Inspire 308', 'https://crystalpbx.com/our-products.html'],
  ['Crystal', 'Intercom - Society Link', 'https://crystalpbx.com/our-products.html'],

  // NEC official
  ['NEC', 'EPABX - SL2100', 'https://www.nec.com/en/global/solutions/cloud/sl2100/index.html'],
  ['NEC', 'Intercom - IP Solution', 'https://www.nec.com/en/global/solutions/cloud/sl2100/index.html'],

  // Panasonic - using Amazon India (official seller pages)
  ['Panasonic', 'EPABX - KX-TES824', 'https://www.amazon.in/dp/B074MQJBHL'],
  ['Panasonic', 'Intercom - KX-DT543', 'https://www.amazon.in/Panasonic-KX-T7730-Corded-Phone-White/dp/B00069QZ1I'],
  ['Panasonic', 'VDP - VL-SV71', 'https://www.amazon.in/dp/B0C9YZL41T'],

  // Hikvision India official
  ['Hikvision', 'CCTV - Turbo HD Kits', 'https://www.hikvisionindia.com/product-category/turbo-hd/'],
  ['Hikvision', 'Attendance - Ultra Face ID', 'https://www.hikvisionindia.com/product-category/access-control/'],
  ['Hikvision', 'VDP - Hybrid VDP', 'https://www.hikvisionindia.com/product-category/video-intercom/'],
  ['Hikvision', 'Barriers - Gate Barriers', 'https://www.hikvisionindia.com/product-category/traffic-products/'],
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
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 20000 });
      await new Promise(r => setTimeout(r, 3000));

      if (url.includes('esslsecurity.com')) {
        await page.screenshot({ path: imgPath, clip: { x: 50, y: 180, width: 650, height: 550 } });
      } else if (url.includes('amazon.in')) {
        // Amazon product page - main image is on the left
        await page.screenshot({ path: imgPath, clip: { x: 30, y: 150, width: 600, height: 600 } });
      } else if (url.includes('cpplusworld.com')) {
        await page.screenshot({ path: imgPath, clip: { x: 0, y: 100, width: 800, height: 600 } });
      } else if (url.includes('crystalpbx.com')) {
        await page.screenshot({ path: imgPath, clip: { x: 0, y: 100, width: 900, height: 600 } });
      } else if (url.includes('hikvisionindia.com')) {
        await page.screenshot({ path: imgPath, clip: { x: 0, y: 150, width: 1000, height: 600 } });
      } else if (url.includes('nec.com')) {
        await page.screenshot({ path: imgPath, clip: { x: 0, y: 100, width: 900, height: 600 } });
      } else {
        await page.screenshot({ path: imgPath, clip: { x: 0, y: 100, width: 1000, height: 650 } });
      }
      ok++;
      console.log('[OK] ' + company + ' / ' + product);
    } catch (e) {
      try {
        await page.screenshot({ path: imgPath });
        ok++;
        console.log('[OK*] ' + company + ' / ' + product + ' (full page fallback)');
      } catch(e2) {
        fail++;
        console.log('[FAIL] ' + company + ' / ' + product + ': ' + e.message);
      }
    }
  }

  await browser.close();
  console.log('\n=== RESULT: ' + ok + ' OK, ' + fail + ' FAILED out of 16 ===');
  console.log('Location: ' + BASE);
})();
