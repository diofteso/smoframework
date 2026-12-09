import { useRef, useState } from "react";
import {
  Bold,
  Italic,
  Heading2,
  List,
  ListOrdered,
  Quote,
  Link2,
  Table2,
  Code2,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { tr } from "../i18n";
import { markdownEdit, type MarkdownAction } from "../domain/markdown-edit";
import { Markdown, TextCounter } from "./ui";
const tools = [
  { action: "bold", label: "Chèn chữ đậm", Icon: Bold },
  { action: "italic", label: "Insert italic", Icon: Italic },
  { action: "heading", label: "Insert heading", Icon: Heading2 },
  { action: "list", label: "Chèn danh sách", Icon: List },
  { action: "numbered", label: "Insert numbered list", Icon: ListOrdered },
  { action: "quote", label: "Insert quote", Icon: Quote },
  { action: "link", label: "Chèn liên kết", Icon: Link2 },
  { action: "table", label: "Chèn bảng", Icon: Table2 },
  { action: "code", label: "Chèn mã", Icon: Code2 },
] as const;
export function MarkdownEditor({
  value,
  onChange,
  label,
  maxLength,
  required = false,
  minLength,
  rows = 10,
  placeholder = "",
  id,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  maxLength: number;
  required?: boolean;
  minLength?: number;
  rows?: number;
  placeholder?: string;
  id?: string;
}) {
  useTranslation();
  const editor = useRef<HTMLTextAreaElement>(null);
  const [preview, setPreview] = useState(false);
  const [limitError, setLimitError] = useState(false);
  function insert(action: MarkdownAction) {
    const result = markdownEdit(
      value,
      editor.current?.selectionStart ?? value.length,
      editor.current?.selectionEnd ?? value.length,
      action,
      tr("Content"),
      maxLength,
    );
    if (!result) {
      setLimitError(true);
      return;
    }
    setLimitError(false);
    onChange(result.value);
    requestAnimationFrame(() => {
      editor.current?.focus();
      editor.current?.setSelectionRange(result.start, result.end);
    });
  }
  return (
    <div className="editor markdown-editor">
      <div className="editor-toolbar">
        <div role="toolbar" aria-label={tr("Markdown formatting")}>
          {tools.map(({ action, label: toolLabel, Icon }) => (
            <button
              type="button"
              key={action}
              disabled={preview}
              aria-label={tr(toolLabel)}
              title={tr(toolLabel)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => insert(action)}
            >
              <Icon size={16} />
            </button>
          ))}
        </div>
        <button
          type="button"
          className={`preview-toggle ${preview ? "active" : ""}`}
          aria-pressed={preview}
          onClick={() => setPreview(!preview)}
        >
          {tr(preview ? "Chỉnh sửa" : "Xem trước")}
        </button>
      </div>
      <textarea
        ref={editor}
        id={id}
        aria-label={label}
        value={value}
        hidden={preview}
        rows={rows}
        required={required}
        minLength={minLength}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(event) => {
          onChange(event.target.value);
          setLimitError(false);
        }}
        onInvalid={() => setPreview(false)}
        onKeyDown={(event) => {
          if (!(event.ctrlKey || event.metaKey) || event.altKey) return;
          const action = ({ b: "bold", i: "italic", k: "link" } as const)[
            event.key.toLowerCase() as "b" | "i" | "k"
          ];
          if (action) {
            event.preventDefault();
            insert(action);
          }
        }}
      />
      {preview && (
        <div className="editor-preview">
          <Markdown>{value || tr("Nothing to preview yet.")}</Markdown>
        </div>
      )}
      <div className="editor-footer">
        <span>Markdown</span>
        <TextCounter value={value} max={maxLength} />
      </div>
      {limitError && (
        <p role="alert" className="form-error markdown-limit-error">
          {tr("Formatting would exceed the text limit.")}
        </p>
      )}
    </div>
  );
}
