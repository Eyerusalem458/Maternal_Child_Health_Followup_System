import { useMemo, useState } from "react";

// Client-side pagination used by the admin tables.
// const { pageItems, page, setPage, totalPages, reset } = usePagination(items, 8);
export function usePagination(items, pageSize = 8) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const current = Math.min(page, totalPages);

  const pageItems = useMemo(
    () => items.slice((current - 1) * pageSize, current * pageSize),
    [items, current, pageSize]
  );

  return { page: current, setPage, totalPages, pageItems, reset: () => setPage(1) };
}
