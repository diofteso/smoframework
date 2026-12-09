export type MarkdownAction =
  | "bold"
  | "italic"
  | "heading"
  | "list"
  | "numbered"
  | "quote"
  | "link"
  | "table"
  | "code";
export function markdownEdit(
  value: string,
  start: number,
  end: number,
  action: MarkdownAction,
  placeholder: string,
  max: number,
) {
  const from = Math.max(0, Math.min(value.length, start));
  const to = Math.max(from, Math.min(value.length, end));
  const selected = value.slice(from, to) || placeholder;
  const wrappers: Partial<Record<MarkdownAction, [string, string]>> = {
    bold: ["**", "**"],
    italic: ["_", "_"],
    code: ["`", "`"],
    link: ["[", "](https://website.example)"],
  };
  let replacement: string;
  let offset = 0;
  let selectionLength = selected.length;
  const wrapper = wrappers[action];
  if (wrapper) {
    replacement = wrapper[0] + selected + wrapper[1];
    offset = wrapper[0].length;
  } else if (action === "table") {
    replacement = `\n\n| ${placeholder} | ${placeholder} |\n| --- | --- |\n| ${placeholder} | ${placeholder} |\n\n`;
    selectionLength = 0;
    offset = replacement.length;
  } else {
    const prefix =
      action === "heading"
        ? "## "
        : action === "quote"
          ? "> "
          : action === "numbered"
            ? "1. "
            : "- ";
    const lead = from > 0 && value[from - 1] !== "\n" ? "\n" : "";
    replacement =
      lead +
      selected
        .split("\n")
        .map((line) => prefix + line)
        .join("\n");
    offset = lead.length + prefix.length;
    selectionLength = replacement.length - offset;
  }
  const next = value.slice(0, from) + replacement + value.slice(to);
  return next.length > max
    ? null
    : {
        value: next,
        start: from + offset,
        end: from + offset + selectionLength,
      };
}
