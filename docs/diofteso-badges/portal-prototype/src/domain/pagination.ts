export function paginate<T>(
  items: readonly T[],
  requestedPage = 1,
  pageSize = 12,
) {
  const size =
    Number.isSafeInteger(pageSize) && pageSize > 0
      ? Math.min(pageSize, 100)
      : 12;
  const total = items.length;
  const pageCount = Math.max(1, Math.ceil(total / size));
  const page = Math.max(
    1,
    Math.min(
      pageCount,
      Number.isSafeInteger(requestedPage) ? requestedPage : 1,
    ),
  );
  const offset = (page - 1) * size;
  return {
    items: items.slice(offset, offset + size),
    page,
    pageCount,
    total,
    start: total ? offset + 1 : 0,
    end: Math.min(total, offset + size),
  };
}

export function pageLinks(
  page: number,
  pageCount: number,
): (number | string)[] {
  const start = Math.max(1, Math.min(page - 2, pageCount - 4));
  const end = Math.min(pageCount, start + 4);
  const numbers = [
    ...new Set([
      1,
      ...Array.from({ length: end - start + 1 }, (_, i) => start + i),
      pageCount,
    ]),
  ];
  return numbers.flatMap((value, index) =>
    index && value - numbers[index - 1] > 1 ? [`gap-${value}`, value] : [value],
  );
}
