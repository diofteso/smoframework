import type { Label } from "./model";
import { TEXT_LIMITS } from "./limits";

export const EMBED_VERSION = "1.0.0";
export const EXAMPLE_ORIGIN = "https://diofteso.example";
export type EmbedOptions = {
  origin: string;
  id: string;
  label: Label;
  format: "shield" | "rectangular";
  size: number;
  flip: boolean;
};

export function escapeAttribute(value: string) {
  return value.replace(
    /[&<>"']/g,
    (char) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        char
      ]!,
  );
}

export function badgeEmbedding(options: EmbedOptions, localStyles = false) {
  if (options.origin.length > TEXT_LIMITS.url)
    throw new Error("Publisher origin is too long.");
  const url = new URL(options.origin);
  if (
    url.protocol !== "https:" ||
    url.username ||
    url.password ||
    url.pathname !== "/" ||
    url.search ||
    url.hash ||
    /[\s\\<>"']/.test(options.origin)
  )
    throw new Error("Use an HTTPS origin without a path or credentials.");
  if (!/^DOTS-VP-\d{4}-\d{4,}$/.test(options.id))
    throw new Error("Invalid record ID.");
  if (!["Verified", "Protected", "Collab"].includes(options.label))
    throw new Error("Invalid label.");
  if (!["shield", "rectangular"].includes(options.format))
    throw new Error("Invalid format.");
  if (
    !Number.isInteger(options.size) ||
    options.size < 48 ||
    options.size > 512
  )
    throw new Error("Invalid badge size.");
  const record = `${url.origin}/verify/${options.id}`;
  const front = `${record}/badge/${options.format}.svg`;
  const back = `${record}/badge/shield-back.svg`;
  const enhanced = options.format === "shield" && options.flip;
  const width = options.format === "shield" ? options.size : 175;
  const height = options.format === "shield" ? options.size : 45;
  const label = `${options.label} - DiOfTeSo - view current record`;
  const image = (source: string, className = "", decorative = false) =>
    `<img${className ? ` class="${className}"` : ""} src="${escapeAttribute(source)}" alt="${decorative ? "" : label}" width="${width}" height="${height}" loading="lazy" decoding="async"${decorative ? ' aria-hidden="true"' : ""}>`;
  const plain = `<a href="${escapeAttribute(record)}" target="_blank" rel="noopener noreferrer">\n  ${image(front)}\n</a>`;
  const stylesheet = localStyles
    ? "./badge.css"
    : `${url.origin}/embed/v${EMBED_VERSION}/badge.css`;
  const flip = `<link rel="stylesheet" href="${escapeAttribute(stylesheet)}">\n<a class="diofteso-embed" href="${escapeAttribute(record)}" target="_blank" rel="noopener noreferrer" aria-label="${label}">\n  <span class="diofteso-embed__turn">\n    ${image(front, "diofteso-embed__front")}\n    ${image(back, "diofteso-embed__back", true)}\n  </span>\n</a>`;
  return {
    code: enhanced ? flip : plain,
    plain,
    flip,
    record,
    front,
    back,
    width,
    height,
    enhanced,
    stylesheet,
  };
}

export function integrationFiles(
  options: EmbedOptions,
  css: string,
  license: string,
) {
  const embed = badgeEmbedding(options, true);
  const example = (code: string) =>
    `<!doctype html>\n<html lang="en">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>DiOfTeSo badge</title>\n</head>\n<body>\n${code}\n</body>\n</html>\n`;
  const warning =
    options.origin.replace(/\/$/, "") === EXAMPLE_ORIGIN
      ? "PROTOTYPE: diofteso.example is a reserved placeholder. Its badge and stylesheet endpoints are not deployed. Regenerate this pack with the actual publisher origin before production use.\n\n"
      : "Publisher URLs must exist on the configured host. This prototype does not deploy or verify them.\n\n";
  return {
    "embed.html": embed.code + "\n",
    "example.html": example(embed.code),
    "plain.html": example(embed.plain),
    ...(options.format === "shield"
      ? { "flip.html": example(embed.flip) }
      : {}),
    "badge.css": css,
    "manifest.json":
      JSON.stringify(
        {
          version: EMBED_VERSION,
          recordId: options.id,
          recordUrl: embed.record,
          format: options.format,
          width: embed.width,
          height: embed.height,
          flip: embed.enhanced,
          frontUrl: embed.front,
          ...(options.format === "shield" ? { backUrl: embed.back } : {}),
        },
        null,
        2,
      ) + "\n",
    "README.en.txt":
      warning +
      `DiOfTeSo hosted badge integration ${EMBED_VERSION}\n\n1. Upload badge.css alongside the page, or adjust the stylesheet href to its public path.\n2. Paste embed.html into your page. Include the stylesheet once when embedding several badges. Plain image embeds do not need it.\n3. Keep image src URLs unchanged. Both faces use the issuance record URLs; no SVG snapshot is included.\n4. Open example.html to check your integration after the publisher endpoints are available.\n\nHover with a mouse or focus with a keyboard to flip a shield. Touch, reduced motion and unsupported 3D CSS keep the current front and a normal record link. No JavaScript, framework, iframe or build step is required.\n\nThe publisher must regenerate BOTH faces on suspension or revocation. CSS alone cannot update status. Plain images do not poll. Cached images, already-open pages, copies and image proxies can remain stale. Follow the record link for the current published scope and status.\n\nIf your CSP blocks the images, allow img-src for the publisher origin. Self-host badge.css and permit it in style-src. No inline script or inline style is required. Existing site CSS can affect an embed; check your actual page on desktop and mobile.\n\nRectangular and shield formats have equal programme priority. A downloaded standalone SVG is a snapshot and does not follow status changes. Brand assets and issuance rights are separate from the integration code licence.\n\nRecord: ${embed.record}\n`,
    "README.vi.txt":
      warning +
      `Nhúng badge DiOfTeSo ${EMBED_VERSION}\n\n1. Tải badge.css lên cùng đường dẫn với trang, hoặc sửa href tới vị trí CSS đã tải lên.\n2. Dán embed.html vào trang. Chỉ cần nhúng CSS một lần. Nhúng ảnh thường không cần CSS.\n3. Giữ nguyên URL ảnh của bản ghi ở CẢ HAI mặt. ZIP không chứa bản sao SVG đóng băng.\n4. Mở example.html để kiểm tra sau khi các URL được triển khai.\n\nHover hoặc focus bằng bàn phím để lật khiên. Cảm ứng, giảm chuyển động và trình duyệt không hỗ trợ sẽ giữ mặt trước và liên kết bình thường. Không cần JavaScript, framework hay build.\n\nBên phát hành phải cập nhật CẢ HAI mặt khi đình chỉ hoặc thu hồi. Ảnh không tự polling; cache, tab đã mở và image proxy có thể vẫn giữ ảnh cũ. Bấm vào bản ghi để xem phạm vi và trạng thái hiện tại.\n\nNếu dùng CSP, cho phép img-src tới host phát hành và style-src cho CSS tự host của bạn. Tải SVG riêng lẻ là bản lưu tĩnh, không tự cập nhật.\n\nBản thử này không triển khai hoặc kiểm tra host phát hành. diofteso.example là địa chỉ minh họa. Cần cấu hình địa chỉ thực khi triển khai.\n\nBản ghi: ${embed.record}\n`,
    "LICENSE.txt": license,
    "NOTICE.txt": `DiOfTeSo badge integration ${EMBED_VERSION}\nCopyright 2026 Distributed Offensive Technology Solutions contributors.\nIntegration HTML/CSS is distributed under the repository Apache-2.0 licence.\nNo badge artwork is redistributed in this ZIP. This pack does not grant an issuance or permission to claim a verification relationship.\n`,
    "CHANGELOG.txt": `${EMBED_VERSION}\n- Hosted record URLs for both shield faces.\n- Plain rectangular and shield examples.\n- Scoped, script-free hover/focus flip with static fallbacks.\n`,
  };
}

export async function integrationZip(
  options: EmbedOptions,
  css: string,
  license: string,
) {
  const { zipSync, strToU8 } = await import("fflate");
  const entries = Object.entries(integrationFiles(options, css, license));
  return zipSync(
    Object.fromEntries(entries.map(([name, value]) => [name, strToU8(value)])),
    { level: 6 },
  );
}
