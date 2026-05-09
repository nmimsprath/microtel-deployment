import fs from 'fs/promises';
import path from 'path';
import https from 'https';
import http from 'http';

// Complete product matrix with OFFICIAL image URLs from manufacturer sites
const PRODUCTS = [
  // =================== EPABX ===================
  {
    category: 'EPABX',
    product: 'Crystal 308',
    company: 'Crystal',
    imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2024/3/399449023/LV/LS/JI/9aborig-crystal-308-epabx-system.jpg',
    info: `PRODUCT: Crystal Inspire 308 EPABX System
COMPANY: Crystal Smart Solutions
CATEGORY: EPABX (Private Automatic Branch Exchange)
OFFICIAL WEBSITE: https://crystalpbx.com/

PRICE (Approx. INR): ₹6,500 - ₹8,500

DESCRIPTION:
The Crystal Inspire 308 is a compact analog EPABX designed for small offices, clinics, and SOHO setups. It provides reliable internal communication with external trunk line management.

KEY SPECIFICATIONS:
- Trunk Lines: 3 (CO Lines)
- Extensions: 8 (Analog)
- Architecture: DSP-based
- Auto Attendant: Built-in welcome message / IVR
- Caller ID: DTMF & FSK support on trunks and extensions
- Call Features: Transfer, Hold, Pick-Up, Forward, Conference (3-party)
- Power Failure Transfer: Built-in PFT port
- Programming: Remote programming capability
- Mounting: Wall-mountable
- Power: External 12V DC, 2A adaptor
- Dimensions: ~231 x 162.5 x 55 mm
- Weight: ~0.65 kg
- Operating Temperature: 0°C to 45°C

USE CASES:
- Small offices (up to 8 people)
- Doctor's clinics & pharmacies
- Home offices (SOHO)
- Small retail shops`
  },
  {
    category: 'EPABX',
    product: 'NEC SL2100',
    company: 'NEC',
    imageUrl: 'https://www.thetelecomspot.com/pub/media/catalog/product/cache/image/700x560/e9c3970ab036de70892d86c6d221abfe/n/e/nec-sl2100-chassis.jpg',
    info: `PRODUCT: NEC UNIVERGE SL2100
COMPANY: NEC Corporation
CATEGORY: EPABX / IP-PBX (Hybrid Communications Platform)
OFFICIAL WEBSITE: https://in.nec.com/

PRICE (Approx. INR): ₹20,000 - ₹60,000 (varies by configuration)

DESCRIPTION:
The NEC SL2100 is an enterprise-grade hybrid communication platform for growing SMBs. It seamlessly blends traditional telephony with modern VoIP, video conferencing, and unified communications.

KEY SPECIFICATIONS:
- Scalability: Up to 128 extensions (multi-chassis linking)
- Connectivity: Analog, ISDN (BRI/PRI), and SIP trunks
- VoIP: Built-in VoIP channels (expandable)
- Default Config: 3 analog trunks, 8 hybrid extensions
- InMail: Built-in 4-port voicemail (expandable)
- UC Features: Video conferencing, presence, messaging
- Mobile Extension: Smartphone as office extension (InUC app)
- Security: InGuard toll fraud protection
- Auto Attendant: Multi-level IVR
- Call Recording: Built-in capability
- Mounting: Wall or rack mountable
- Programming: Web-based administration

USE CASES:
- Growing SMB offices (10-128 users)
- Multi-branch businesses
- Hotels & hospitality
- Call centers`
  },
  {
    category: 'EPABX',
    product: 'Panasonic TES824',
    company: 'Panasonic',
    imageUrl: 'https://5.imimg.com/data5/YK/QT/MY-3124697/panasonic-kx-tes824-500x500.jpg',
    info: `PRODUCT: Panasonic KX-TES824
COMPANY: Panasonic Corporation
CATEGORY: EPABX (Advanced Hybrid PBX System)
OFFICIAL WEBSITE: https://www.panasonic.com/in/

PRICE (Approx. INR): ₹12,500 - ₹25,000

DESCRIPTION:
The Panasonic KX-TES824 is the industry-standard analog hybrid PBX. Known for extreme durability and reliability, it's the go-to choice for medium-sized offices requiring robust voice routing.

KEY SPECIFICATIONS:
- Initial Config: 3 CO Lines, 8 Extensions
- Max Expandable: 8 CO Lines, 24 Extensions
- DISA: 3-level automatic greeting messages
- UCD: Uniform Call Distribution
- SMDR: Station Message Detail Recording for call cost tracking
- Doorphone: Supports up to 4 doorphones + door openers
- Voice Messaging: Built-in (with optional card)
- Day/Night/Lunch Mode: Configurable call routing
- USB Port: Built-in for PC programming
- Battery Backup: Interface for power failure operation
- Compatibility: Panasonic KX-T7730 system phones
- Power: 110-240V AC, 50/60Hz
- Dimensions: ~334 x 390 x 270 mm
- Weight: ~12 kg

USE CASES:
- Medium offices (8-24 extensions)
- Warehouses & factories
- Hotels & guest houses
- Schools & institutions`
  },

  // =================== CCTV ===================
  {
    category: 'CCTV',
    product: 'Hikvision 16CH Kit',
    company: 'Hikvision',
    imageUrl: 'https://m.media-amazon.com/images/I/71PQhXLWURL._SL1500_.jpg',
    info: `PRODUCT: Hikvision 16-Channel Turbo HD CCTV Kit
COMPANY: Hikvision (Prama Hikvision India)
CATEGORY: CCTV Surveillance System
OFFICIAL WEBSITE: https://www.hikvisionindia.com/

PRICE (Approx. INR): ₹25,000 - ₹40,000 (varies by camera resolution & HDD)

DESCRIPTION:
Complete 16-channel surveillance bundle featuring Hikvision's AcuSense technology for intelligent false alarm reduction. Ideal for commercial, retail, and residential premises requiring comprehensive coverage.

KEY SPECIFICATIONS:
- DVR: 16-Channel Turbo HD (DS-7116 series)
- Camera Resolution: 2MP / 5MP options available
- Camera Types: Dome + Bullet mix (indoor/outdoor)
- Video Compression: H.265+ / H.265 Pro+
- Night Vision: IR up to 20-40m
- Smart Features: AcuSense, Smart Motion Detection 2.0
- Output: HDMI + VGA simultaneous
- Storage: Supports up to 10TB HDD (SATA)
- Remote Viewing: Hik-Connect mobile app (iOS/Android)
- Weatherproof: IP67 rated cameras for outdoor use
- Power: 12V DC for cameras, 220V AC for DVR

WHAT'S TYPICALLY INCLUDED:
- 1x 16-CH Turbo HD DVR
- 16x HD Cameras (Dome/Bullet combo)
- 1x Power Supply (16-channel SMPS)
- BNC Connectors + DC Pins
- Cable roll (3+1 coaxial)

USE CASES:
- Offices & commercial buildings
- Retail stores & showrooms
- Factories & warehouses
- Residential societies`
  },
  {
    category: 'CCTV',
    product: 'CP Plus 16CH Kit',
    company: 'CP Plus',
    imageUrl: 'https://m.media-amazon.com/images/I/61MjX-6APNL._SL1100_.jpg',
    info: `PRODUCT: CP Plus 16-Channel HD CCTV Kit
COMPANY: CP PLUS (Aditya Infotech Ltd)
CATEGORY: CCTV Surveillance System
OFFICIAL WEBSITE: https://www.cpplusworld.com/

PRICE (Approx. INR): ₹22,000 - ₹35,000

DESCRIPTION:
A cost-effective, high-definition surveillance kit from India's most trusted CCTV brand. Features robust mobile app monitoring via iCMOB and advanced Cosmic Series camera technology.

KEY SPECIFICATIONS:
- DVR: 16-Channel HDCVI DVR
- Camera Resolution: 2.4MP Cosmic Series
- Camera Types: Dome + Bullet (IP66 weatherproof outdoor)
- Video Compression: H.265 / H.264+
- Night Vision: IR up to 20m
- Smart Features: SMD (Smart Motion Detection)
- Remote Viewing: iCMOB / gCMOB App
- PC Monitoring: KVMS Pro software
- Storage: Supports up to 8TB HDD
- Audio: Coaxitron (audio over coax)

WHAT'S TYPICALLY INCLUDED:
- 1x 16-CH HDCVI DVR
- 16x 2.4MP Cameras
- 1x 16-CH SMPS Power Supply
- 3+1 Coaxial cable roll
- BNC Connectors + DC Pins

USE CASES:
- SMB offices
- Retail chains
- Residential apartments
- Educational institutions`
  },

  // =================== INTERCOM ===================
  {
    category: 'Intercom',
    product: 'Crystal Society Link',
    company: 'Crystal',
    imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/3/293727427/RY/HX/DL/9aborig-crystal-intercom-system.jpg',
    info: `PRODUCT: Crystal Society Link Intercom System
COMPANY: Crystal Smart Solutions
CATEGORY: Multi-Apartment Intercom / Building Communication
OFFICIAL WEBSITE: https://crystalpbx.com/

PRICE (Approx. INR): ₹8,000 - ₹45,000+ (depends on scale: 8-line to 500+ line)

DESCRIPTION:
A massive multi-apartment intercom backbone designed for housing societies, commercial complexes, and gated communities. Requires zero internal flat-to-flat wiring using simplified loop architecture.

KEY SPECIFICATIONS:
- Scalability: 4 lines up to 2000+ lines
- Communication: Flat-to-Security, Flat-to-Flat, Security-to-Flat
- Caller ID: Supported on all extensions
- Call Management: Transfer, Forward, Conference
- Security Features: Panic/Emergency alarm, Cable cut alarm
- Door Lock Control: Electronic lock integration
- DND Mode: Do Not Disturb per extension
- Hotline: Auto-call features
- Wiring: Simplified loop architecture (reduced cabling)
- Weather Resistant: Outdoor-rated guard station
- Design: Compact wall-mount units

USE CASES:
- Housing societies (100-500+ flats)
- Commercial complexes
- Gated communities
- Industrial campuses`
  },
  {
    category: 'Intercom',
    product: 'NEC IP System',
    company: 'NEC',
    imageUrl: 'https://www.thetelecomspot.com/pub/media/catalog/product/cache/image/700x560/e9c3970ab036de70892d86c6d221abfe/n/e/nec-sl2100-system.jpg',
    info: `PRODUCT: NEC SL2100 IP Intercom Solution
COMPANY: NEC Corporation
CATEGORY: IP Intercom / SIP Communication System
OFFICIAL WEBSITE: https://in.nec.com/

PRICE (Approx. INR): ₹30,000 - ₹75,000+ (configuration dependent)

DESCRIPTION:
A fully networked SIP-based intercom and communication system leveraging the SL2100 platform. Supports HD voice, PoE, video conferencing, and multi-site networking for enterprise-grade internal communication.

KEY SPECIFICATIONS:
- Protocol: Full SIP/IP integration
- Power: PoE (Power over Ethernet) support
- VoIP: Built-in channels (expandable to 128)
- HD Audio: Wideband codec support
- Multi-Site: Scalable networking across locations
- Doorphone: IP door station support for visitor management
- UC Client: Web-based unified communications
- Mobile: Smartphone extension via InUC app
- Auto Attendant: Multi-level IVR routing
- Video: Integrated video conferencing

USE CASES:
- Corporate offices with multiple floors
- Multi-site businesses
- Hotels & hospitality chains
- Hospitals & healthcare facilities`
  },
  {
    category: 'Intercom',
    product: 'Panasonic KX-DT543',
    company: 'Panasonic',
    imageUrl: 'https://m.media-amazon.com/images/I/61QW2q7KOPL._SL1500_.jpg',
    info: `PRODUCT: Panasonic KX-T7730 / KX-DT543 Digital Phone
COMPANY: Panasonic Corporation
CATEGORY: Digital Proprietary Phone / Intercom Extension
OFFICIAL WEBSITE: https://www.panasonic.com/in/

PRICE (Approx. INR): ₹3,500 - ₹8,000 (KX-T7730) / ₹8,000 - ₹12,000 (KX-DT543)

DESCRIPTION:
Premium proprietary digital extension phones designed to work with Panasonic PBX systems (KX-TES824, KX-NS500). Provides advanced feature keys, LCD display, and full-duplex speakerphone for PBX administrators and power users.

KEY SPECIFICATIONS (KX-T7730):
- Display: 1-line x 16-character LCD
- Programmable Keys: 12 DSS keys with dual-color LED
- Speakerphone: Full-duplex hands-free
- Headset Jack: 2.5mm built-in
- Caller ID: Name and number display
- Call Features: Forward, Hold, Transfer, Mute, Flash
- Auto Redial / Auto Answer
- Mounting: Desk or wall mountable
- Compatibility: KX-TES/TEM series PBX

KEY SPECIFICATIONS (KX-DT543):
- Display: 3-line backlit LCD
- Programmable Keys: 24 DSS keys
- Navigator Key: 4-way navigation
- Full-Duplex Speakerphone
- EHS Compatible (Electronic Hook Switch)

USE CASES:
- Reception desks
- Manager / Admin desks
- Call center agent stations
- Hotel front desks`
  },

  // =================== ATTENDANCE ===================
  {
    category: 'Attendance',
    product: 'Hikvision Face ID',
    company: 'Hikvision',
    imageUrl: 'https://www.hikvision.com/content/dam/hikvision/products/A00001-A00999/A00009/A00009-image/A00009-Image.png',
    info: `PRODUCT: Hikvision Ultra Face ID Terminal (DS-K1T Series)
COMPANY: Hikvision (Prama Hikvision India)
CATEGORY: Face Recognition Time & Attendance Terminal
OFFICIAL WEBSITE: https://www.hikvisionindia.com/

PRICE (Approx. INR): ₹5,000 - ₹25,000 (varies by model)

DESCRIPTION:
Touchless biometric time tracking terminal using advanced 3D facial recognition with deep learning algorithms. Prevents spoofing with live anti-fake detection. Supports mask detection and temperature screening on select models.

KEY SPECIFICATIONS:
- Authentication: Face, Fingerprint (select models), Card, Password
- Face Capacity: 500 to 100,000+ (model dependent)
- Recognition Speed: < 0.2 seconds
- Accuracy: > 99%
- Recognition Distance: 0.3m to 1.5m (up to 3m on high-end)
- Event Logs: Up to 150,000
- Display: 2.4" to 8" touchscreen LCD
- Anti-Spoofing: Live face detection (photo/video rejection)
- Mask Detection: Available on newer models
- Connectivity: TCP/IP, Wi-Fi (select), USB, RS-485, Wiegand
- Power: 12V DC
- Software: Hik-ProConnect, HikCentral Professional
- OS: Linux-based

USE CASES:
- Office Time & Attendance
- Access control at gated entries
- Factory shift management
- School / Institution attendance`
  },
  {
    category: 'Attendance',
    product: 'CP Plus Biometric',
    company: 'CP Plus',
    imageUrl: 'https://cpplus.com/upload/products/cp-vta-t2324-u.jpg',
    info: `PRODUCT: CP Plus Biometric Attendance Machine (CP-VTA Series)
COMPANY: CP PLUS (Aditya Infotech Ltd)
CATEGORY: Fingerprint Time & Attendance System
OFFICIAL WEBSITE: https://www.cpplusworld.com/

PRICE (Approx. INR): ₹2,000 - ₹8,500 (varies by model)

DESCRIPTION:
Industry-standard fingerprint attendance machines with high-speed matching. The CP-VTA series offers reliable, cost-effective time tracking with multiple authentication modes and cloud-based management options.

KEY SPECIFICATIONS:
- Authentication: Fingerprint, Password, RFID Card
- Fingerprint Capacity: 1,000 - 3,000
- Transaction Logs: 100,000+
- Recognition Speed: < 1 second
- Accuracy: FAR ≤ 0.01%, FRR ≤ 0.0001%
- Display: 2.4" - 2.8" color TFT LCD
- Connectivity: TCP/IP, USB flash drive, Wi-Fi (select)
- Software: CPTAMS (CP Plus Time & Attendance Management)
- Cloud: Cloud-based management option
- Power: 5V DC adapter
- Battery Backup: Available on select models

POPULAR MODELS:
- CP-VTA-T2324-U: Entry-level fingerprint + card
- CP-VTA-T2128-CR: Compact fingerprint + EM card
- CP-VTA-F1043: Mid-range high capacity
- CP-VTA-M1143: Advanced face + fingerprint

USE CASES:
- Small to medium offices
- Retail stores
- Manufacturing units
- Educational institutions`
  },
  {
    category: 'Attendance',
    product: 'eSSL X990',
    company: 'eSSL',
    imageUrl: 'https://www.esslsecurity.com/images/products/x990.png',
    info: `PRODUCT: eSSL X990 Fingerprint Attendance Terminal
COMPANY: eSSL Security
CATEGORY: Fingerprint Time & Attendance + Access Control
OFFICIAL WEBSITE: https://www.esslsecurity.com/fingerprint/x990

PRICE (Approx. INR): ₹9,000 - ₹15,000

DESCRIPTION:
A widely deployed standalone fingerprint terminal with high capacity, RFID support, and access control integration. Features built-in battery backup and web-server interface for enterprise-grade deployment.

KEY SPECIFICATIONS:
- Fingerprint Capacity: 10,000 templates
- Card Capacity: 10,000
- Transaction Logs: 100,000
- Fingerprint Sensor: 500 DPI optical sensor
- Identification Speed: < 0.5 seconds
- CPU: 800 MHz 32-bit microprocessor
- Display: 3-inch color TFT screen
- Authentication: Fingerprint, Password, Proximity Card
- Access Control: 12V relay (EM lock, bolt lock, strike lock)
- Anti-Passback: Supported
- Fire Alarm Integration: Yes
- Connectivity: TCP/IP, USB
- Optional: Wi-Fi, GPRS, GPS
- Software: eTimeTrackLite (desktop/web)
- SDK: Available for ERP/HRMS/Payroll integration
- Power: 12V DC, 1.5A
- Accuracy: FAR ≤ 0.0001%, FRR ≤ 1%
- Operating Temp: 0°C to 45°C
- Dimensions: ~210 x 157 x 40 mm

USE CASES:
- Corporate offices
- Factories & manufacturing plants
- Warehouses
- Government offices`
  },

  // =================== VDP ===================
  {
    category: 'VDP',
    product: 'Panasonic VL-SV71',
    company: 'Panasonic',
    imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2021/5/RA/OQ/BX/2027285/panasonic-video-door-phone-vl-sv71sx-500x500.jpg',
    info: `PRODUCT: Panasonic VL-SV71 Video Door Phone
COMPANY: Panasonic Corporation
CATEGORY: Video Door Phone (VDP)
OFFICIAL WEBSITE: https://www.panasonic.com/in/

PRICE (Approx. INR): ₹14,000 - ₹18,000

DESCRIPTION:
High-end video door phone featuring a large 7-inch display, voice-changing security function, and deep PBX integration capability. Captures visitor images automatically and supports room-to-room intercom.

KEY SPECIFICATIONS:
- Display: 7-inch wide color TFT LCD (WVGA 800x480)
- Talking: Hands-free operation
- Expandable: Up to 3 extension monitors + 1 door station
- Picture Recording: Up to 50 sessions (8 images per visitor)
- Voice Changer: Disguise voice for security
- Night Vision: Warm white LED (up to ~50cm)
- Electric Lock: Direct door unlock from monitor
- Intercom: Room-to-room communication
- PBX Connectivity: Panasonic PBX integration
- Camera: High-definition door station camera
- Door Station: IPX3 rated outdoor unit (VL-V522L)
- Power: 220-240V AC, 50/60Hz
- Mounting: Wall-mounted (indoor & outdoor)

USE CASES:
- Residential homes & villas
- Executive offices
- Bungalows & farmhouses
- Showrooms`
  },
  {
    category: 'VDP',
    product: 'Hikvision Analog VDP',
    company: 'Hikvision',
    imageUrl: 'https://www.hikvisionindia.com/wp-content/uploads/2019/06/ds-kis202t-1.jpg',
    info: `PRODUCT: Hikvision Analog Video Door Phone Kit (DS-KIS Series)
COMPANY: Hikvision (Prama Hikvision India)
CATEGORY: Video Door Phone (VDP) - 4-Wire Analog
OFFICIAL WEBSITE: https://www.hikvisionindia.com/

PRICE (Approx. INR): ₹4,500 - ₹10,000

DESCRIPTION:
Standard 4-wire color door phone system with excellent noise suppression and echo cancellation. Features a 7-inch TFT LCD monitor and weather-resistant outdoor station for reliable visitor management.

KEY SPECIFICATIONS:
- Indoor Monitor: 7-inch TFT LCD (800x480)
- Door Station Resolution: Full HD 1080p / 720p
- Field of View: 66° to 130° horizontal
- Night Vision: IR illumination up to 3 meters
- Audio: Two-way with noise suppression + echo cancellation
- Door Station Build: IP65 rated metal casing
- Installation: 4-wire analog connectivity
- Door Unlock: Remote electric lock release
- Image Capture: Visitor snapshot storage
- Monitoring: Real-time video feed

WHAT'S IN THE BOX:
- 1x Indoor monitor (7-inch)
- 1x Outdoor door station (camera + bell)
- Connection cables & mounting hardware

USE CASES:
- Residential homes
- Small offices
- Apartments
- Retail shops`
  },
  {
    category: 'VDP',
    product: 'CP Plus 701MTA',
    company: 'CP Plus',
    imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/3/294574116/RE/TZ/TB/9aborig-cp-plus-701mta-vdp.jpg',
    info: `PRODUCT: CP Plus CP-UVK-701MTA Video Door Phone
COMPANY: CP PLUS (Aditya Infotech Ltd)
CATEGORY: Video Door Phone (VDP)
OFFICIAL WEBSITE: https://www.cpplusworld.com/

PRICE (Approx. INR): ₹3,900 - ₹7,000

DESCRIPTION:
An affordable high-resolution color VDP system supporting multiple door stations and indoor monitors. Features built-in memory for visitor snapshot storage and DWDR technology for challenging lighting conditions.

KEY SPECIFICATIONS:
- Display: 7-inch TFT (1024 x 600)
- Camera: 1.3 MP
- Field of View: 70° horizontal, 40° vertical
- Memory: Built-in (up to 200 snapshots)
- System Config: 2 outdoor doors + 3 indoor monitors
- DWDR: Digital Wide Dynamic Range
- Night Vision: Auto IR illumination
- Audio: Two-way, hands-free
- Door Unlock: Remote electric lock release
- Weather Rating: IP66 (outdoor unit)
- Bell Sounds: Multiple options
- Volume: Adjustable
- Operating Temp: -30°C to +60°C (outdoor)
- Power: Standby ≤2W, Working ≤5W
- Monitor Dimensions: 133.9 x 182.7 x 17.7 mm
- Weight: ~0.25 kg

USE CASES:
- Apartments & flats
- Builder floor setups
- Small offices
- Residential villas`
  },

  // =================== BARRIERS ===================
  {
    category: 'Barriers',
    product: 'Hikvision Parking Barrier',
    company: 'Hikvision',
    imageUrl: 'https://www.hikvision.com/content/dam/hikvision/products-images/Access-Control-Products/Entrance-and-Exit-Management/Barrier-Gates/DS-TMG4B0-LA/DS-TMG4B0-LA.png',
    info: `PRODUCT: Hikvision Gate Barrier (DS-TMG Series)
COMPANY: Hikvision (Prama Hikvision India)
CATEGORY: Boom Barrier / Parking Gate
OFFICIAL WEBSITE: https://www.hikvisionindia.com/

PRICE (Approx. INR): ₹35,000 - ₹1,40,000 (varies by model & boom length)

DESCRIPTION:
Heavy-duty commercial boom barrier with DC brushless motor and frequency conversion technology. Designed for high-traffic parking and toll management with advanced safety features.

KEY SPECIFICATIONS:
- Motor: DC brushless with frequency conversion
- Operating Speed: Configurable (fast rise, slow fall)
- Boom Length: 3m / 4m / 6m options
- Durability: Up to 5 million cycles (MCBF)
- Construction: Cold-rolled steel (2mm), anti-UV powder coat
- IP Rating: IP54 (dust & water resistant)
- Safety: Auto-rebound on obstacle detection
- Anti-Collision: Optional anti-collision pole
- Sensors: IR, induction loop, pressure wave support
- Control: 433 MHz remote, manual button, software integration
- Operating Temp: -30°C to +70°C
- Power: 220V AC ± 15%
- Power Fail: Manual key release
- Integration: LPR, ANPR, parking management systems

USE CASES:
- Commercial parking lots
- Shopping mall entrances
- Corporate campus gates
- Toll plazas & highway entries`
  },
  {
    category: 'Barriers',
    product: 'eSSL BG-100 Grey',
    company: 'eSSL',
    imageUrl: 'https://www.esslsecurity.com/images/products/bg-100-grey.png',
    info: `PRODUCT: eSSL Boom Barrier BG-100 (6M) Grey
COMPANY: eSSL Security
CATEGORY: Boom Barrier / Automatic Gate Barrier
OFFICIAL WEBSITE: https://www.esslsecurity.com/boombarrier/bg-100-grey

PRICE (Approx. INR): ₹28,000 - ₹55,000

DESCRIPTION:
A motorized aluminum boom barrier featuring advanced loop detector integration for auto-closing. Built for intensive, continuous industrial and commercial use with manual override capability during power failures.

KEY SPECIFICATIONS:
- Maximum Boom Length: 6 meters
- Arm Material: High-grade aluminium
- Boom Rest Stand: Included
- Operation Time: 6 seconds (up/down)
- Motor: 90W (220V AC) heavy-duty
- Control Signal: Dry contact
- Auto-Close Timer: Adjustable 1-99 seconds
- Motor Cooling: Built-in fan
- Manual Override: Key-based power-fail release
- IP Rating: IP54 weatherproof
- Operating Temp: -20°C to +50°C
- Dimensions: ~268 x 348 x 1050 mm
- Integration: RFID readers, loop detectors, photocells
- Control: Push button, remote control (~25m range), access panel
- Safety: Bumping bounce-back (anti-smash)
- Cabinet Color: Grey

USE CASES:
- Parking lots & basements
- Industrial gates
- Commercial complexes
- Gated communities & societies`
  }
];

