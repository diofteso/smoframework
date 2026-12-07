const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const directory = __dirname;
const outlines = JSON.parse(fs.readFileSync(path.join(directory, 'chrome-outlines.json'), 'utf8').replace(/^\uFEFF/, ''));
const source = fs.readFileSync(path.join(directory, 'original-logo.svg'), 'utf8');
const width = 280, height = 72, cx = 140, cy = 36;
// Two identical highlight lobes, spaced half a turn apart.
const palette = ['#64758d', '#aebdce', '#ffffff', '#aebdce', '#64758d', '#aebdce', '#ffffff', '#aebdce'];
function text(key, x, y, fill) { return `<path d="${outlines[key].d}" transform="translate(${x} ${y})" fill="${fill}" fill-rule="evenodd"/>`; }
function wheel() {
  const rgb = color => [1, 3, 5].map(offset => parseInt(color.slice(offset, offset + 2), 16));
  const point = angle => `${(cx + 600 * Math.cos(angle)).toFixed(3)} ${(cy + 600 * Math.sin(angle)).toFixed(3)}`;
  return Array.from({ length: 360 }, (_, index) => {
    const p = index / 360 * palette.length, a = rgb(palette[Math.floor(p) % palette.length]), b = rgb(palette[(Math.floor(p) + 1) % palette.length]);
    const color = `rgb(${a.map((value, channel) => Math.round(value + (b[channel] - value) * (p % 1))).join(',')})`;
    return `<path d="M140 36L${point(index / 360 * Math.PI * 2)}L${point((index + 1.4) / 360 * Math.PI * 2)}Z" fill="${color}"/>`;
  }).join('');
}
function makeBadge(phase = 0, animated = true) {
  const t = phase / 360;
  const shine = t < .2 ? -160 : t > .55 ? 380 : -160 + (t - .2) / .35 * 540;
  const borderPhase = phase * 2;
  const borderAnimation = animated ? '<animateTransform attributeName="transform" type="rotate" from="0 140 36" to="360 140 36" dur="6s" repeatCount="indefinite"/>' : '';
  const shineAnimation = animated ? '<animateTransform attributeName="transform" type="translate" values="-160 0;-160 0;380 0;380 0" keyTimes="0;.2;.55;1" dur="12s" repeatCount="indefinite"/>' : '';
  const separatorWidth = .8, gap = 18, lineGap = 8;
  const textHeight = outlines.label.height + lineGap + outlines.brand.height;
  const logoScale = textHeight / (110.5 - 17.5);
  const logoWidth = 232 * logoScale, logoHeight = 108 * logoScale;
  const logoPaintWidth = (240.5 - 27.5) * logoScale;
  const textWidth = Math.max(outlines.label.width, outlines.brand.width);
  const contentWidth = logoPaintWidth + 2 * gap + separatorWidth + textWidth;
  const padding = (width - contentWidth) / 2;
  const logoX = padding - (27.5 - 18) * logoScale;
  const logoY = cy - (64 - 12) * logoScale;
  const separatorX = padding + logoPaintWidth + gap + separatorWidth / 2;
  const textX = separatorX + separatorWidth / 2 + gap;
  const labelY = (height - textHeight) / 2;
  const brandY = labelY + outlines.label.height + lineGap;
  const separatorY = brandY + outlines.brand.height - 4;
  const logoArtwork = source.slice(source.indexOf('<g stroke='), source.lastIndexOf('</svg>'))
    .replaceAll('url(#nodeAnchorGrad)', '#ffffff').replace(/\s+id="[^"]*"/g, '');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="72" viewBox="0 0 280 72" role="img" aria-labelledby="chrome-title"><title id="chrome-title">Protected by DiOfTeSo — Chrome</title><defs>
    <linearGradient id="chrome-metal-edge" x1="0" y1="0" x2=".7" y2="1"><stop stop-color="#f2f4f7"/><stop offset=".22" stop-color="#b8c1ce"/><stop offset=".49" stop-color="#fdfefe"/><stop offset=".7" stop-color="#c0c7d3"/><stop offset="1" stop-color="#e6ebf0"/></linearGradient>
    <radialGradient id="chrome-face-violet" cx=".12" cy=".05" r=".85"><stop stop-color="#bda8ec" stop-opacity=".32"/><stop offset=".52" stop-color="#d5c8f5" stop-opacity=".10"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="chrome-face-blue" cx=".51" cy="1.1" r=".85"><stop stop-color="#9fd9e8" stop-opacity=".30"/><stop offset=".58" stop-color="#c7eaf1" stop-opacity=".09"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <radialGradient id="chrome-face-peach" cx="1.05" cy=".18" r=".75"><stop stop-color="#f2baa8" stop-opacity=".28"/><stop offset=".58" stop-color="#f9dbcc" stop-opacity=".075"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
    <linearGradient id="chrome-logo-metal" x1="0" y1="0" x2=".3" y2="1"><stop stop-color="#34465f"/><stop offset=".25" stop-color="#71839a"/><stop offset=".44" stop-color="#d3dce5"/><stop offset=".51" stop-color="#97a7bb"/><stop offset=".7" stop-color="#3c4c64"/><stop offset="1" stop-color="#71869d"/></linearGradient>
    <linearGradient id="chrome-shine"><stop stop-color="#fff" stop-opacity="0"/><stop offset=".4" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".9"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
    <pattern id="chrome-brushing" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><path d="M0 0V3" stroke="#8291a7" stroke-opacity=".10" stroke-width=".4"/></pattern>
    <clipPath id="chrome-outline"><rect width="280" height="72" rx="2"/></clipPath><clipPath id="chrome-inside"><rect x="2" y="2" width="276" height="68"/></clipPath>
    <mask id="chrome-logo-mask" maskUnits="userSpaceOnUse" x="${logoX - 1}" y="${logoY - 1}" width="${logoWidth + 2}" height="${logoHeight + 2}"><g transform="translate(${logoX} ${logoY}) scale(${logoScale}) translate(-18 -12)">${logoArtwork}</g></mask>
    <g id="chrome-silver">${wheel()}</g>
    <style>.chrome-static{display:none}@media(prefers-reduced-motion:reduce){.chrome-moving,.chrome-shine{display:none}.chrome-static{display:inline}}</style>
  </defs>
  <g clip-path="url(#chrome-outline)"><rect width="280" height="72" fill="url(#chrome-metal-edge)"/><g opacity=".9"><g class="chrome-moving" transform="rotate(${borderPhase} 140 36)"><use href="#chrome-silver"/>${borderAnimation}</g><use class="chrome-static" href="#chrome-silver"/></g><rect x="2" y="2" width="276" height="68" fill="#fff"/>
    <g clip-path="url(#chrome-inside)">
      <rect x="2" y="2" width="276" height="68" fill="url(#chrome-face-violet)"/>
      <rect x="2" y="2" width="276" height="68" fill="url(#chrome-face-blue)"/>
      <rect x="2" y="2" width="276" height="68" fill="url(#chrome-face-peach)"/>
      <g id="chrome-circuits" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width=".5">
        <g stroke="#8d81b3" opacity=".30">
          <path d="M2 12H25L30 7H57M42 2V5L49 12H83M94 2V7H117L123 13H143M158 2V7H181L187 13H213M238 2V6L231 13H222M278 10H259L255 14H246"/>
          <g fill="#f6f1ff"><circle cx="57" cy="7" r="1"/><circle cx="83" cy="12" r="1"/><circle cx="143" cy="13" r="1"/><circle cx="213" cy="13" r="1"/><circle cx="222" cy="13" r="1"/><circle cx="246" cy="14" r="1"/></g>
        </g>
        <g id="chrome-circuits-bottom" transform="translate(280 0) scale(-1 1)" stroke="#5e9eae" opacity=".30">
          <path d="M2 60H28L34 65H57M47 70V66L53 60H79M93 70V65H112L118 59H143M163 70V65H187L193 59H219M232 70V64L238 58H258L264 64H278"/>
          <g fill="#effbff"><circle cx="57" cy="65" r="1"/><circle cx="79" cy="60" r="1"/><circle cx="143" cy="59" r="1"/><circle cx="219" cy="59" r="1"/></g>
        </g>
        <g stroke="#8d99b2" opacity=".24">
          <path d="M2 23H8L13 28V44L8 49H2M278 23H271L267 27V44L272 49H278"/>
          <g fill="#fff"><circle cx="13" cy="35" r="1.1"/><circle cx="267" cy="36" r="1.1"/></g>
        </g>
      </g>
      <g mask="url(#chrome-logo-mask)">
        <rect x="${logoX}" y="${logoY}" width="${logoWidth}" height="${logoHeight}" fill="url(#chrome-logo-metal)"/>
        <rect x="${logoX}" y="${logoY}" width="${logoWidth}" height="${logoHeight}" fill="url(#chrome-brushing)"/>
        <g class="chrome-shine" transform="translate(${shine} 0)"><path d="M0 -20H66L20 100H-46Z" fill="url(#chrome-shine)"/>${shineAnimation}</g>
      </g>
      <path id="chrome-separator" d="M${separatorX - 3.5} ${separatorY - 3.5}L${separatorX + 3.5} ${separatorY + 3.5}M${separatorX + 3.5} ${separatorY - 3.5}L${separatorX - 3.5} ${separatorY + 3.5}" fill="none" stroke="#a7b1c2" stroke-width="1" stroke-linecap="round"/>${text('label', textX, labelY, '#7b8798')}${text('brand', textX, brandY, '#222b3c')}
    </g>
  </g></svg>`;
}
function embed(source, x, y, scale = 1) {
  return source.replace(/<svg\b[^>]*>/, `<svg xmlns="http://www.w3.org/2000/svg" x="${x}" y="${y}" width="${width * scale}" height="${height * scale}" viewBox="0 0 280 72">`);
}
async function main() {
  const badge = makeBadge();
  fs.writeFileSync(path.join(directory, 'diofteso-chrome.svg'), badge);
  await sharp(Buffer.from(makeBadge(120, false)), { density: 216 }).png().toFile(path.join(directory, 'diofteso-chrome@3x.png'));
  const scene = phase => `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="300" viewBox="0 0 720 300"><rect width="720" height="300" fill="#f5f6f8"/>${embed(makeBadge(phase, false), 80, 78, 2)}</svg>`;
  await sharp(Buffer.from(scene(120)), { density: 144 }).png().toFile(path.join(directory, 'chrome-preview.png'));
  for (let index = 0; index < 60; index++) {
    await sharp(Buffer.from(scene(index / 60 * 360))).png().toFile(path.join(directory, `chrome-frame-${String(index).padStart(2, '0')}.png`));
  }
  let gallery = fs.readFileSync(path.join(directory, 'preview.html'), 'utf8');
  gallery = gallery.replace(/<section id="chrome-feature">[\s\S]*?<\/section>/, '');
  const feature = `<section id="chrome-feature"><h2>04 · CHROME</h2><div class="badge"><a href="https://github.com/diofteso" target="_blank" rel="noopener noreferrer"><img src="diofteso-chrome.svg" width="280" height="72" alt="Protected by DiOfTeSo — Chrome"></a></div><div class="links"><a href="diofteso-chrome.svg" download>SVG động</a><a href="diofteso-chrome@3x.png" download>PNG 3×</a></div></section>`;
  gallery = gallery.replace('<div class="grid">', feature + '<div class="grid">');
  if (!gallery.includes('#chrome-feature{')) gallery = gallery.replace('</style>', '#chrome-feature{margin-top:32px;padding:24px;background:#f0f2f6;border:1px solid #e1e5ec;border-radius:8px}#chrome-feature .badge{height:180px}#chrome-feature .badge a{filter:none;transform:none}#chrome-feature img{width:420px;max-width:100%}</style>');
  gallery = gallery.replace(/#chrome-feature \.badge a\{[^}]*\}/g, '#chrome-feature .badge a,#chrome-feature .badge a:hover{filter:none;transform:none}');
  fs.writeFileSync(path.join(directory, 'preview.html'), gallery);
  fs.writeFileSync(path.join(directory, 'embed-chrome.html'), '<a href="https://github.com/diofteso" target="_blank" rel="noopener noreferrer"><img src="diofteso-chrome.svg" width="280" height="72" alt="Protected by DiOfTeSo" /></a>\n');
  const readmePath = path.join(directory, 'README.txt');
  const readme = fs.readFileSync(readmePath, 'utf8').replace(/\n04 Chrome is a separate concept:[\s\S]*$/, '');
  fs.writeFileSync(readmePath, readme + '\n04 Chrome is a separate concept: 280 x 72, 2px corners, 28px bold brand lettering and a metallic finish directly inside the original SVG logo strokes. Visible logo height matches the entire two-line text block. The content block is centered from its visible vector bounds, with balanced left/right padding. A small X separates the logo from the two-line text block, with its bottom aligned to the visible logo and brand lettering. Exactly two silver highlights, spaced half a turn apart, rotate around the border in 6 seconds with the original brightness; the logo-only light sweep keeps its slower 12-second cycle. Violet, blue and peach radial gradients tint the white face with the stronger pastel setting. Fine static circuit traces and terminal nodes decorate the outer margins; the lower strip is mirrored horizontally for staggered, opposing directions, leaving the logo and lettering clear. The badge is flat, with no exterior shadow or raised lower lip. No rectangular logo tile is used. The light sweep is masked to the actual logo geometry and never crosses the badge face, divider or lettering. The first three variants retain the original indigo logo gradient. Use diofteso-chrome.svg for animation or diofteso-chrome@3x.png for a static export.\n');
  process.stdout.write('Created separate Chrome concept and preview frames.\n');
}
main().catch(error => { process.stderr.write(String(error)); process.exitCode = 1; });
