export const previewRoleKeys = [
  "Người dùng · Đức Cảnh",
  "Lead reviewer · Đức Cảnh",
  "Reviewer · Hoàng Minh",
  "Quản trị viên · Đức Cảnh",
  "Contributor · Linh Nguyễn",
];
export function previewActorIndex(value: string | null) {
  return value !== null &&
    /^\d$/.test(value) &&
    Number(value) < previewRoleKeys.length
    ? Number(value)
    : 0;
}
export function previewLanding(index: number) {
  return index === 3
    ? "/admin"
    : index === 1 || index === 2 || index === 4
      ? "/review"
      : "/workspace";
}
