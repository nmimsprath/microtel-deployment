import fs from 'fs/promises';
import path from 'path';

const MATRIX = {
  EPABX: [
    { company: 'crystal', name: 'Crystal 308' },
    { company: 'nec', name: 'NEC SL2100' },
    { company: 'panasonic', name: 'TES824' }
  ],
  CCTV: [
    { company: 'hikvision', name: '16CH Kit' },
    { company: 'cpplus', name: '16CH Kit' }
  ],
  Intercom: [
    { company: 'crystal', name: 'Society Link' },
    { company: 'nec', name: 'IP System' },
    { company: 'panasonic', name: 'Digital Phone' }
  ],
  Attendance: [
    { company: 'essl', name: 'Face ID' },
    { company: 'essl', name: 'Biometric' },
    { company: 'essl', name: 'X990' }
  ],
  VDP: [
    { company: 'panasonic', name: 'VL-SV71' },
    { company: 'hikvision', name: 'Analog VDP' },
    { company: 'cpplus', name: '701' },
    { company: 'essl', name: 'MTA' }
  ],
  Barriers: [
    { company: 'cpplus', name: 'Parking Barrier' },
    { company: 'essl', name: 'BG-100' }
  ]
};

async function downloadPlaceholder(name, category, destPath) {
  const encodedText = encodeURIComponent(`${category}\\n${name}`);
  const url = `https://placehold.co/800x600/1e1e1e/EAEAEA.webp?text=${encodedText}`;

  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const buffer = await response.arrayBuffer();
    await fs.writeFile(destPath, Buffer.from(buffer));
    console.log(`[x] Saved fallback webp: ${name} -> ${destPath}`);
  } catch (e) {
    console.error(`[!] Failed to download for ${name}: `, e);
  }
}

async function main() {
  const baseDir = path.join(process.cwd(), 'public', 'assets');
  await fs.mkdir(baseDir, { recursive: true });

  const productData = [];

  for (const [category, products] of Object.entries(MATRIX)) {
    const safeCategory = category.toLowerCase().replace(/\s+/g, '-');
    
    for (const product of products) {
      const safeCompany = product.company.toLowerCase().replace(/\s+/g, '-');
      const safeName = product.name.toLowerCase().replace(/\s+/g, '-');
      const filename = `${safeName}.webp`;
      
      const dirPath = path.join(baseDir, safeCategory, safeCompany);
      await fs.mkdir(dirPath, { recursive: true });
      
      const fullPath = path.join(dirPath, filename);
      await downloadPlaceholder(product.name, category, fullPath);

      productData.push({
        id: `${safeCategory}-${safeCompany}-${safeName}`,
        category,
        company: product.company,
        name: product.name,
        imageUrl: `/assets/${safeCategory}/${safeCompany}/${filename}`
      });
    }
  }

  const mapPath = path.join(process.cwd(), 'src', 'data');
  await fs.mkdir(mapPath, { recursive: true });
  await fs.writeFile(path.join(mapPath, 'products.json'), JSON.stringify(productData, null, 2));
  console.log('✅ Created src/data/products.json');
}

main().catch(console.error);
