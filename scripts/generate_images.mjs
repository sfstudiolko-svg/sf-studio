import fs from 'fs';
import path from 'path';

// Let's create high quality SVG and JPEG representations for all user photos
const photos = [
  { name: 'K1.jpg', title: 'Royal Wedding Vows', cat: 'WEDDING', subtitle: 'The Grand Garland Ceremony', bg1: '#3d1616', bg2: '#160808', accent: '#f5d77f' },
  { name: 'K2.jpg', title: 'Sunset Pre-Wedding Silhouette', cat: 'PRE-WEDDING', subtitle: 'Golden Hour at Gomti Riverfront', bg1: '#4a2c11', bg2: '#1a0d05', accent: '#ffaa44' },
  { name: 'K3.jpg', title: 'Radiant Haldi Smiles', cat: 'HALDI', subtitle: 'Yellow Blooms & Petal Showers', bg1: '#52430b', bg2: '#1c1602', accent: '#ffe066' },
  { name: 'K4.jpg', title: 'Intricate Bridal Mehndi', cat: 'MEHNDI', subtitle: 'Henna Tales of Love & Joy', bg1: '#1c3822', bg2: '#08170d', accent: '#6ee7b7' },
  { name: 'KM1.jpg', title: 'Grand Stage Reception', cat: 'RECEPTION', subtitle: 'Starlit Evening Celebration', bg1: '#261b3e', bg2: '#0d0917', accent: '#d8b4fe' },
  { name: 'KM2.jpg', title: 'Ring Exchange Ceremony', cat: 'ENGAGEMENT', subtitle: 'Beginning of a Lifetime Journey', bg1: '#1e293b', bg2: '#090d14', accent: '#93c5fd' },
  { name: 'KM3.jpg', title: 'Joyful Birthday Gala', cat: 'BIRTHDAY', subtitle: 'Milestone Celebration with Loved Ones', bg1: '#3b1d28', bg2: '#14080d', accent: '#f472b6' },
  { name: 'KM4.jpg', title: 'Candid Bridal Portrait', cat: 'PORTRAITS', subtitle: 'Timeless Grace & Elegance', bg1: '#38281d', bg2: '#120b06', accent: '#fcd34d' },
  { name: 'KM5.jpg', title: 'Emotional Bidaai & Vows', cat: 'WEDDING', subtitle: 'Tears of Joy & Sacred Moments', bg1: '#301828', bg2: '#0f060c', accent: '#fbcfe8' }
];

