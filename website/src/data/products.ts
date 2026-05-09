export interface Product {
  id: string;
  name: string;
  company: string;
  category: string;
  price: string;
  description: string;
  specs: string[];
  idealFor: string;
  image: string;
  slug: string;
}

export const products: Product[] = [
  {
    id: "cpplus-cctv",
    name: "16-Channel Analog CCTV Kit",
    company: "CP Plus",
    category: "CCTV",
    price: "₹12,000 – ₹28,000",
    description: "Complete 16-channel CCTV surveillance kit with Cosmic HD DVR, bullet/dome cameras, and remote viewing via gCMOB app.",
    specs: [
      "DVR: CP-UVR-1601K1-HC (16CH)",
      "Resolution: 1080p Full HD",
      "Cameras: 2.4MP Bullet + Dome",
      "Night Vision: 20m IR range",
      "Compression: H.265",
      "Storage: Up to 8TB HDD",
      "Remote: gCMOB App (iOS/Android)",
      "Weather: IP66 rated outdoor cameras"
    ],
    idealFor: "Offices, retail, factories, residential",
    image: "/assets/CP Plus/CCTV - Analog Kits/image.png",
    slug: "cpplus-cctv-analog-kits"
  },
  {
    id: "cpplus-attendance",
    name: "CP-VTA Biometric Attendance",
    company: "CP Plus",
    category: "Attendance",
    price: "₹2,000 – ₹8,500",
    description: "Fingerprint attendance machines with high-speed matching, multiple authentication modes, and cloud-based management via CPTAMS software.",
    specs: [
      "Authentication: Fingerprint + Password + RFID",
      "Fingerprint Capacity: 1,000 – 3,000",
      "Transaction Logs: 100,000+",
      "Speed: < 1 second recognition",
      "Display: 2.4\" – 2.8\" color TFT LCD",
      "Connectivity: TCP/IP, USB, Wi-Fi",
      "Software: CPTAMS",
      "Battery Backup: Available"
    ],
    idealFor: "Offices, retail stores, factories, schools",
    image: "/assets/CP Plus/Attendance - CPTAMS Unit/image.png",
    slug: "cpplus-attendance-cptams"
  },
  {
    id: "cpplus-vdp",
    name: "CP-UVK-701MTA Video Door Phone",
    company: "CP Plus",
    category: "VDP",
    price: "₹4,500 – ₹7,500",
    description: "7-inch color video door phone with night vision, intercom, and electromagnetic lock support for residential and office security.",
    specs: [
      "Display: 7\" TFT Color Monitor",
      "Camera: CMOS with IR LEDs",
      "Night Vision: Auto IR illumination",
      "Intercom: Two-way audio",
      "Lock Support: EM lock release button",
      "Connectivity: 4-wire connection",
      "Mounting: Surface mount",
      "Power: AC 100-240V"
    ],
    idealFor: "Homes, apartments, offices, clinics",
    image: "/assets/CP Plus/VDP - 701MTA/image.png",
    slug: "cpplus-vdp-701mta"
  },
  {
    id: "crystal-epabx",
    name: "Crystal Inspire 308 EPABX",
    company: "Crystal",
    category: "EPABX",
    price: "₹3,500 – ₹5,500",
    description: "Compact 3CO + 8 extension EPABX system with auto attendant, music on hold, and flexible trunk/extension configuration.",
    specs: [
      "Configuration: 3 CO lines + 8 Extensions",
      "Auto Attendant: Built-in",
      "Music on Hold: Built-in",
      "Call Transfer: Attended & blind",
      "Call Forwarding: Busy/No-answer/All",
      "Conference: 3-party",
      "Intercom: Extension to extension",
      "Power: 220V AC with battery backup"
    ],
    idealFor: "Small offices, clinics, shops",
    image: "/assets/Crystal/EPABX - Inspire 308/image.png",
    slug: "crystal-epabx-inspire-308"
  },
  {
    id: "crystal-intercom",
    name: "Crystal Society Link Intercom",
    company: "Crystal",
    category: "Intercom",
    price: "₹500 – ₹1,200 per unit",
    description: "Multi-apartment audio intercom system with guard station, lobby panel, and individual room units for residential societies.",
    specs: [
      "Type: Multi-apartment intercom",
      "Guard Station: Dedicated unit",
      "Lobby Panel: Weatherproof outdoor",
      "Room Units: Individual handsets",
      "Wiring: 2-wire system",
      "Capacity: Up to 200+ apartments",
      "Features: Door release, call transfer",
      "Power: 12V DC"
    ],
    idealFor: "Housing societies, apartments, gated communities",
    image: "/assets/Crystal/Intercom - Society Link/image.png",
    slug: "crystal-intercom-society-link"
  },
  {
    id: "nec-epabx",
    name: "NEC SL2100 EPABX System",
    company: "NEC",
    category: "EPABX",
    price: "₹8,800 – ₹23,250",
    description: "Enterprise IP-PBX system supporting 128 trunks and 128 stations with built-in voicemail, UC, and InGuard toll fraud protection.",
    specs: [
      "Capacity: Up to 128 trunks + 128 stations",
      "Type: Hybrid IP-PBX",
      "Voicemail: InMail built-in",
      "UC: InUC (no external server)",
      "Security: InGuard toll fraud protection",
      "Trunks: SIP, PRI, BRI, Analog",
      "Phones: Digital + IP multiline",
      "Warranty: 5 years (authorized)"
    ],
    idealFor: "Medium-large offices, hotels, hospitals",
    image: "/assets/NEC/EPABX - SL2100/image.png",
    slug: "nec-epabx-sl2100"
  },
  {
    id: "nec-intercom",
    name: "NEC DT430 IP Phone",
    company: "NEC",
    category: "Intercom",
    price: "₹3,750 – ₹8,000",
    description: "24-button digital display phone for NEC SL2100 with full-duplex speakerphone, backlit LCD, and programmable keys.",
    specs: [
      "Type: 24-button IP telephone",
      "Display: Backlit LCD",
      "Speakerphone: Full-duplex",
      "Keys: 24 programmable function keys",
      "Audio: HD voice codec",
      "PoE: IEEE 802.3af support",
      "Headset: RJ-9 port",
      "Compatible: NEC SL2100 system"
    ],
    idealFor: "Offices, reception desks, call centers",
    image: "/assets/NEC/Intercom - IP Solution/image.png",
    slug: "nec-intercom-ip-solution"
  },
  {
    id: "panasonic-epabx",
    name: "Panasonic KX-TES824 EPABX",
    company: "Panasonic",
    category: "EPABX",
    price: "₹3,700 – ₹12,000",
    description: "Advanced hybrid PBX with 8 CO lines and 24 extensions, built-in DISA, caller ID, and USB port for PC programming.",
    specs: [
      "Configuration: 3CO + 8 Ext (expandable 8+24)",
      "DISA: Built-in auto attendant",
      "Caller ID: FSK/DTMF compatible",
      "Music on Hold: Built-in + external",
      "Conference: 3-party",
      "USB: PC programming port",
      "UPS: Built-in battery charging",
      "Expansion: KX-TE82480 cards"
    ],
    idealFor: "Small-medium offices, clinics, retail",
    image: "/assets/Panasonic/EPABX - KX-TES824/image.png",
    slug: "panasonic-epabx-kx-tes824"
  },
  {
    id: "panasonic-intercom",
    name: "Panasonic KX-T7730 Proprietary Phone",
    company: "Panasonic",
    category: "Intercom",
    price: "₹2,500 – ₹4,500",
    description: "12-key digital proprietary phone with 1-line LCD display, speakerphone, and 12 programmable function keys for Panasonic PBX.",
    specs: [
      "Type: 12-key digital proprietary phone",
      "Display: 1-line LCD",
      "Keys: 12 programmable function keys",
      "Speakerphone: Half-duplex",
      "Headset: 2.5mm jack",
      "Wall Mount: Yes",
      "Compatible: KX-TES824, KX-TDE series",
      "Color: White / Black"
    ],
    idealFor: "Offices, reception, secretary desks",
    image: "/assets/Panasonic/Intercom - KX-DT543/image.png",
    slug: "panasonic-intercom-kx-dt543"
  },
  {
    id: "panasonic-vdp",
    name: "Panasonic VL-SV71 Video Intercom",
    company: "Panasonic",
    category: "VDP",
    price: "₹8,000 – ₹14,000",
    description: "7-inch widescreen video intercom with electric door release, 2-wire installation, and expandable up to 2 monitors.",
    specs: [
      "Display: 7\" Widescreen color monitor",
      "Camera: Wide-angle CMOS",
      "Night Vision: LED illumination",
      "Installation: 2-wire connection",
      "Door Release: Electric lock support",
      "Expandable: Up to 2 monitors",
      "Recording: Manual snapshot",
      "Intercom: Monitor-to-monitor"
    ],
    idealFor: "Homes, villas, bungalows, offices",
    image: "/assets/Panasonic/VDP - VL-SV71/image.png",
    slug: "panasonic-vdp-vl-sv71"
  },
  {
    id: "hikvision-cctv",
    name: "Hikvision Turbo HD 16CH Kit",
    company: "Hikvision",
    category: "CCTV",
    price: "₹25,000 – ₹40,000",
    description: "Complete 16-channel surveillance with AcuSense technology, H.265+ compression, and Hik-Connect remote monitoring app.",
    specs: [
      "DVR: DS-7216HUHI-K2 (16CH Turbo HD)",
      "Resolution: 2MP / 5MP options",
      "Cameras: Dome + Bullet mix",
      "Compression: H.265 Pro+",
      "Night Vision: IR 20-40m",
      "Smart: AcuSense, Motion Detection 2.0",
      "Output: HDMI + VGA",
      "Storage: Up to 10TB HDD"
    ],
    idealFor: "Offices, retail, factories, residential",
    image: "/assets/Hikvision/CCTV - Turbo HD Kits/image.png",
    slug: "hikvision-cctv-turbo-hd"
  },
  {
    id: "hikvision-attendance",
    name: "Hikvision DS-K1T341BMWI Face Terminal",
    company: "Hikvision",
    category: "Attendance",
    price: "₹12,500 – ₹25,000",
    description: "MinMoe face recognition terminal with mask detection, temperature screening option, and deep learning algorithm for contactless attendance.",
    specs: [
      "Recognition: Deep learning face algorithm",
      "Face Capacity: 6,000 faces",
      "Speed: < 0.3 second recognition",
      "Mask Detection: Supported",
      "Display: 4.3\" touchscreen",
      "Camera: 2MP wide-angle dual lens",
      "Connectivity: TCP/IP, Wi-Fi, RS-485",
      "Integration: iVMS-4200, Hik-Central"
    ],
    idealFor: "Corporate offices, hospitals, government",
    image: "/assets/Hikvision/Attendance - Ultra Face ID/image.png",
    slug: "hikvision-attendance-face-id"
  },
  {
    id: "hikvision-vdp",
    name: "Hikvision DS-KIS203T Video Intercom",
    company: "Hikvision",
    category: "VDP",
    price: "₹6,000 – ₹12,000",
    description: "7-inch analog video intercom kit with outdoor station, indoor monitor, and 4-wire connection for residential entry control.",
    specs: [
      "Indoor: 7\" color TFT monitor",
      "Outdoor: Aluminum alloy panel",
      "Camera: 1.3MP CMOS",
      "Night Vision: IR illumination",
      "Connection: 4-wire analog",
      "Lock: Electric lock relay output",
      "Intercom: Two-way audio",
      "Tamper: Anti-tamper alarm"
    ],
    idealFor: "Homes, apartments, villas",
    image: "/assets/Hikvision/VDP - Hybrid VDP/image.png",
    slug: "hikvision-vdp-hybrid"
  },
  {
    id: "hikvision-barrier",
    name: "Hikvision DS-TMG4B0 Boom Barrier",
    company: "Hikvision",
    category: "Barriers",
    price: "₹45,000 – ₹1,20,000",
    description: "Automatic boom barrier with 6m straight arm, anti-collision system, and integration with Hikvision ANPR cameras.",
    specs: [
      "Model: DS-TMG4B0-LA",
      "Arm Length: 3m / 4.5m / 6m options",
      "Speed: 1.5 – 6 seconds",
      "Motor: Brushless DC",
      "Anti-Collision: Infrared photocell",
      "Integration: ANPR camera support",
      "Remote: RS-485 + loop detector",
      "IP Rating: IP54 outdoor"
    ],
    idealFor: "Parking lots, toll plazas, gated communities",
    image: "/assets/Hikvision/Barriers - Gate Barriers/image.png",
    slug: "hikvision-barrier-gate"
  },
  {
    id: "essl-attendance",
    name: "eSSL X990 Fingerprint Terminal",
    company: "eSSL",
    category: "Attendance",
    price: "₹9,000 – ₹15,000",
    description: "High-capacity standalone fingerprint terminal with 10,000 users, 500 DPI sensor, access control relay, and eTimeTrackLite software.",
    specs: [
      "Fingerprint Capacity: 10,000 templates",
      "Transaction Logs: 100,000",
      "Sensor: 500 DPI optical",
      "Speed: < 0.5 seconds",
      "Display: 3\" color TFT",
      "Auth: Fingerprint, Password, Card",
      "Access Control: 12V relay output",
      "Software: eTimeTrackLite"
    ],
    idealFor: "Offices, factories, warehouses, government",
    image: "/assets/eSSL/Attendance - X990 Pro/image.png",
    slug: "essl-attendance-x990"
  },
  {
    id: "essl-barrier",
    name: "eSSL BG-100 Grey Boom Barrier",
    company: "eSSL",
    category: "Barriers",
    price: "₹35,000 – ₹55,000",
    description: "Automated parking boom barrier with 4.5m telescopic arm, infrared safety sensor, and integration with eSSL access control systems.",
    specs: [
      "Arm Length: 4.5m (telescopic)",
      "Speed: 3 – 6 seconds",
      "Motor: Heavy-duty AC motor",
      "Safety: Infrared photocell sensor",
      "Color: RAL Grey powder coat",
      "Remote: Manual + auto trigger",
      "Integration: eSSL access control",
      "Duty Cycle: Continuous operation"
    ],
    idealFor: "Parking lots, residential gates, commercial entries",
    image: "/assets/eSSL/Barriers - BG-100 Grey/image.png",
    slug: "essl-barrier-bg100"
  }
];

export const categories = ["All", "CCTV", "EPABX", "Intercom", "VDP", "Attendance", "Barriers"];
export const companies = ["All", "CP Plus", "Crystal", "NEC", "Panasonic", "Hikvision", "eSSL"];
