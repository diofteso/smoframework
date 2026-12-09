import type { Command } from "./model";

export const TEXT_LIMITS = {
  name: 80,
  username: 40,
  email: 254,
  bio: 300,
  location: 100,
  url: 2048,
  hostname: 253,
  search: 200,
  password: 128,
  message: 5000,
  report: 5000,
  caseBody: 16000,
  membership: 12000,
  assessment: 20000,
  confirmation: 32,
} as const;

export function commandTextFits(command: Command) {
  let fields: [string, number][] = [];
  switch (command.type) {
    case "create":
      fields = [
        [command.name, TEXT_LIMITS.name],
        [command.domain, TEXT_LIMITS.url],
        [command.description, TEXT_LIMITS.caseBody],
      ];
      break;
    case "edit":
      fields = [[command.description, TEXT_LIMITS.caseBody]];
      break;
    case "message":
      fields = [[command.body, TEXT_LIMITS.message]];
      break;
    case "apply":
      fields = [[command.body, TEXT_LIMITS.membership]];
      break;
    case "assessment-save":
      fields = [[command.body, TEXT_LIMITS.assessment]];
      break;
    case "profile":
      fields = [
        [command.profile.name, TEXT_LIMITS.name],
        [command.profile.username, TEXT_LIMITS.username],
        [command.profile.email, TEXT_LIMITS.email],
        [command.profile.bio, TEXT_LIMITS.bio],
        [command.profile.location, TEXT_LIMITS.location],
        [command.profile.website, TEXT_LIMITS.url],
      ];
      break;
  }
  return fields.every(
    ([text, limit]) => typeof text === "string" && text.length <= limit,
  );
}
