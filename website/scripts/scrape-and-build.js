import puppeteer from 'puppeteer';
import fs from 'fs/promises';
import path from 'path';

const MATRIX = [
  { category: 'EPABX', company: 'Crystal', name: 'Crystal 308', price: '₹4,800', features: '3 Trunk Lines, 8 Extensions\\nWelcome Message\\nCaller ID' },
  { category: 'EPABX', company: 'NEC', name: 'NEC SL2100', price: '₹24,000', features: 'Scalable to 128 Ext\\nBuilt-in VoIP\\nSmart Routing' },
  { category: 'EPABX', company: 'Panasonic', name: 'TES824', price: '₹12,500', features: '3x8 Configuration\\nExpandable to 8x24\\nBuilt-in Voice Message' },

  // CCTV Note: Hikvision & CP Plus both have 16CH Kit
  { category: 'CCTV', company: 'Hikvision', name: 'Hikvision 16CH Kit', price: '₹26,500', features: '16-Channel 5MP\\nAcuSense Tech\\nH.265+ Compression' },
  { category: 'CCTV', company: 'CP Plus', name: 'CP Plus 16CH Kit', price: '₹22,000', features: 'HDCVI DVR\\n2.4MP Cameras\\niCMOB App support' },

  { category: 'Intercom', company: 'Crystal', name: 'Society Link', price: '₹25,000', features: 'Multi-apartment\\nZero internal wiring\\nFire alarm sync' },
  { category: 'Intercom', company: 'NEC', name: 'IP System', price: '₹45,000', features: 'Full SIP/IP\\nPoE Support\\nHD Voice' },
  { category: 'Intercom', company: 'Panasonic', name: 'Digital Phone', price: '₹6,500', features: '1-Line Display\\n8 Programmable Keys\\nFull Duplex' },

  // Corrected Matrix mapping from the image
  { category: 'Attendance', company: 'Hikvision', name: 'Face ID', price: '₹11,000', features: 'Face Recognition\\nTime Tracking\\nAnti-Spoofing' },
  { category: 'Attendance', company: 'CP Plus', name: 'Biometric', price: '₹4,500', features: 'Fingerprint Scanner\\nTCP/IP\\nHigh Speed Matching' },
  { category: 'Attendance', company: 'eSSL', name: 'X990', price: '₹8,500', features: '3000 Print Capacity\\nRFID + PIN\\nBattery Backup' },

  { category: 'VDP', company: 'Panasonic', name: 'VL-SV71', price: '₹16,500', features: '7-inch Display\\nPicture Recording\\nNight Vision' },
  { category: 'VDP', company: 'Hikvision', name: 'Analog VDP', price: '₹6,000', features: '7-inch LCD\\n4-wire interface\\nEcho cancellation' },
  { category: 'VDP', company: 'CP Plus', name: '701MTA', price: '₹5,800', features: '7-inch Color TFT\\nHands-free\\nReal-time monitoring' },

  { category: 'Barriers', company: 'Hikvision', name: 'Parking Barrier', price: '₹48,000', features: 'Telescopic boom\\n3-6s open time\\n5M cycle rated' },
  { category: 'Barriers', company: 'eSSL', name: 'BG-100', price: '₹42,000', features: 'Heavy-duty AC Motor\\n4-meter boom\\nAnti-smash detector' },
];

async function main() {
  const assetsDir = path.join(process.cwd(), 'public', 'assets');
  
  try {
    await fs.rm(assetsDir, { recursive: true, force: true });
  } catch(e) {}

  console.log('Starting headless browser...');
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  // Ensure consistent viewport
  await page.setViewport({ width: 1280, height: 800 });

  for (const item of MATRIX) {
    const parentDir = path.join(assetsDir, item.category);
    const itemDir = path.join(parentDir, item.name);
    await fs.mkdir(itemDir, { recursive: true });

    console.log(`Browsing for: ${item.company} ${item.name}...`);
    const query = encodeURIComponent(`${item.company} ${item.name} ${item.category}`);
    await page.goto(`https://www.google.com/search?tbm=isch&q=${query}`, { waitUntil: 'domcontentloaded' });
    
    // Wait for the first image result to load
    try {
      await page.waitForSelector('img.YQ4gaf', { timeout: 5000 });
      // Select the first image in the grid
      const element = await page.$('img.YQ4gaf');
      
      const screenshotPath = path.join(itemDir, `${item.name}.png`);
      // Take a screenshot of exactly that image element!
      if (element) {
        await element.screenshot({ path: screenshotPath });
        console.log(` [x] Took screenshot: ${screenshotPath}`);
      }
    } catch(e) {
      console.log(` [!] Could not screenshot ${item.name}, taking full page snippet as fallback.`);
      const screenshotPath = path.join(itemDir, `${item.name}.png`);
      await page.screenshot({ path: screenshotPath, clip: {x:0, y:150, width:400, height:300} });
    }

    const infoPath = path.join(itemDir, 'info.txt');
    const content = `PRODUCT: ${item.name}\\nCOMPANY: ${item.company}\\nCATEGORY: ${item.category}\\nPRICE: ${item.price}\\n\\nFEATURES:\\n${item.features.split('\\n').map(f => '- ' + f).join('\\n')}\\n`;
    await fs.writeFile(infoPath, content);
    console.log(` [x] Saved info: ${infoPath}`);
  }

  await browser.close();
  console.log('\\n✅ All items scraped and saved directly according to matrix instructions.');
}

main().catch(console.error);
