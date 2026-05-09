import fs from 'fs/promises';
import path from 'path';

// The exact matrix of products with specs
const RICH_DATA = [
  { category: 'EPABX', company: 'Crystal', name: 'Crystal 308', estimatedPrice: '₹4,800', description: 'Reliable entry-level analog PBX system designed for very small businesses and SOHO environments.', keyFeatures: ['3 Trunk Lines, 8 Extensions', 'Built-in Welcome Message (Auto Attendant)', 'Caller ID support on Extensions', 'Metal Chassis Design'] },
  { category: 'EPABX', company: 'NEC', name: 'NEC SL2100', estimatedPrice: '₹24,000', description: 'Advanced Hybrid communications platform offering enterprise-grade VoIP capabilities for growing SMBs.', keyFeatures: ['Scalable up to 128 Extensions', 'Built-in VoIP & SIP Trunking', 'InMail Audio Conferencing', 'Mobile Extension routing'] },
  { category: 'EPABX', company: 'Panasonic', name: 'TES824', estimatedPrice: '₹12,500', description: 'The industry standard Analog PBX. Highly durable and perfect for medium office voice routing.', keyFeatures: ['3 CO Lines, 8 Extensions out-of-box', 'Expandable to 8x24 format', 'Built-in Voice Message Integration', 'Do Not Disturb & Call Forwarding'] },
  
  { category: 'CCTV', company: 'Hikvision', name: '16CH Kit', estimatedPrice: '₹26,500', description: 'Complete 16-Channel surveillance bundle featuring AcuSense technology for false alarm reduction.', keyFeatures: ['16-Channel 5MP/2MP ACUSENSE DVR', '8 Dome & 8 Bullet Cameras included', 'H.265+ Video Compression', 'Smart Motion Detection 2.0'] },
  { category: 'CCTV', company: 'CP Plus', name: '16CH Kit', estimatedPrice: '₹22,000', description: 'Cost-effective high-definition surveillance kit with robust mobile app monitoring capabilities.', keyFeatures: ['16-Channel HDCVI DVR interface', '2.4MP Cosmic Series Array Cameras', 'Weatherproof (IP66) outdoor units', 'Real-time iCMOB App playback'] },

  { category: 'Intercom', company: 'Crystal', name: 'Society Link', estimatedPrice: '₹25,000', description: 'Massive multi-apartment intercom backbone requiring zero internal flat-to-flat wiring.', keyFeatures: ['Supports 100 to 500+ apartments', 'Simplified Loop Wiring Architecture', 'Watchman cabin override feature', 'Fire alarm sensor integration'] },
  { category: 'Intercom', company: 'NEC', name: 'IP System', estimatedPrice: '₹45,000', description: 'Fully networked SIP intercom communication matrix with HD voice and PoE support.', keyFeatures: ['Full SIP/IP Protocol Integration', 'Power over Ethernet (PoE)', 'Scalable Multi-Site Networking', 'HD Audio Codec capability'] },
  { category: 'Intercom', company: 'Panasonic', name: 'Digital Phone', estimatedPrice: '₹6,500', description: 'Premium proprietary digital extension phone providing advanced feature keys for PBX administrators.', keyFeatures: ['1-Line Back-Lit LCD Display', '8 Programmable DSS Keys', 'Full Duplex Speakerphone', 'Digital XDP port mapping'] },

  { category: 'Attendance', company: 'eSSL', name: 'Face ID', estimatedPrice: '₹11,000', description: 'Touchless biometric time tracking using 3D facial recognition algorithms to prevent spoofing.', keyFeatures: ['1000 Face Capacity, 5000 Fingerprint', 'Advanced SilkID sensor technology', 'Cloud eTimetracklite synchronization', 'Anti-fake face verification'] },
  { category: 'Attendance', company: 'eSSL', name: 'Biometric', estimatedPrice: '₹4,500', description: 'Industry-standard fingerprint attendance machine with high-speed matching capabilities.', keyFeatures: ['1000 Fingerprint Capacity', '50,000 Operational Record Logs', 'TCP/IP & USB Host data pulling', 'Fast matching speed <0.5s'] },
  { category: 'Attendance', company: 'eSSL', name: 'X990', estimatedPrice: '₹8,500', description: 'Standalone fingerprint terminal supporting RFID and internal battery backups for power cuts.', keyFeatures: ['3000 Print Capacity, 100,000 Logs', 'Built-in 2000mAh Battery Backup', 'Access control interface (EM Lock)', 'Web-server IP interface'] },

  { category: 'VDP', company: 'Panasonic', name: 'VL-SV71', estimatedPrice: '₹16,500', description: 'High-end Video Door Phone featuring voice-changing security and deep PBX integrations.', keyFeatures: ['7-inch Wide Color Display', 'Voice Changing security function', 'Captures up to 50 visitor images', 'White LED Night Vision'] },
  { category: 'VDP', company: 'Hikvision', name: 'Analog VDP', estimatedPrice: '₹6,000', description: 'Standard 4-wire color door phone system with excellent echo cancellation for clear audio.', keyFeatures: ['7-inch TFT LCD (800x480)', 'Noise suppression audio engine', '1-Touch Door Unlock feature', 'Pin-hole camera outdoor module'] },
  { category: 'VDP', company: 'CP Plus', name: '701', estimatedPrice: '₹5,800', description: 'Affordable high-res color VDP system supporting multiple door stations and monitors.', keyFeatures: ['Hands-free communication protocol', 'Supports 2 Door + 3 Indoor stations', 'Weatherproof metallic bell unit', 'Real-time video monitoring toggle'] },
  { category: 'VDP', company: 'eSSL', name: 'MTA', estimatedPrice: '₹7,200', description: 'Touch-sensitive door station monitor with automatic snapshot functionality triggered by the bell.', keyFeatures: ['7-inch HD Display Module', 'Auto-snapshot on bell press', 'Touch-sensitive glowing buttons', 'Direct Electronic Lock integration'] },

  { category: 'Barriers', company: 'CP Plus', name: 'Parking Barrier', estimatedPrice: '₹48,000', description: 'Heavy-duty commercial boom barrier designed to manage high-traffic parking and toll systems.', keyFeatures: ['4 to 6 Meter telescopic boom', 'Rapid 3-6s open/close times', 'Manual release power-fail key', 'Rated for 5 Million cycles'] },
  { category: 'Barriers', company: 'eSSL', name: 'BG-100', estimatedPrice: '₹42,000', description: 'Motorized aluminum boom barrier featuring advanced loop detector integrations for auto-closing.', keyFeatures: ['Heavy-Duty AC Electric Motor', '4-meter aluminum boom arm', 'Anti-smash loop detector interface', 'Remote, Push Button & RFID control'] }
];

