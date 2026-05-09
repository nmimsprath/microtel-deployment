import fs from 'fs/promises';
import path from 'path';

const BASE = path.join(process.cwd(), 'public', 'assets');

const CATALOG = {
  'CP Plus': {
    website: 'https://www.cpplusworld.com/',
    products: {
      'CCTV - Analog Kits': {
        info: `PRODUCT: CP Plus 16-Channel HD CCTV Analog Kit
COMPANY: CP PLUS (Aditya Infotech Ltd)
CATEGORY: CCTV Surveillance
OFFICIAL WEBSITE: https://www.cpplusworld.com/
PRICE (INR): ₹22,000 - ₹35,000

DESCRIPTION:
India's #1 CCTV brand. Cost-effective 16-channel HD surveillance kit with Cosmic Series cameras, remote monitoring via iCMOB app, and H.265+ compression.

SPECIFICATIONS:
- DVR: 16-Channel HDCVI
- Resolution: 2.4MP Cosmic Series cameras
- Cameras: Dome + Bullet mix (IP66 weatherproof)
- Compression: H.265 / H.264+
- Night Vision: IR up to 20m
- Smart Features: SMD (Smart Motion Detection)
- Remote App: iCMOB / gCMOB (Android/iOS)
- PC Software: KVMS Pro
- Storage: Up to 8TB HDD
- Audio: Coaxitron (audio over coax)

KIT INCLUDES:
- 1x 16-CH HDCVI DVR
- 16x 2.4MP Cameras
- 1x 16-CH SMPS Power Supply
- 3+1 Coaxial cable roll
- BNC Connectors + DC Pins

IDEAL FOR: Offices, retail chains, apartments, schools`
      },
      'Attendance - CPTAMS Unit': {
        info: `PRODUCT: CP Plus Biometric Attendance Machine (CP-VTA Series)
COMPANY: CP PLUS (Aditya Infotech Ltd)
CATEGORY: Time & Attendance
OFFICIAL WEBSITE: https://www.cpplusworld.com/
PRICE (INR): ₹2,000 - ₹8,500

DESCRIPTION:
Fingerprint attendance machines with high-speed matching, multiple authentication modes, and cloud-based management via CPTAMS software.

SPECIFICATIONS:
- Authentication: Fingerprint + Password + RFID Card
- Fingerprint Capacity: 1,000 - 3,000
- Transaction Logs: 100,000+
- Speed: < 1 second recognition
- Accuracy: FAR ≤ 0.01%, FRR ≤ 0.0001%
- Display: 2.4" - 2.8" color TFT LCD
- Connectivity: TCP/IP, USB, Wi-Fi (select models)
- Software: CPTAMS
- Battery Backup: Available on select models

POPULAR MODELS:
- CP-VTA-T2324-U (Entry-level)
- CP-VTA-T2128-CR (Compact)
- CP-VTA-F1043 (Mid-range)
- CP-VTA-M1143 (Face + Fingerprint)

IDEAL FOR: Offices, retail stores, factories, schools`
      },
      'VDP - 701MTA': {
        info: `PRODUCT: CP Plus CP-UVK-701MTA Video Door Phone
COMPANY: CP PLUS (Aditya Infotech Ltd)
CATEGORY: Video Door Phone (VDP)
OFFICIAL WEBSITE: https://www.cpplusworld.com/
PRICE (INR): ₹3,900 - ₹7,000

DESCRIPTION:
Affordable 7-inch color VDP with built-in memory for 200 snapshots, DWDR technology, IP66 outdoor unit, and support for 2 doors + 3 monitors.

SPECIFICATIONS:
- Display: 7-inch TFT (1024 x 600)
- Camera: 1.3 MP
- Field of View: H:70°, V:40°
- Memory: Built-in, up to 200 snapshots
- System: 2 outdoor + 3 indoor monitors
- DWDR: Yes (Digital Wide Dynamic Range)
- Night Vision: Auto IR illumination
- Audio: Two-way, hands-free
- Door Unlock: Remote electric lock
- Outdoor Rating: IP66 weatherproof
- Operating Temp: -30°C to +60°C
- Power: Standby ≤2W, Working ≤5W
- Weight: ~0.25 kg

IDEAL FOR: Apartments, builder floors, offices, villas`
      }
    }
  },

  'Crystal': {
    website: 'https://crystalpbx.com/',
    products: {
      'EPABX - Inspire 308': {
        info: `PRODUCT: Crystal Inspire 308 EPABX System
COMPANY: Crystal Smart Solutions
CATEGORY: EPABX (Private Branch Exchange)
OFFICIAL WEBSITE: https://crystalpbx.com/
PRICE (INR): ₹6,500 - ₹8,500

DESCRIPTION:
Compact analog EPABX for small offices and SOHO. 3 trunk lines, 8 extensions, DSP architecture, built-in auto attendant and caller ID.

SPECIFICATIONS:
- Trunk Lines: 3 (CO Lines)
- Extensions: 8 (Analog)
- Architecture: DSP-based
- Auto Attendant: Built-in welcome message / IVR
- Caller ID: DTMF & FSK on trunks + extensions
- Call Features: Transfer, Hold, Pick-Up, Forward, Conference (3-party)
- Power Failure Transfer: Built-in PFT port
- Programming: Remote programming support
- Mounting: Wall-mountable
- Power: 12V DC, 2A external adaptor
- Dimensions: ~231 x 162.5 x 55 mm
- Weight: ~0.65 kg
- Operating Temp: 0°C to 45°C

IDEAL FOR: Small offices, clinics, pharmacies, SOHO`
      },
      'Intercom - Society Link': {
        info: `PRODUCT: Crystal Society Link Intercom System
COMPANY: Crystal Smart Solutions
CATEGORY: Multi-Apartment Intercom
OFFICIAL WEBSITE: https://crystalpbx.com/
PRICE (INR): ₹8,000 - ₹45,000+

DESCRIPTION:
Multi-apartment intercom backbone for housing societies. Supports 4 to 2000+ lines with simplified loop wiring, flat-to-flat/security communication, and emergency alarm features.

SPECIFICATIONS:
- Scalability: 4 to 2000+ lines
- Communication: Flat-to-Security, Flat-to-Flat, Security-to-Flat
- Caller ID: All extensions
- Call Features: Transfer, Forward, Conference
- Security: Panic alarm, Cable cut alarm
- Door Lock: Electronic lock integration
- DND: Per extension
- Wiring: Simplified loop architecture
- Weather Resistant: Outdoor-rated guard station
- Mounting: Compact wall-mount units

IDEAL FOR: Housing societies, commercial complexes, gated communities`
      }
    }
  },

  'NEC': {
    website: 'https://in.nec.com/',
    products: {
      'EPABX - SL2100': {
        info: `PRODUCT: NEC UNIVERGE SL2100
COMPANY: NEC Corporation
CATEGORY: EPABX / IP-PBX Hybrid
OFFICIAL WEBSITE: https://in.nec.com/
PRICE (INR): ₹20,000 - ₹60,000

DESCRIPTION:
Enterprise-grade hybrid communication platform. Blends analog, digital, and VoIP with unified communications, video conferencing, and mobile extension support.

SPECIFICATIONS:
- Scalability: Up to 128 extensions
- Connectivity: Analog + ISDN (BRI/PRI) + SIP
- VoIP: Built-in channels (expandable)
- Default Config: 3 trunks, 8 extensions
- Voicemail: InMail 4-port (expandable)
- UC Features: Video conferencing, presence, messaging
- Mobile Extension: InUC smartphone app
- Security: InGuard toll fraud protection
- Auto Attendant: Multi-level IVR
- Call Recording: Built-in
- Mounting: Wall or rack

IDEAL FOR: SMB offices (10-128 users), hotels, call centers`
      },
      'Intercom - IP Solution': {
        info: `PRODUCT: NEC SL2100 IP Intercom Solution
COMPANY: NEC Corporation
CATEGORY: IP Intercom / SIP System
OFFICIAL WEBSITE: https://in.nec.com/
PRICE (INR): ₹30,000 - ₹75,000+

DESCRIPTION:
SIP-based intercom system on the SL2100 platform. HD voice, PoE support, video conferencing, multi-site networking for enterprise internal communication.

SPECIFICATIONS:
- Protocol: Full SIP/IP
- Power: PoE (Power over Ethernet)
- VoIP: Built-in, expandable to 128 channels
- Audio: HD wideband codec
- Multi-Site: Scalable networking across locations
- Doorphone: IP door station support
- UC Client: Web-based unified communications
- Mobile: InUC smartphone extension
- Auto Attendant: Multi-level IVR
- Video: Integrated video conferencing

IDEAL FOR: Corporate offices, multi-site businesses, hospitals, hotels`
      }
    }
  },

  'Panasonic': {
    website: 'https://www.panasonic.com/in/',
    products: {
      'EPABX - KX-TES824': {
        info: `PRODUCT: Panasonic KX-TES824
COMPANY: Panasonic Corporation
CATEGORY: Advanced Hybrid PBX
OFFICIAL WEBSITE: https://www.panasonic.com/in/
PRICE (INR): ₹12,500 - ₹25,000

DESCRIPTION:
Industry-standard analog hybrid PBX. Extremely durable, expandable from 3x8 to 8x24, with DISA, UCD, SMDR, doorphone support, and USB programming.

SPECIFICATIONS:
- Default: 3 CO Lines, 8 Extensions
- Max Expansion: 8 CO Lines, 24 Extensions
- DISA: 3-level auto greeting
- UCD: Uniform Call Distribution
- SMDR: Call cost tracking
- Doorphone: Up to 4 doorphones + openers
- Voice Messaging: Optional card
- Day/Night/Lunch Mode: Configurable routing
- USB Port: PC programming
- Battery Backup: Built-in interface
- Compatible Phones: KX-T7730 proprietary phones
- Power: 110-240V AC
- Dimensions: ~334 x 390 x 270 mm
- Weight: ~12 kg

IDEAL FOR: Medium offices, warehouses, hotels, schools`
      },
      'Intercom - KX-DT543': {
        info: `PRODUCT: Panasonic KX-T7730 / KX-DT543 Digital Phone
COMPANY: Panasonic Corporation
CATEGORY: Digital Proprietary Phone / Intercom
OFFICIAL WEBSITE: https://www.panasonic.com/in/
PRICE (INR): ₹3,500 - ₹12,000

DESCRIPTION:
Premium digital extension phones for Panasonic PBX systems. LCD display, programmable feature keys, full-duplex speakerphone, headset jack.

SPECIFICATIONS (KX-T7730):
- Display: 1-line x 16-char LCD
- Programmable Keys: 12 DSS with dual-color LED
- Speakerphone: Full-duplex hands-free
- Headset Jack: 2.5mm built-in
- Caller ID: Name + number display
- Features: Forward, Hold, Transfer, Mute, Flash
- Mounting: Desk or wall
- Compatible: KX-TES/TEM PBX series

SPECIFICATIONS (KX-DT543):
- Display: 3-line backlit LCD
- Keys: 24 DSS programmable
- Navigator: 4-way navigation key
- EHS: Electronic Hook Switch compatible

IDEAL FOR: Reception desks, managers, call centers, hotels`
      },
      'VDP - VL-SV71': {
        info: `PRODUCT: Panasonic VL-SV71 Video Door Phone
COMPANY: Panasonic Corporation
CATEGORY: Video Door Phone (VDP)
OFFICIAL WEBSITE: https://www.panasonic.com/in/
PRICE (INR): ₹14,000 - ₹18,000

DESCRIPTION:
Premium 7-inch VDP with voice changer security, picture recording (50 sessions), night vision, electric lock release, and PBX integration.

SPECIFICATIONS:
- Display: 7" wide color TFT LCD (800x480)
- Operation: Hands-free
- Expandable: Up to 3 monitors + 1 door station
- Picture Recording: 50 sessions, 8 images each
- Voice Changer: Security voice disguise
- Night Vision: Warm white LED (~50cm)
- Electric Lock: Direct unlock from monitor
- Intercom: Room-to-room communication
- PBX Integration: Panasonic PBX compatible
- Door Station: IPX3 rated (VL-V522L)
- Power: 220-240V AC

IDEAL FOR: Homes, villas, executive offices, farmhouses`
      }
    }
  },

  'Hikvision': {
    website: 'https://www.hikvisionindia.com/',
    products: {
      'CCTV - Turbo HD Kits': {
        info: `PRODUCT: Hikvision 16-Channel Turbo HD CCTV Kit
COMPANY: Prama Hikvision India
CATEGORY: CCTV Surveillance
OFFICIAL WEBSITE: https://www.hikvisionindia.com/
PRICE (INR): ₹25,000 - ₹40,000

DESCRIPTION:
Complete 16-channel surveillance with AcuSense technology, H.265+ compression, and Hik-Connect remote monitoring app.

SPECIFICATIONS:
- DVR: 16-Channel Turbo HD (DS-7116 series)
- Resolution: 2MP / 5MP options
- Cameras: Dome + Bullet mix
- Compression: H.265+ / H.265 Pro+
- Night Vision: IR 20-40m
- Smart: AcuSense, Motion Detection 2.0
- Output: HDMI + VGA
- Storage: Up to 10TB HDD
- Remote: Hik-Connect app (iOS/Android)
- Cameras: IP67 rated outdoor
- Power: 12V DC cameras, 220V AC DVR

IDEAL FOR: Offices, retail, factories, residential societies`
      },
      'Attendance - Ultra Face ID': {
        info: `PRODUCT: Hikvision Ultra Face ID Terminal (DS-K1T Series)
COMPANY: Prama Hikvision India
CATEGORY: Face Recognition Attendance
OFFICIAL WEBSITE: https://www.hikvisionindia.com/
PRICE (INR): ₹5,000 - ₹25,000

DESCRIPTION:
Touchless face recognition with deep learning AI. Anti-spoofing, mask detection, <0.2s recognition, up to 100,000 face capacity on high-end models.

SPECIFICATIONS:
- Authentication: Face, Fingerprint (select), Card, Password
- Face Capacity: 500 to 100,000+
- Speed: < 0.2 seconds
- Accuracy: > 99%
- Distance: 0.3m to 3m
- Event Logs: Up to 150,000
- Display: 2.4" to 8" touchscreen
- Anti-Spoofing: Live face detection
- Mask Detection: Yes (newer models)
- Connectivity: TCP/IP, Wi-Fi, USB, RS-485, Wiegand
- Software: Hik-ProConnect, HikCentral
- OS: Linux-based
- Power: 12V DC

IDEAL FOR: Offices, factories, schools, gated entries`
      },
      'VDP - Hybrid VDP': {
        info: `PRODUCT: Hikvision Analog/Hybrid Video Door Phone (DS-KIS Series)
COMPANY: Prama Hikvision India
CATEGORY: Video Door Phone (VDP)
OFFICIAL WEBSITE: https://www.hikvisionindia.com/
PRICE (INR): ₹4,500 - ₹10,000

DESCRIPTION:
4-wire color VDP with 7-inch TFT LCD, noise suppression, echo cancellation, IP65 outdoor station, and IR night vision up to 3m.

SPECIFICATIONS:
- Indoor Monitor: 7" TFT LCD (800x480)
- Resolution: Full HD 1080p / 720p
- Field of View: 66° to 130° horizontal
- Night Vision: IR up to 3 meters
- Audio: Two-way + noise suppression + echo cancel
- Outdoor Station: IP65 metal casing
- Installation: 4-wire analog
- Door Unlock: Remote electric lock
- Image Capture: Visitor snapshot storage

IDEAL FOR: Homes, small offices, apartments, retail`
      },
      'Barriers - Gate Barriers': {
        info: `PRODUCT: Hikvision Gate Barrier (DS-TMG Series)
COMPANY: Prama Hikvision India
CATEGORY: Boom Barrier / Parking Gate
OFFICIAL WEBSITE: https://www.hikvisionindia.com/
PRICE (INR): ₹35,000 - ₹1,40,000

DESCRIPTION:
Heavy-duty commercial boom barrier. DC brushless motor, frequency conversion, configurable speed, up to 5 million cycles.

SPECIFICATIONS:
- Motor: DC brushless, frequency conversion
- Speed: Configurable (fast rise, slow fall)
- Boom: 3m / 4m / 6m options
- Durability: 5 million cycles MCBF
- Build: Cold-rolled steel, anti-UV powder coat
- IP Rating: IP54
- Safety: Auto-rebound on obstacle
- Sensors: IR, induction loop, pressure wave
- Control: Remote (433MHz), button, software
- Temp: -30°C to +70°C
- Power: 220V AC
- Manual Release: Key-based
- Integration: LPR, ANPR, parking systems

IDEAL FOR: Parking lots, malls, corporate gates, toll plazas`
      }
    }
  },

  'eSSL': {
    website: 'https://www.esslsecurity.com/',
    products: {
      'Attendance - X990 Pro': {
        info: `PRODUCT: eSSL X990 Fingerprint Attendance Terminal
COMPANY: eSSL Security
CATEGORY: Fingerprint Time & Attendance + Access Control
OFFICIAL WEBSITE: https://www.esslsecurity.com/fingerprint/x990
PRICE (INR): ₹9,000 - ₹15,000

DESCRIPTION:
High-capacity standalone fingerprint terminal. 10,000 fingerprints, 100,000 logs, 500 DPI optical sensor, access control relay, and eTimeTrackLite software.

SPECIFICATIONS:
- Fingerprint Capacity: 10,000 templates
- Card Capacity: 10,000
- Transaction Logs: 100,000
- Sensor: 500 DPI optical
- Speed: < 0.5 seconds
- CPU: 800 MHz 32-bit
- Display: 3" color TFT
- Auth: Fingerprint, Password, Proximity Card
- Access Control: 12V relay (EM/bolt/strike lock)
- Anti-Passback: Yes
- Fire Alarm: Integration supported
- Connectivity: TCP/IP, USB
- Optional: Wi-Fi, GPRS, GPS
- Software: eTimeTrackLite
- SDK: ERP/HRMS/Payroll integration
- Power: 12V DC, 1.5A
- FAR: ≤ 0.0001%
- Temp: 0°C to 45°C
- Size: ~210 x 157 x 40 mm

IDEAL FOR: Offices, factories, warehouses, government`
      },
      'Barriers - BG-100 Grey': {
        info: `PRODUCT: eSSL Boom Barrier BG-100 (6M) Grey
COMPANY: eSSL Security
CATEGORY: Automatic Boom Barrier
OFFICIAL WEBSITE: https://www.esslsecurity.com/boombarrier/bg-100-grey
PRICE (INR): ₹28,000 - ₹55,000

DESCRIPTION:
Motorized aluminium boom barrier. 6-meter boom, 6-second operation, loop detector integration, IP54 weatherproof, manual override for power failures.

SPECIFICATIONS:
- Max Boom Length: 6 meters
- Arm Material: High-grade aluminium
- Boom Rest Stand: Included
- Operation Time: 6 seconds (up/down)
- Motor: 90W (220V AC)
- Auto-Close Timer: 1-99 seconds adjustable
- Motor Cooling: Built-in fan
- Manual Override: Key-based
- IP Rating: IP54
- Temp: -20°C to +50°C
- Size: ~268 x 348 x 1050 mm
- Integration: RFID, loop detectors, photocells
- Control: Button, remote (~25m), access panel
- Safety: Anti-smash bounce-back
- Color: Grey

IDEAL FOR: Parking lots, industrial gates, commercial complexes, societies`
      }
    }
  }
};

async function main() {
  await fs.mkdir(BASE, { recursive: true });
  let count = 0;

  for (const [company, data] of Object.entries(CATALOG)) {
    for (const [productName, productData] of Object.entries(data.products)) {
      const folderPath = path.join(BASE, company, productName);
      await fs.mkdir(folderPath, { recursive: true });

      // Write info.txt
      await fs.writeFile(path.join(folderPath, 'info.txt'), productData.info);
      count++;
      console.log('[+] ' + company + ' / ' + productName);
      console.log('    ' + folderPath);
    }
  }

  console.log('\\n=== DONE: ' + count + ' products created ===');
  console.log('Location: ' + BASE);
}

main().catch(console.error);
