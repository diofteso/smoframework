import { programmeOf } from "../domain/programme";
import { projectPublicProfile } from "../domain/profiles";
import { PublicProfileView } from "./PublicProfilePage";
import { TextCounter } from "../components/ui";
import { TEXT_LIMITS } from "../domain/limits";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Globe2, MapPin, RotateCw } from "lucide-react";
import { tr } from "../i18n";
import { useWorkspace } from "../state/workspace";
import { Avatar, Badge, Modal, dateShort } from "../components/ui";
import type { Profile } from "../domain/model";
import { Pagination, usePagination } from "../components/Pagination";

export default function ProfilePage() {
  useTranslation();
  const { state, actor, run, notify } = useWorkspace();
  const profile = state.profiles[actor.id];
  const editing = useLocation().pathname.endsWith("/edit");
  const navigate = useNavigate();
  const [draft, setDraft] = useState<Profile>(profile);
  const [previewPublic, setPreviewPublic] = useState(false);
  const publicPreview = projectPublicProfile(
    state,
    actor.id,
    editing ? draft : profile,
  );
  const [cropFile, setCropFile] = useState<File | null>(null);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    setDraft(profile);
  }, [profile]);
  const records = state.records.filter(
    (record) => record.reviewer === actor.id,
  );
  const ownCases = state.cases.filter((item) => item.applicant === actor.id);
  const recordsPage = usePagination(records, actor.id, 12);
  function saveProfile(value: Profile) {
    return run({ type: "profile", profile: value });
  }
  function chooseFile(file?: File) {
    if (!file) return;
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      notify(tr("Choose a PNG, JPG or WebP image."));
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      notify(tr("Choose an image smaller than 5 MB."));
      return;
    }
    setCropFile(file);
  }
  return (
    <div className="profile-page">
      <aside className="profile-sidebar">
        <div className="profile-avatar-large">
          <Avatar name={actor.name} />
          <button onClick={() => input.current?.click()}>
            {tr("Change avatar")}
          </button>
        </div>
        <input
          className="sr-only"
          type="file"
          ref={input}
          accept="image/png,image/jpeg,image/webp"
          aria-label={tr("Choose avatar image")}
          onChange={(event) => {
            chooseFile(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
        <h1>{profile.name}</h1>
        <p className="profile-username">{profile.username}</p>
        {profile.bio && <p className="profile-bio">{profile.bio}</p>}
        <button
          className="button button-secondary full-width"
          onClick={() => navigate(editing ? "/profile" : "/profile/edit")}
        >
          {tr(editing ? "View profile" : "Edit profile")}
        </button>
        <button
          type="button"
          className="button button-secondary full-width profile-public-link"
          onClick={() =>
            navigate(`/people/${encodeURIComponent(profile.username)}`)
          }
        >
          {tr("View public profile")}
        </button>
        {!editing && (
          <>
            <button
              type="button"
              className="text-link profile-preview-link"
              onClick={() => setPreviewPublic(true)}
            >
              {tr("Preview public view")}
            </button>
          </>
        )}
        <div className="profile-links">
          {profile.location && (
            <span>
              <MapPin size={15} />
              {profile.location}
            </span>
          )}
          {profile.website && (
            <span>
              <Globe2 size={15} />
              <a
                href={
                  /^https?:\/\//.test(profile.website) ? profile.website : "#"
                }
                target="_blank"
                rel="noopener noreferrer"
              >
                {profile.website.replace(/^https?:\/\//, "")}
              </a>
            </span>
          )}
        </div>
        <div className="profile-joined">{tr("Member of DiOfTeSo")}</div>
      </aside>
      <div className="profile-main">
        <div className="profile-tabs">
          <button
            className={!editing ? "selected" : ""}
            onClick={() => navigate("/profile")}
          >
            {tr("Overview")}
          </button>
          <button
            className={editing ? "selected" : ""}
            onClick={() => navigate("/profile/edit")}
          >
            {tr("Edit profile")}
          </button>
        </div>
        {editing ? (
          <form
            className="profile-edit-form"
            onSubmit={(event) => {
              event.preventDefault();
              if (saveProfile(draft)) navigate("/profile");
            }}
          >
            <div className="profile-edit-heading">
              <h2>{tr("Public profile")}</h2>
              <button
                type="button"
                className="button button-secondary"
                onClick={() => setPreviewPublic(true)}
              >
                {tr("Preview public view")}
              </button>
            </div>
            <p className="field-help">
              {tr(
                "Name, avatar, bio, location and website appear publicly. Your sign-in email stays private.",
              )}
            </p>
            <div className="form-grid">
              <label>
                {tr("Display name")}
                <input
                  required
                  value={draft.name}
                  maxLength={TEXT_LIMITS.name}
                  onChange={(event) =>
                    setDraft({ ...draft, name: event.target.value })
                  }
                  autoComplete="name"
                />
              </label>
              <label>
                {tr("Username")}
                <input
                  required
                  value={draft.username}
                  maxLength={TEXT_LIMITS.username}
                  pattern="[A-Za-z0-9_-]+"
                  aria-label={tr("Username")}
                  onChange={(event) =>
                    setDraft({ ...draft, username: event.target.value })
                  }
                  autoComplete="username"
                />
              </label>
            </div>
            <label>
              {tr("Bio")}
              <>
                <textarea
                  aria-label={tr("Bio")}
                  value={draft.bio}
                  maxLength={TEXT_LIMITS.bio}
                  rows={3}
                  onChange={(event) =>
                    setDraft({ ...draft, bio: event.target.value })
                  }
                  placeholder={tr("A little about yourself")}
                />
                <TextCounter value={draft.bio} max={TEXT_LIMITS.bio} />
              </>
            </label>
            <label>
              {tr("Sign-in email (private)")}
              <input
                type="email"
                aria-label={tr("Sign-in email (private)")}
                required
                maxLength={TEXT_LIMITS.email}
                value={draft.email}
                onChange={(event) =>
                  setDraft({ ...draft, email: event.target.value })
                }
                autoComplete="email"
              />
            </label>
            <div className="form-grid">
              <label>
                {tr("Location")}
                <input
                  maxLength={TEXT_LIMITS.location}
                  value={draft.location}
                  onChange={(event) =>
                    setDraft({ ...draft, location: event.target.value })
                  }
                  autoComplete="address-level2"
                />
              </label>
              <label>
                {tr("Website")}
                <input
                  type="url"
                  maxLength={TEXT_LIMITS.url}
                  value={draft.website}
                  onChange={(event) =>
                    setDraft({ ...draft, website: event.target.value })
                  }
                  placeholder="https://"
                />
              </label>
            </div>
            <div className="form-actions">
              <button
                className="button button-secondary"
                type="button"
                onClick={() => navigate("/profile")}
              >
                {tr("Hủy")}
              </button>
              <button className="button button-primary" type="submit">
                {tr("Save profile")}
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="profile-summary">
              <div>
                <strong>{ownCases.length}</strong>
                <span>{tr("Requests")}</span>
              </div>
              <div>
                <strong>{records.length}</strong>
                <span>{tr("Reviews")}</span>
              </div>
              <div>
                <strong>
                  {programmeOf(state).members[actor.id]?.active ? 1 : 0}
                </strong>
                <span>{tr("Team roles")}</span>
              </div>
            </div>
            <section className="profile-records">
              <h2>{tr("Verification work")}</h2>
              {records.length ? (
                recordsPage.items.map((record) => (
                  <button
                    className="profile-record-item"
                    key={record.id}
                    onClick={() => navigate(`/record/${record.id}`)}
                  >
                    <Badge
                      label={record.label}
                      size={70}
                      status={record.status}
                    />
                    <span>
                      <strong>{record.name}</strong>
                      <small>{record.id}</small>
                    </span>
                    <span>{dateShort(record.issued)}</span>
                  </button>
                ))
              ) : (
                <p className="muted">{tr("No public reviews yet.")}</p>
              )}
              <Pagination {...recordsPage} />
            </section>
            <section className="profile-contributions">
              <h2>{tr("Recent activity")}</h2>
              {state.activity
                .filter((item) => item.actor === actor.name)
                .slice(0, 6)
                .map((item) => (
                  <div key={item.id}>
                    <span className="audit-dot" />
                    <p>{tr(item.summary)}</p>
                    <small>{dateShort(item.time)}</small>
                  </div>
                ))}
            </section>
          </>
        )}
      </div>
      {previewPublic && publicPreview && (
        <Modal
          title={tr("Preview public view")}
          onClose={() => setPreviewPublic(false)}
          wide
        >
          <p className="field-help">
            {tr(
              editing
                ? "Preview of your current draft. Save to update the public page."
                : "This is what other visitors can see.",
            )}
          </p>
          <PublicProfileView profile={publicPreview} records={records} />
        </Modal>
      )}
      {cropFile && (
        <AvatarCropModal
          file={cropFile}
          onClose={() => setCropFile(null)}
          onSave={(avatar) => {
            if (saveProfile({ ...profile, avatar })) setCropFile(null);
          }}
        />
      )}
    </div>
  );
}

function AvatarCropModal({
  file,
  onClose,
  onSave,
}: {
  file: File;
  onClose: () => void;
  onSave: (avatar: string) => void;
}) {
  useTranslation();
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [error, setError] = useState("");
  const canvas = useRef<HTMLCanvasElement>(null);
  const drag = useRef<{
    x: number;
    y: number;
    baseX: number;
    baseY: number;
  } | null>(null);
  useEffect(() => {
    const url = URL.createObjectURL(file);
    const source = new Image();
    source.onload = () => setImage(source);
    source.onerror = () => setError(tr("This image could not be opened."));
    source.src = url;
    return () => {
      source.onload = null;
      source.onerror = null;
      URL.revokeObjectURL(url);
    };
  }, [file]);
  useEffect(() => {
    if (!image || !canvas.current) return;
    const context = canvas.current.getContext("2d");
    if (!context) return;
    const size = 300;
    const sideways = rotation % 180 !== 0;
    const scale =
      Math.max(
        size / (sideways ? image.height : image.width),
        size / (sideways ? image.width : image.height),
      ) * zoom;
    const width = image.width * scale,
      height = image.height * scale;
    const maxX = Math.max(0, ((sideways ? height : width) - size) / 2);
    const maxY = Math.max(0, ((sideways ? width : height) - size) / 2);
    const x = Math.max(-maxX, Math.min(maxX, position.x));
    const y = Math.max(-maxY, Math.min(maxY, position.y));
    context.clearRect(0, 0, size, size);
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, size, size);
    context.save();
    context.translate(size / 2 + x, size / 2 + y);
    context.rotate((rotation * Math.PI) / 180);
    context.drawImage(image, -width / 2, -height / 2, width, height);
    context.restore();
  }, [image, zoom, rotation, position]);
  function move(event: PointerEvent<HTMLCanvasElement>) {
    if (!drag.current) return;
    const ratio = 300 / event.currentTarget.getBoundingClientRect().width;
    setPosition({
      x: drag.current.baseX + (event.clientX - drag.current.x) * ratio,
      y: drag.current.baseY + (event.clientY - drag.current.y) * ratio,
    });
  }
  return (
    <Modal title={tr("Adjust your avatar")} onClose={onClose}>
      <div className="avatar-crop-area">
        <canvas
          ref={canvas}
          width={300}
          height={300}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            drag.current = {
              x: event.clientX,
              y: event.clientY,
              baseX: position.x,
              baseY: position.y,
            };
          }}
          onPointerMove={move}
          onPointerUp={() => {
            drag.current = null;
          }}
          onPointerCancel={() => {
            drag.current = null;
          }}
          aria-label={tr("Drag the image to position your avatar")}
        />
      </div>
      <p className="crop-help">
        {tr("Drag to position. Use the slider to zoom.")}
      </p>
      {error && <p className="form-error">{error}</p>}
      <div className="crop-controls">
        <label htmlFor="avatar-zoom">{tr("Zoom")}</label>
        <input
          id="avatar-zoom"
          type="range"
          min={1}
          max={3}
          step={0.01}
          value={zoom}
          onChange={(event) => setZoom(Number(event.target.value))}
        />
        <button
          type="button"
          className="icon-button"
          aria-label={tr("Rotate image")}
          onClick={() => {
            setRotation((rotation + 90) % 360);
            setPosition({ x: 0, y: 0 });
          }}
        >
          <RotateCw size={17} />
        </button>
      </div>
      <div className="modal-actions">
        <button className="button button-secondary" onClick={onClose}>
          {tr("Hủy")}
        </button>
        <button
          className="button button-primary"
          disabled={!image}
          onClick={() => {
            if (canvas.current)
              onSave(canvas.current.toDataURL("image/jpeg", 0.88));
          }}
        >
          {tr("Save avatar")}
        </button>
      </div>
    </Modal>
  );
}
