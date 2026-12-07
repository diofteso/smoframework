const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const directory = __dirname;
const outlines = JSON.parse(fs.readFileSync(path.join(directory, 'outlines.json'), 'utf8').replace(/^\uFEFF/, ''));
function phaseSvg(filename, phase, x, y) {
  return fs.readFileSync(path.join(directory, filename), 'utf8')
    .replace(/<animateTransform\b[^>]*\/>/g, '')
    .replace(/(data-border-motion="[^"]+" transform="rotate\()0 /g, `$1${phase} `)
    .replace('<svg ', `<svg x="${x}" y="${y}" `);
}
async function main() {
  const frames = 60;
  for (let frame = 0; frame < frames; frame++) {
    const phase = frame / frames * 360;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="184" viewBox="0 0 640 184"><rect width="640" height="184" fill="#f6f7fa"/><rect x="12" y="12" width="304" height="160" rx="8" fill="white"/><rect x="324" y="12" width="304" height="160" rx="8" fill="white"/><path d="${outlines.option2.d}" transform="translate(26 30)" fill="#778196"/><path d="${outlines.option3.d}" transform="translate(338 30)" fill="#778196"/>${phaseSvg('diofteso-secured-halo.svg', phase, 24, 78)}${phaseSvg('diofteso-maintained-signature.svg', phase, 336, 64)}</svg>`;
    await sharp(Buffer.from(svg), { density: 144 }).png().toFile(path.join(directory, `motion-frame-${String(frame).padStart(2, '0')}.png`));
  }
  process.stdout.write('Rendered 60 border phases for motion preview.\n');
}
main().catch((error) => { process.stderr.write(String(error)); process.exitCode = 1; });