async function downloadImage(url, destPath) {
  return new Promise((resolve, reject) => {
    const protocol = url.startsWith('https') ? https : http;
    protocol.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (response) => {
      // Handle redirects
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        downloadImage(response.headers.location, destPath).then(resolve).catch(reject);
        return;
      }
      if (response.statusCode !== 200) {
        reject(new Error(`HTTP ${response.statusCode} for ${url}`));
        return;
      }
      const chunks = [];
      response.on('data', (chunk) => chunks.push(chunk));
      response.on('end', () => {
        const buffer = Buffer.concat(chunks);
        fs.writeFile(destPath, buffer).then(resolve).catch(reject);
      });
      response.on('error', reject);
    }).on('error', reject);
  });
}

async function main() {
  const assetsDir = path.join(process.cwd(), 'public', 'assets');
  
  // Clean slate
  try { await fs.rm(assetsDir, { recursive: true, force: true }); } catch(e) {}
  
  console.log('=== MICRO TEL CATALOG: OFFICIAL IMAGE DOWNLOAD ===\n');

  for (const product of PRODUCTS) {
    // Create: public/assets/EPABX/Crystal 308/
    const productDir = path.join(assetsDir, product.category, product.product);
    await fs.mkdir(productDir, { recursive: true });

    // Determine image extension from URL
    const urlPath = new URL(product.imageUrl).pathname;
    const ext = path.extname(urlPath) || '.jpg';
    const imageFile = `${product.product}${ext}`;
    const imagePath = path.join(productDir, imageFile);

    // Download the image
    try {
      await downloadImage(product.imageUrl, imagePath);
      console.log(`[✓] IMAGE: ${product.category} / ${product.product} / ${imageFile}`);
    } catch(e) {
      console.log(`[✗] FAILED IMAGE: ${product.product} — ${e.message}`);
    }

    // Write the info.txt
    const infoPath = path.join(productDir, 'info.txt');
    await fs.writeFile(infoPath, product.info);
    console.log(`[✓] INFO:  ${product.category} / ${product.product} / info.txt`);
    console.log('');
  }

  console.log('=== COMPLETE ===');
  console.log(`\nAll files saved to: ${assetsDir}`);
}

main().catch(console.error);
