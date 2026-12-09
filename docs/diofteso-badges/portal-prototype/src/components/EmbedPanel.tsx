import { TEXT_LIMITS } from "../domain/limits";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { ArrowDownToLine, Copy } from "lucide-react";
import { tr } from "../i18n";
import { copyText, downloadText } from "./ui";
import { useWorkspace } from "../state/workspace";
import type { PublicRecord } from "../domain/model";
import {
  badgeEmbedding,
  EXAMPLE_ORIGIN,
  integrationZip,
  type EmbedOptions,
} from "../domain/embed";

export function EmbedPanel({ record }: { record: PublicRecord }) {
  useTranslation();
  const { notify } = useWorkspace();
  const [format, setFormat] = useState<"shield" | "rectangular">("shield");
  const [size, setSize] = useState(128);
  const [flip, setFlip] = useState(true);
  const [origin, setOrigin] = useState(EXAMPLE_ORIGIN);
  const [busy, setBusy] = useState(false);
  const options: EmbedOptions = {
    origin,
    id: record.id,
    label: record.label,
    format,
    size,
    flip,
  };
  let embedding: ReturnType<typeof badgeEmbedding> | undefined;
  try {
    embedding = badgeEmbedding(options);
  } catch {
    /* Show validation beside the origin field. */
  }
  const previewFront = `/assets/diofteso-${format === "shield" ? "shield-" : ""}${record.label.toLowerCase()}.svg`;
  const width = format === "shield" ? size : 175;
  const height = format === "shield" ? size : 45;
  const enhanced = format === "shield" && flip;
  const inactive = record.status !== "active";
  const frontSource =
    inactive && format === "shield"
      ? "/assets/diofteso-shield-back.svg"
      : previewFront;
  const previewFace = (back: boolean) => (
    <span
      className={`embed-sample-face ${back ? "diofteso-embed__back" : "diofteso-embed__front"}`}
    >
      <img
        src={back ? "/assets/diofteso-shield-back.svg" : frontSource}
        width={width}
        height={height}
        alt=""
      />
      {inactive && (
        <span className="embed-sample-inactive">
          {record.status.toUpperCase()}
        </span>
      )}
    </span>
  );
  async function downloadPack() {
    if (!embedding || busy) return;
    setBusy(true);
    try {
      const [effectsCss, integrationLicense] = await Promise.all(
        ["badge.css", "LICENSE.txt"].map(async (name) => {
          const response = await fetch(
            `${import.meta.env.BASE_URL}embed/v1.0.0/${name}`,
          );
          if (!response.ok) throw new Error("Integration resource unavailable");
          return response.text();
        }),
      );
      const bytes = await integrationZip(
        options,
        effectsCss,
        integrationLicense,
      );
      const url = URL.createObjectURL(
        new Blob([new Uint8Array(bytes)], { type: "application/zip" }),
      );
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = `${record.id}-${format}-embed.zip`;
      anchor.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      notify(tr("Integration pack downloaded."));
    } catch {
      notify(tr("Could not create the integration pack."));
    } finally {
      setBusy(false);
    }
  }
  async function downloadBadge() {
    try {
      const response = await fetch(frontSource);
      if (!response.ok) throw new Error();
      let svg = await response.text();
      if (inactive) {
        const box = /viewBox="([^"]+)"/
          .exec(svg)?.[1]
          .split(/[\s,]+/)
          .map(Number);
        if (!box || box.length !== 4 || !box.every(Number.isFinite))
          throw new Error();
        const [x, y, w, h] = box;
        svg = svg.replace(
          "</svg>",
          `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#101828" opacity=".65"/><text x="${x + w / 2}" y="${y + h * 0.57}" text-anchor="middle" fill="white" font-family="sans-serif" font-size="${h * 0.11}" font-weight="700">${record.status.toUpperCase()}</text></svg>`,
        );
      }
      downloadText(svg, `${record.id}-${format}.svg`, "image/svg+xml");
      notify(tr("Đã tải SVG. Bản lưu cục bộ không tự cập nhật trạng thái."));
    } catch {
      notify(tr("Chưa tải được SVG, bạn thử lại nhé."));
    }
  }
  return (
    <section className="panel embed-panel">
      <div className="panel-heading">
        <div>
          <h2>{tr("Badge & hướng dẫn nhúng")}</h2>
          <p>{tr("Chọn định dạng phù hợp với website của bạn.")}</p>
        </div>
      </div>
      <div className="embed-body">
        <div
          className={`embed-preview ${format === "shield" ? "embed-sample-shield" : ""}`}
        >
          <span className="mini-label">{tr("XEM TRƯỚC")}</span>
          <a
            className={
              enhanced ? "diofteso-embed" : "diofteso-embed embed-sample-static"
            }
            href={`#/public/record/${record.id}`}
            aria-label={`${record.label} - ${record.status}`}
          >
            <span className="diofteso-embed__turn">
              {previewFace(false)}
              {enhanced && previewFace(true)}
            </span>
          </a>
          <span className="embed-preview-size">
            {width} × {height} px
          </span>
        </div>
        <div className="embed-options">
          <div className="embed-format-field">
            <span>{tr("Định dạng")}</span>
            <div className="segmented">
              <button
                type="button"
                className={format === "shield" ? "selected" : ""}
                onClick={() => setFormat("shield")}
              >
                {tr("Khiên")}
              </button>
              <button
                type="button"
                className={format === "rectangular" ? "selected" : ""}
                onClick={() => setFormat("rectangular")}
              >
                {tr("Chữ nhật")}
              </button>
            </div>
          </div>
          {format === "shield" && (
            <>
              <label>
                {tr("Kích thước")}
                <select
                  value={size}
                  onChange={(e) => setSize(Number(e.target.value))}
                >
                  {[96, 128, 160, 192].map((v) => (
                    <option key={v} value={v}>
                      {v} × {v} px
                    </option>
                  ))}
                </select>
              </label>
              <label className="toggle-field">
                <span>{tr("Hiệu ứng lật khi hover")}</span>
                <input
                  className="sr-only"
                  type="checkbox"
                  checked={flip}
                  onChange={(e) => setFlip(e.target.checked)}
                />
                <span className={`switch ${flip ? "on" : ""}`} />
              </label>
            </>
          )}
          <label>
            {tr("Publisher origin")}
            <input
              type="url"
              maxLength={TEXT_LIMITS.url}
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              spellCheck={false}
              aria-invalid={!embedding}
              aria-describedby={
                !embedding ? `embed-error-${record.id}` : undefined
              }
            />
          </label>
          {!embedding && (
            <p className="form-error" id={`embed-error-${record.id}`}>
              {tr(
                "Enter an HTTPS origin without a path, query or credentials.",
              )}
            </p>
          )}
          <button
            type="button"
            className="button button-primary full-width"
            disabled={!embedding || busy}
            onClick={downloadPack}
          >
            <ArrowDownToLine size={15} />
            {tr(busy ? "Creating ZIP..." : "Download integration ZIP")}
          </button>
          <button
            type="button"
            className="button button-secondary full-width"
            onClick={downloadBadge}
          >
            {tr("Download SVG snapshot")}
          </button>
        </div>
      </div>
      <div className="embed-code">
        <div>
          <span>{tr(enhanced ? "HTML + CSS" : "HTML")}</span>
          <button
            type="button"
            disabled={!embedding}
            onClick={() => embedding && copyText(embedding.code, notify)}
          >
            <Copy size={13} />
            {tr("Sao chép")}
          </button>
        </div>
        <pre>
          <code>
            {embedding?.code ||
              tr("Enter a valid publisher origin to generate code.")}
          </code>
        </pre>
      </div>
      <div className="panel-note">
        <span>
          {tr(
            "Both SVG faces stay linked to the public record. ZIP includes HTML, CSS and instructions.",
          )}{" "}
          {tr(
            "Prototype: publisher endpoints are not deployed; diofteso.example is a placeholder.",
          )}
        </span>
      </div>
    </section>
  );
}
