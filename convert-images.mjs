import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const srcDir = '..';
const outDir = 'public/images';
mkdirSync(outDir, { recursive: true });

// sprechende Namen für die 10 Ausgangsbilder
const map = [
  ['ChatGPT Image 21. Juli 2026, 21_51_41 (1).png',  'wartung-patientenzimmer.webp',   1400],
  ['ChatGPT Image 21. Juli 2026, 21_51_41 (2).png',  'patientenhand-ruftaste.webp',    1400],
  ['ChatGPT Image 21. Juli 2026, 21_51_41 (3).png',  'pruefung-rufzentrale.webp',      1400],
  ['ChatGPT Image 21. Juli 2026, 21_51_42 (4).png',  'inbetriebnahme-zimmerterminal.webp', 1400],
  ['ChatGPT Image 21. Juli 2026, 21_51_42 (5).png',  'flur-signalleuchte.webp',        1400],
  ['ChatGPT Image 21. Juli 2026, 21_51_42 (6).png',  'hero-service-einsatz.webp',      2000],
  ['ChatGPT Image 21. Juli 2026, 21_51_43 (7).png',  'ruftaste-detail.webp',           2000],
  ['ChatGPT Image 21. Juli 2026, 21_51_43 (8).png',  'stoerungsdienst-verteiler.webp', 2000],
  ['ChatGPT Image 21. Juli 2026, 21_51_43 (9).png',  'klinikflur-station.webp',        2000],
  ['ChatGPT Image 21. Juli 2026, 21_51_44 (10).png', 'pflegestation-empfang.webp',     2000],
];

for (const [src, out, width] of map) {
  const img = sharp(path.join(srcDir, src));
  const meta = await img.metadata();
  await img
    .resize({ width: Math.min(width, meta.width), withoutEnlargement: true })
    .webp({ quality: 82 })
    .toFile(path.join(outDir, out));
  console.log(out, 'OK');
}
