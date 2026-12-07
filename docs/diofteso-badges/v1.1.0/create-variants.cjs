const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const folder = __dirname;
const design = path.resolve(folder, '../design');
const json = filename => JSON.parse(fs.readFileSync(filename, 'utf8').replace(/^\uFEFF/, ''));
const original = json(path.join(design, 'chrome-outlines.json'));
const labels = json(path.join(folder, 'labels.json'));
const approved = fs.readFileSync(path.resolve(folder, '../v1.0.0/diofteso-protected.svg'), 'utf8');
const variants = [
  { key: 'protected', title: 'Protected by' },
  { key: 'verified', title: 'Verified by' },
  { key: 'collab', title: 'Collab with' },
];
function makeVariant({ key, title }) {
  if (key === 'protected') return approved;
  const oldPath = `d="${original.label.d}"`;
  if (!approved.includes(oldPath)) throw new Error('Approved label path not found');
  const start = approved.indexOf(`<path ${oldPath}`);
  const end = approved.indexOf('/>', start) + 2;
  const originalTag = approved.slice(start, end);
  const scale = original.label.height / labels[key].height;
  const labelTag = originalTag.replace(oldPath, `d="${labels[key].d}"`)
    .replace(/transform="([^"]+)"/, (_, transform) => `transform="${transform} scale(${scale})"`);
  return approved.replace(originalTag, labelTag)
    .replace('Protected by DiOfTeSo', `${title} DiOfTeSo`)
    .replaceAll('chrome-', `${key}-`);
}
function freeze(svg) {
  return svg.replace(/<animateTransform\b[^>]*\/>/g, '')
    .replace(/(class="[\w-]+-moving" transform=")rotate\([^"]+\)/, '$1rotate(240 140 36)')
    .replace(/(class="[\w-]+-shine" transform=")translate\([^"]+\)/, '$1translate(45.714 0)');
}
function embed(svg, x, y, width = 280) {
  return svg.replace(/<svg\b[^>]*>/, `<svg x="${x}" y="${y}" width="${width}" height="${width * 72 / 280}" viewBox="0 0 280 72">`);
}
async function main() {
  let artwork = '';
  for (const [index, variant] of variants.entries()) {
    const svg = makeVariant(variant);
    const name = `diofteso-${variant.key}`;
    fs.writeFileSync(path.join(folder, `${name}.svg`), svg);
    await sharp(Buffer.from(freeze(svg)), { density: 216 }).png().toFile(path.join(folder, `${name}@3x.png`));
    const x = 30 + index * 320;
    artwork += `<text x="${x}" y="42" font-size="15" fill="#64748b">${variant.title}</text>${embed(freeze(svg), x, 70)}<rect x="${x - 10}" y="178" width="300" height="90" rx="6" fill="#020617"/>${embed(freeze(svg), x + 52.5, 200, 175)}`;
  }
  const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="980" height="290" viewBox="0 0 980 290"><rect width="980" height="290" fill="#f8fafc"/>${artwork}</svg>`;
  await sharp(Buffer.from(sheet), { density: 144 }).png().toFile(path.join(folder, 'comparison.png'));
  fs.writeFileSync(path.join(folder, 'comparison.svg'), sheet);
  const cards = variants.map(({ key, title }) => `<section><h2>${title}</h2><img src="diofteso-${key}.svg" width="280" height="72" alt="${title} DiOfTeSo"><div class="small"><img src="diofteso-${key}.svg" width="175" height="45" alt="${title} DiOfTeSo"></div><nav><a href="diofteso-${key}.svg" download>SVG</a><a href="diofteso-${key}@3x.png" download>PNG</a></nav></section>`).join('');
  fs.writeFileSync(path.join(folder, 'preview.html'), `<!doctype html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DiOfTeSo · Badge collection</title><style>*{box-sizing:border-box}body{margin:0;padding:40px 20px;background:#f1f5f9;color:#334155;font:14px/1.6 system-ui,sans-serif}main{max-width:1100px;margin:auto}h1{font-size:24px;margin:0}p{color:#64748b}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px}section{padding:20px;background:white;border:1px solid #e2e8f0;border-radius:8px}h2{font-size:15px;margin:0 0 24px}img{display:block;max-width:100%;height:auto}.small{display:flex;justify-content:center;padding:24px 12px;background:#020617;margin-top:28px;border-radius:4px}.small img{width:175px}nav{display:flex;gap:16px;margin-top:16px}a{color:#475569}@media(max-width:940px){.grid{grid-template-columns:1fr;max-width:420px}}</style></head><body><main><h1>DiOfTeSo</h1><p>Ba mẫu · SVG động · Kích thước footer 175 × 45 px</p><div class="grid">${cards}</div></main></body></html>`);
  console.log('Created Protected, Verified and Collab SVG/PNG variants.');
}
main().catch(error => { console.error(error); process.exitCode = 1; });
