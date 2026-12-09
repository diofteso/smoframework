import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { tr } from "../i18n";
import { paginate, pageLinks } from "../domain/pagination";

export function usePagination<T>(
  items: readonly T[],
  resetKey: string,
  pageSize = 12,
) {
  const [selection, setSelection] = useState({ key: resetKey, page: 1 });
  const result = paginate(
    items,
    selection.key === resetKey ? selection.page : 1,
    pageSize,
  );
  useEffect(() => {
    setSelection((previous) => {
      if (previous.key !== resetKey) return { key: resetKey, page: 1 };
      if (previous.page > result.pageCount)
        return { ...previous, page: result.pageCount };
      return previous;
    });
  }, [resetKey, result.pageCount]);
  return {
    ...result,
    onPageChange: (page: number) => setSelection({ key: resetKey, page }),
  };
}

export function Pagination({
  page,
  pageCount,
  total,
  start,
  end,
  onPageChange,
}: {
  page: number;
  pageCount: number;
  total: number;
  start: number;
  end: number;
  onPageChange: (page: number) => void;
}) {
  useTranslation();
  if (!total) return null;
  return (
    <nav className="pagination" aria-label={tr("Pagination")}>
      <span aria-live="polite">
        {tr("{{start}} - {{end}} of {{total}}", { start, end, total })}
      </span>
      {pageCount > 1 && (
        <div className="pagination-controls">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => onPageChange(page - 1)}
          >
            {tr("Previous")}
          </button>
          {pageLinks(page, pageCount).map((value) =>
            typeof value === "number" ? (
              <button
                type="button"
                key={value}
                aria-current={value === page ? "page" : undefined}
                aria-label={tr("Page {{page}}", { page: value })}
                onClick={() => onPageChange(value)}
              >
                {value}
              </button>
            ) : (
              <span key={value} aria-hidden="true">
                ...
              </span>
            ),
          )}
          <button
            type="button"
            disabled={page === pageCount}
            onClick={() => onPageChange(page + 1)}
          >
            {tr("Next")}
          </button>
        </div>
      )}
    </nav>
  );
}