async function main() {
  const assetsDir = path.join(process.cwd(), 'public', 'assets');
  
  // 1. Wipe the old messy assets directory completely so it's clean
  try {
    await fs.rm(assetsDir, { recursive: true, force: true });
    console.log('[*] Cleaned old structure.');
  } catch(e) {}
  
  // 2. Iterate cleanly
  for (const product of RICH_DATA) {
    const categoryFolders = product.category.toLowerCase().replace(/\s+/g, '-');
    
    // Crucial: keep Company name properly formatted as a folder
    const companyFolder = product.company.toLowerCase().replace(/\s+/g, '-');
    
    // Replace spaces so it constructs a clean path
    const targetDir = path.join(assetsDir, categoryFolders, companyFolder);
    await fs.mkdir(targetDir, { recursive: true });

    const safeName = product.name.toLowerCase().replace(/\s+/g, '-');
    const imagePath = path.join(targetDir, `${safeName}.webp`);
    const txtPath = path.join(targetDir, `${safeName}-info.txt`);

    // Write the Text file
    const fileContent = `PRODUCT NAME: ${product.name}\\nCOMPANY: ${product.company}\\nCATEGORY: ${product.category}\\nESTIMATED PRICE: ${product.estimatedPrice}\\n\\nDESCRIPTION:\\n${product.description}\\n\\nKEY FEATURES:\\n${product.keyFeatures.map(f => '- ' + f).join('\\n')}\\n`;
    await fs.writeFile(txtPath, fileContent);

    // Download the fallback image
    const encodedText = encodeURIComponent(`${product.category}\\n${product.name}`);
    const url = `https://placehold.co/800x600/1e1e1e/EAEAEA.webp?text=${encodedText}`;
    try {
      const resp = await fetch(url);
      const buffer = await resp.arrayBuffer();
      await fs.writeFile(imagePath, Buffer.from(buffer));
    } catch(e) { console.error(e); }

    console.log(`[+] Created Directory: ${targetDir}`);
    console.log(`    ├── ${safeName}.webp`);
    console.log(`    └── ${safeName}-info.txt`);
  }
}

main().catch(console.error);