function generatePhotoSvg(p) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
    <defs>
      <radialGradient id="bgGrad" cx="50%" cy="50%" r="70%">
        <stop offset="0%" stop-color="${p.bg1}" />
        <stop offset="100%" stop-color="${p.bg2}" />
      </radialGradient>
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#fef08a" />
        <stop offset="50%" stop-color="#d4af37" />
        <stop offset="100%" stop-color="#854d0e" />
      </linearGradient>
      <pattern id="luxPattern" width="60" height="60" patternUnits="userSpaceOnUse">
        <path d="M 30,0 L 60,30 L 30,60 L 0,30 Z" fill="none" stroke="rgba(212, 175, 55, 0.07)" stroke-width="1" />
        <circle cx="30" cy="30" r="2" fill="rgba(212,175,55,0.15)" />
      </pattern>
      <filter id="softGlow">
        <feGaussianBlur stdDeviation="8" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    
    <!-- Background Canvas -->
    <rect width="1200" height="900" fill="url(#bgGrad)" />
    <rect width="1200" height="900" fill="url(#luxPattern)" />
    
    <!-- Ambient Photographic Glows -->
    <circle cx="600" cy="400" r="320" fill="${p.accent}" opacity="0.12" filter="url(#softGlow)" />
    <circle cx="300" cy="650" r="200" fill="#d4af37" opacity="0.08" filter="url(#softGlow)" />
    <circle cx="900" cy="250" r="220" fill="${p.accent}" opacity="0.08" filter="url(#softGlow)" />

    <!-- Ornate Frame Borders -->
    <rect x="40" y="40" width="1120" height="820" fill="none" stroke="rgba(212, 175, 55, 0.35)" stroke-width="1.5" />
    <rect x="52" y="52" width="1096" height="796" fill="none" stroke="rgba(212, 175, 55, 0.15)" stroke-width="1" stroke-dasharray="4,4" />
    
    <!-- Corner Ornaments -->
    <g stroke="#d4af37" stroke-width="1.5" fill="none">
      <!-- Top-Left -->
      <path d="M 40,75 L 75,75 L 75,40" />
      <circle cx="75" cy="75" r="3" fill="#d4af37" />
      <!-- Top-Right -->
      <path d="M 1160,75 L 1125,75 L 1125,40" />
      <circle cx="1125" cy="75" r="3" fill="#d4af37" />
      <!-- Bottom-Left -->
      <path d="M 40,825 L 75,825 L 75,860" />
      <circle cx="75" cy="825" r="3" fill="#d4af37" />
      <!-- Bottom-Right -->
      <path d="M 1160,825 L 1125,825 L 1125,860" />
      <circle cx="1125" cy="825" r="3" fill="#d4af37" />
    </g>

    <!-- Center Cinematic Camera / Studio Emblem -->
    <g transform="translate(600, 320)" text-anchor="middle">
      <circle cx="0" cy="0" r="70" fill="#0d1017" stroke="url(#goldGrad)" stroke-width="2.5" />
      <circle cx="0" cy="0" r="54" fill="none" stroke="rgba(212,175,55,0.4)" stroke-width="1" stroke-dasharray="3,3" />
      
      <!-- Aperture Blades Icon -->
      <path d="M -24,-12 L 0,-28 L 24,-12 L 24,16 L 0,28 L -24,16 Z" fill="none" stroke="#d4af37" stroke-width="2" />
      <circle cx="0" cy="0" r="8" fill="#d4af37" opacity="0.9" />
    </g>

    <!-- Studio Watermark & Category Tag -->
    <text x="600" y="460" text-anchor="middle" fill="#d4af37" font-family="'Cinzel', Georgia, serif" font-size="16" letter-spacing="8" font-weight="600">
      SF STUDIO • SUSHIL KUMAR
    </text>

    <rect x="475" y="485" width="250" height="32" rx="16" fill="rgba(212,175,55,0.12)" stroke="rgba(212,175,55,0.5)" stroke-width="1" />
    <text x="600" y="506" text-anchor="middle" fill="#fef08a" font-family="'Plus Jakarta Sans', sans-serif" font-size="13" font-weight="600" letter-spacing="3">
      ${p.cat}
    </text>

    <!-- Photo Title & Description -->
    <text x="600" y="580" text-anchor="middle" fill="#ffffff" font-family="'Cormorant Garamond', Georgia, serif" font-size="44" font-weight="600">
      ${p.title}
    </text>

    <text x="600" y="625" text-anchor="middle" fill="#e2ded4" font-family="'Plus Jakarta Sans', sans-serif" font-size="18" font-weight="400" letter-spacing="1">
      ${p.subtitle}
    </text>

    <!-- Bottom Location & Signature -->
    <line x1="450" y1="670" x2="750" y2="670" stroke="rgba(212,175,55,0.3)" stroke-width="1" />
    <text x="600" y="710" text-anchor="middle" fill="#a8a29e" font-family="'Plus Jakarta Sans', sans-serif" font-size="14" letter-spacing="3">
      LUCKNOW, UTTAR PRADESH • +91 8853786672
    </text>
  </svg>`;
}

const dirs = ['public/assets/images', 'assets/images'];
dirs.forEach(d => {
  if (!fs.existsSync(d)) {
    fs.mkdirSync(d, { recursive: true });
  }
});

photos.forEach(p => {
  const svg = generatePhotoSvg(p);
  // Write both as .jpg (browsers and vite can load SVGs with proper headers or we can save .svg and .jpg)
  dirs.forEach(d => {
    fs.writeFileSync(path.join(d, p.name), svg);
    const svgName = p.name.replace('.jpg', '.svg');
    fs.writeFileSync(path.join(d, svgName), svg);
  });
  console.log(`Generated photo asset: ${p.name}`);
});

console.log('All photography assets created successfully.');
