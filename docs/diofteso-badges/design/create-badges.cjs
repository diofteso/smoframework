const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const directory = __dirname;
const outlines = JSON.parse(fs.readFileSync(path.join(directory, 'outlines.json'), 'utf8').replace(/^\uFEFF/, ''));
const source = fs.readFileSync(path.join(directory, 'original-logo.svg'), 'utf8');
const palette = ['#fb9cb7', '#ffc997', '#eedb8b', '#a3dfb5', '#8edce8', '#b0b3ed', '#d4a6e6', '#f6a6bf'];
const BADGE_WIDTH = 280;

function text(key, x, y, fill = '#192234') {
  const value = outlines[key];
  return `<path d="${value.d}" transform="translate(${x} ${y})" fill="${fill}" fill-rule="evenodd"/>`;
}
function logo(id, x, y, width) {
  return source.replace(/<svg\b[^>]*>/, `<svg x="${x}" y="${y}" width="${width}" height="${width * 108 / 232}" viewBox="18 12 232 108" fill="none">`)
    .replaceAll('nodeAnchorGrad', `${id}-logo-gradient`);
}
function centeredBody(logoX, logoWidth, brandX, brandKey, content) {
  // Center the painted content, excluding the source logo's transparent viewBox padding.
  const left = logoX + (27.5 - 18) / 232 * logoWidth;
  const right = Math.max(logoX + (240.5 - 18) / 232 * logoWidth, brandX + outlines[brandKey].width);
  const offset = ((BADGE_WIDTH - left - right) / 2).toFixed(3);
  return `<g transform="translate(${offset} 0)">${content}</g>`;
}
function rainbow(id, opacity = 1) {
  return `<linearGradient id="${id}-rainbow" x1="0" y1="0" x2="1" y2="0.85">${palette.map((color, index) => `<stop offset="${index / (palette.length - 1)}" stop-color="${color}" stop-opacity="${opacity}"/>`).join('')}</linearGradient>`;
}
function rainbowBackgroundDefinitions(id, width, height) {
  return `<clipPath id="${id}-background-clip"><rect x="2" y="2" width="${width - 4}" height="${height - 4}"/></clipPath><filter id="${id}-background-blur" filterUnits="userSpaceOnUse" x="-80" y="-80" width="${width + 160}" height="${height + 160}" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="16"/></filter>`;
}
function rainbowBackground(id, width, height) {
  return `<g clip-path="url(#${id}-background-clip)"><g filter="url(#${id}-background-blur)" opacity=".12">
    <ellipse cx="${width * .26}" cy="-27" rx="90" ry="25" fill="#b3acf8"/>
    <ellipse cx="${width - 8}" cy="${height + 28}" rx="86" ry="26" fill="#8cdde9"/>
  </g></g>`;
}
function borderFlowDefinitions(id, width, height) {
  const cx = width / 2, cy = height / 2, radius = Math.max(width, height) * 2;
  const segments = 72;
  const paths = [];
  const point = (angle) => `${(cx + radius * Math.cos(angle)).toFixed(3)} ${(cy + radius * Math.sin(angle)).toFixed(3)}`;
  for (let i = 0; i < segments; i++) {
    const position = i / segments * palette.length;
    const from = palette[Math.floor(position) % palette.length];
    const to = palette[(Math.floor(position) + 1) % palette.length];
    const ratio = position - Math.floor(position);
    const rgb = (color) => [1, 3, 5].map((offset) => parseInt(color.slice(offset, offset + 2), 16));
    const a = rgb(from), b = rgb(to);
    const color = `rgb(${a.map((channel, index) => Math.round(channel + (b[index] - channel) * ratio)).join(',')})`;
    const start = i / segments * Math.PI * 2 - Math.PI / 2;
    const end = (i + 1.4) / segments * Math.PI * 2 - Math.PI / 2;
    paths.push(`<path d="M${cx} ${cy}L${point(start)}L${point(end)}Z" fill="${color}"/>`);
  }
  return `<g id="${id}-color-wheel">${paths.join('')}</g><clipPath id="${id}-rim-clip"><rect width="${width}" height="${height}" rx="2"/></clipPath><style>.${id}-static-rim{display:none}@media(prefers-reduced-motion:reduce){.${id}-moving-rim{display:none}.${id}-static-rim{display:inline}}</style>`;
}
function movingBorder(id, width, height, phase = 0) {
  const cx = width / 2, cy = height / 2;
  return `<g clip-path="url(#${id}-rim-clip)" opacity=".95"><g class="${id}-moving-rim" data-border-motion="${id}" transform="rotate(${phase} ${cx} ${cy})"><use href="#${id}-color-wheel"/><animateTransform attributeName="transform" type="rotate" from="${phase} ${cx} ${cy}" to="${phase + 360} ${cx} ${cy}" dur="10s" repeatCount="indefinite"/></g><use class="${id}-static-rim" href="#${id}-color-wheel"/></g><rect x="2" y="2" width="${width - 4}" height="${height - 4}" fill="#fff"/>`;
}
function svg(id, width, height, content, defs = '') {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-labelledby="${id}-title ${id}-description"><title id="${id}-title">${id === 'prism' ? 'Protected by' : id === 'halo' ? 'Secured by' : 'Maintained by'} DiOfTeSo</title><desc id="${id}-description">DiOfTeSo original anchor and D.O.T logo on a white badge with softly blurred rainbow light beneath sharp lettering.</desc><defs>${rainbow(id)}${rainbowBackgroundDefinitions(id, width, height)}${defs}</defs>${content}</svg>`;
}

const prism = svg('prism', BADGE_WIDTH, 72, `
  <rect x=".75" y=".75" width="278.5" height="70.5" rx="2" fill="#fff" stroke="url(#prism-rainbow)" stroke-width="1.5"/>
  <rect x="3" y="3" width="274" height="66" rx="1" fill="url(#prism-pearl)"/>
  ${rainbowBackground('prism', BADGE_WIDTH, 72)}
  ${centeredBody(16, 78, 127, 'brand', `
  ${logo('prism', 16, 18, 78)}
  <path d="M110 20v32" stroke="#e7e9ef"/>
  ${text('protected', 128, 18, '#768097')}
  ${text('brand', 127, 34)}
  `)}
`, '<linearGradient id="prism-pearl" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset=".55" stop-color="#fff"/><stop offset="1" stop-color="#fafaff"/></linearGradient>');

const halo = svg('halo', BADGE_WIDTH, 52, `
  <rect width="${BADGE_WIDTH}" height="52" rx="2" fill="#fff"/>
  ${movingBorder('halo', BADGE_WIDTH, 52)}
  ${rainbowBackground('halo', BADGE_WIDTH, 52)}
  ${centeredBody(16, 66, 181, 'brandSmall', `
  ${logo('halo', 16, 11.2, 66)}
  <path d="M95 16v20" stroke="#e7e9ef"/>
  ${text('secured', 110, 26 - outlines.secured.capCenter, '#748096')}
  ${text('brandSmall', 181, 26 - outlines.brandSmall.capCenter)}
  `)}
`, borderFlowDefinitions('halo', BADGE_WIDTH, 52));

const signature = svg('signature', BADGE_WIDTH, 80, `
  <rect width="${BADGE_WIDTH}" height="80" rx="2" fill="#fff"/>
  ${movingBorder('signature', BADGE_WIDTH, 80)}
  ${rainbowBackground('signature', BADGE_WIDTH, 80)}
  ${centeredBody(17, 82, 121, 'brandSignature', `
  ${logo('signature', 17, 40 - 52 * 82 / 232, 82)}
  <path d="M110 22v36" stroke="#e7e9ef"/>
  ${text('maintained', 122, 21.5, '#7c8597')}
  ${text('brandSignature', 121, 38.5)}
  `)}
`, borderFlowDefinitions('signature', BADGE_WIDTH, 80));

const variants = [
  { id: 'prism', file: 'diofteso-protected-prism', width: BADGE_WIDTH, height: 72, svg: prism },
  { id: 'halo', file: 'diofteso-secured-halo', width: BADGE_WIDTH, height: 52, svg: halo },
  { id: 'signature', file: 'diofteso-maintained-signature', width: BADGE_WIDTH, height: 80, svg: signature },
];
function embedded(source, x, y) { return source.replace('<svg ', `<svg x="${x}" y="${y}" `); }

async function main() {
  for (const item of variants) {
    fs.writeFileSync(path.join(directory, `${item.file}.svg`), item.svg);
    await sharp(Buffer.from(item.svg), { density: 216 }).png().toFile(path.join(directory, `${item.file}@3x.png`));
  }
  const cards = variants.map((variant, index) => {
    const x = 40 + 340 * index;
    return `<g><rect x="${x}" y="170" width="320" height="274" rx="22" fill="#fff" stroke="#e8eaf0"/>
      ${text(`option${index + 1}`, x + 24, 196, '#737c91')}
      ${embedded(variant.svg, x + (320 - variant.width) / 2, 256 + (80 - variant.height) / 2)}
      ${text(`caption${index + 1}`, x + 24, 378, '#394459')}
      ${text(`dimensions${index + 1}`, x + 24, 405, '#949bab')}
    </g>`;
  }).join('');
  const sheet = `<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="530" viewBox="0 0 1080 530">
    <rect width="1080" height="530" fill="#f6f7fa"/>
    ${text('heading', 54, 48)}
    ${text('subtitle', 56, 113, '#81899b')}
    ${cards}
    ${text('footer', 55, 484, '#8d95a5')}
  </svg>`;
  fs.writeFileSync(path.join(directory, 'preview.svg'), sheet);
  await sharp(Buffer.from(sheet), { density: 144 }).png().toFile(path.join(directory, 'preview.png'));

  const gallery = `<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>DiOfTeSo · Badge studies</title><style>
    *{box-sizing:border-box}body{margin:0;background:#f6f7fa;color:#192234;font-family:Segoe UI,Arial,sans-serif}main{max-width:1120px;margin:72px auto;padding:0 28px}h1{font-size:42px;letter-spacing:-1.5px;margin:0 0 12px}p{color:#81899b}.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;margin:40px 0}.card{background:white;border:1px solid #e6e9ef;border-radius:22px;padding:24px 16px;min-height:246px}h2{font-size:11px;letter-spacing:1.4px;color:#788196;margin:0 8px}.badge{height:130px;display:flex;align-items:center;justify-content:center}.badge a{display:block;max-width:100%;transition:filter .3s,transform .3s}.badge a:hover{filter:drop-shadow(0 5px 12px #8788d52b);transform:translateY(-2px)}img{display:block;max-width:100%;height:auto}.links{display:flex;gap:16px;padding:0 8px;font-size:12px}.links a{color:#68728a;text-decoration:none}.links a:hover{color:#4f46e5}footer{font-size:13px;color:#929aab}@media(max-width:930px){.grid{grid-template-columns:1fr;max-width:500px}.card{min-height:224px}main{margin:44px auto}h1{font-size:34px}}@media(prefers-reduced-motion:reduce){.badge a{transition:none}.badge a:hover{transform:none}}
    </style><main><h1>DiOfTeSo</h1><p>Trắng tinh tế. Rainbow vừa đủ.</p><div class="grid">${variants.map((item, index) => `<section class="card"><h2>0${index + 1} · ${item.id.toUpperCase()}</h2><div class="badge"><a href="https://github.com/diofteso" target="_blank" rel="noopener noreferrer"><img src="${item.file}.svg" width="${item.width}" height="${item.height}" alt="${item.id === 'prism' ? 'Protected by' : item.id === 'halo' ? 'Secured by' : 'Maintained by'} DiOfTeSo"></a></div><div class="links"><a href="${item.file}.svg" download>SVG</a><a href="${item.file}@3x.png" download>PNG 3×</a></div></section>`).join('')}</div><footer>Logo gốc · Các file nằm riêng ngoài repository.</footer></main></html>`;
  fs.writeFileSync(path.join(directory, 'preview.html'), gallery);
  fs.writeFileSync(path.join(directory, 'embed.html'), `<a href="https://github.com/diofteso" target="_blank" rel="noopener noreferrer" aria-label="Protected by DiOfTeSo">\n  <img src="diofteso-protected-prism.svg" width="280" height="72" alt="Protected by DiOfTeSo" loading="lazy" />\n</a>\n`);
  fs.writeFileSync(path.join(directory, 'README.txt'), 'DiOfTeSo badge studies\n\n01 Prism: Protected by DiOfTeSo — 280 × 72\n02 Halo: Secured by DiOfTeSo — 280 × 52\n03 Signature: Maintained by DiOfTeSo — 280 × 80\n\nAll badges share a 280px width. Logo and lettering are centered as a group using visible artwork bounds for balanced left/right spacing.\n\nOpen preview.html to compare. PNG files are exported at 3x resolution with a transparent exterior. SVG lettering is converted to vector paths, so no external fonts are required. The original logo geometry and indigo/cyan gradient are preserved.\n\nCopy the chosen SVG into your own assets and adjust the image src in embed.html. The link points to https://github.com/diofteso. No external scripts or tracking are included.\n');
  fs.appendFileSync(path.join(directory, 'README.txt'), '\nUpdated: all badge corners are 2px. Halo and Signature use a single 2px vector rainbow rim rotating over 10 seconds, with a static rim when reduced motion is enabled. Logo and lettering stay still. Signature includes a vertical divider. The PNG exports are static.\n');
  fs.appendFileSync(path.join(directory, 'README.txt'), '\nAll three badge surfaces include a subtle blurred rainbow background, clipped inside the border. Only the color layer is blurred; logo, divider and lettering remain sharp.\n');
  for (const item of variants.slice(1)) {
    fs.writeFileSync(path.join(directory, `embed-${item.id}.html`), `<a href="https://github.com/diofteso" target="_blank" rel="noopener noreferrer">\n  <img src="${item.file}.svg" width="${item.width}" height="${item.height}" alt="${item.id === 'halo' ? 'Secured by' : 'Maintained by'} DiOfTeSo" />\n</a>\n`);
  }
  process.stdout.write('Created three SVG/PNG badges, comparison preview and HTML embed.\n');
}
main().catch((error) => { process.stderr.write(String(error)); process.exitCode = 1; });
