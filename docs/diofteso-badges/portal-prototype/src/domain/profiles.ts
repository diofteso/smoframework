import type { Profile, Workspace } from "./model";
import { programmeOf } from "./programme";
export const USERNAME_PATTERN = /^[A-Za-z0-9_-]{1,40}$/;
export function validPublicWebsite(value: string) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) &&
      !url.username &&
      !url.password
      ? url.href
      : "";
  } catch {
    return "";
  }
}
/** An explicit public projection, shared by the live page and the owner's preview. */
export function projectPublicProfile(
  state: Workspace,
  id: string,
  value: Profile = state.profiles[id],
) {
  if (!value) return null;
  const member = programmeOf(state).members[id];
  return {
    id,
    name: value.name,
    username: value.username,
    bio: value.bio,
    location: value.location,
    website: validPublicWebsite(value.website),
    avatar: /^data:image\/(jpeg|png|webp);base64,/.test(value.avatar)
      ? value.avatar
      : "",
    reviewLevel: member?.active ? member.level : undefined,
  };
}
export function findPublicProfile(state: Workspace, username: string) {
  if (!USERNAME_PATTERN.test(username)) return null;
  const entry = Object.entries(state.profiles).find(
    ([, profile]) => profile.username.toLowerCase() === username.toLowerCase(),
  );
  return entry ? projectPublicProfile(state, entry[0]) : null;
}
export type PublicProfile = NonNullable<
  ReturnType<typeof projectPublicProfile>
>;
