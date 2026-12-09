import { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Globe2, MapPin } from "lucide-react";
import { tr } from "../i18n";
import { useWorkspace } from "../state/workspace";
import { findPublicProfile, type PublicProfile } from "../domain/profiles";
import { Badge, Pill, dateShort } from "../components/ui";
import { Pagination, usePagination } from "../components/Pagination";
import type { PublicRecord } from "../domain/model";

export default function PublicProfilePage() {
  useTranslation();
  const { state, actor, signedIn } = useWorkspace();
  const { username, id } = useParams();
  const profile = findPublicProfile(
    state,
    username || state.profiles[id || ""]?.username || "",
  );
  if (id && profile)
    return (
      <Navigate
        to={`/people/${encodeURIComponent(profile.username)}`}
        replace
      />
    );
  if (!profile)
    return (
      <div className="public-profile-not-found">
        <h1>{tr("Profile not found")}</h1>
        <p>{tr("This public profile is unavailable.")}</p>
        <Link className="button button-secondary" to="/reviewers">
          {tr("Reviewers")}
        </Link>
      </div>
    );
  return (
    <div className="public-profile-page">
      <div className="public-profile-toolbar">
        <span>{tr("Public profile")}</span>
        {signedIn && actor.id === profile.id && (
          <Link className="button button-secondary" to="/profile/edit">
            {tr("Edit profile")}
          </Link>
        )}
      </div>
      <PublicProfileView
        profile={profile}
        records={state.records.filter(
          (record) => record.reviewer === profile.id,
        )}
      />
    </div>
  );
}
export function PublicProfileView({
  profile,
  records,
}: {
  profile: PublicProfile;
  records: PublicRecord[];
}) {
  useTranslation();
  const [filter, setFilter] = useState("All");
  const filtered = records.filter(
    (record) => filter === "All" || record.label === filter,
  );
  const pages = usePagination(filtered, `${profile.id}:${filter}`, 12);
  const initials = profile.name
    .trim()
    .split(/\s+/)
    .slice(-2)
    .map((word) => word[0])
    .join("");
  return (
    <div className="profile-page public-profile-content">
      <aside className="profile-sidebar">
        <div className="profile-avatar-large public-profile-avatar">
          <span className="avatar" aria-label={profile.name}>
            {profile.avatar ? <img src={profile.avatar} alt="" /> : initials}
          </span>
        </div>
        <h1>{profile.name}</h1>
        <p className="profile-username">{profile.username}</p>
        {profile.bio && <p className="profile-bio">{profile.bio}</p>}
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
                href={profile.website}
                target="_blank"
                rel="noopener noreferrer"
              >
                {profile.website.replace(/^https?:\/\//, "")}
              </a>
            </span>
          )}
        </div>
        {profile.reviewLevel && (
          <div className="profile-joined">
            {tr(profile.reviewLevel)} · DiOfTeSo
          </div>
        )}
      </aside>
      <div className="profile-main">
        <section className="profile-records">
          <div className="public-profile-section-heading">
            <h2>{tr("Published work")}</h2>
            <span>{records.length}</span>
          </div>
          <div
            className="filter-tabs public-profile-filters"
            aria-label={tr("Filter published work")}
          >
            {["All", "Verified", "Protected", "Collab"].map((label) => (
              <button
                key={label}
                className={filter === label ? "selected" : ""}
                onClick={() => setFilter(label)}
              >
                {tr(label)}
              </button>
            ))}
          </div>
          {pages.items.map((record) => (
            <Link
              className="profile-record-item"
              key={record.id}
              to={`/public/record/${record.id}`}
            >
              <Badge label={record.label} size={70} status={record.status} />
              <span>
                <strong>{record.name}</strong>
                <small>{record.id}</small>
              </span>
              <Pill status={record.status} />
            </Link>
          ))}
          {!filtered.length && (
            <p className="muted public-profile-empty">
              {tr("No published work in this view.")}
            </p>
          )}
          <Pagination {...pages} />
        </section>
        <section className="profile-contributions">
          <h2>{tr("Public activity")}</h2>
          {[...records]
            .sort((a, b) => b.updated.localeCompare(a.updated))
            .slice(0, 6)
            .map((record) => (
              <Link
                key={record.id}
                className="public-profile-activity"
                to={`/public/record/${record.id}`}
              >
                <span className="audit-dot" />
                <span>{record.name}</span>
                <small>{dateShort(record.updated)}</small>
              </Link>
            ))}
          {!records.length && (
            <p className="muted">{tr("No public activity yet.")}</p>
          )}
        </section>
      </div>
    </div>
  );
}
