import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from './Button';

// columns: [{ key, header, render?(row), className? }]
export default function Table({ columns, rows, onRowClick, pageSize = 10, empty, rowKey = 'id' }) {
  const [page, setPage] = useState(1);
  const pages = Math.max(1, Math.ceil(rows.length / pageSize));

  useEffect(() => {
    if (page > pages) setPage(pages);
  }, [pages, page]);

  // filter বদলালে প্রথম পাতায় ফিরে যায়
  useEffect(() => {
    setPage(1);
  }, [rows.length]);

  if (rows.length === 0) return empty || null;

  const start = (page - 1) * pageSize;
  const slice = rows.slice(start, start + pageSize);

  return (
    <>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              {columns.map((c) => (
                <th key={c.key} className={c.className}>
                  {c.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {slice.map((row) => (
              <tr
                key={row[rowKey]}
                className={onRowClick ? 'clickable' : ''}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
              >
                {columns.map((c) => (
                  <td key={c.key} className={c.className}>
                    {c.render ? c.render(row) : row[c.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length > pageSize && (
        <div className="pagination">
          <span>
            Showing {start + 1}–{Math.min(start + pageSize, rows.length)} of {rows.length}
          </span>
          <div className="row">
            <Button variant="secondary" size="sm" iconOnly onClick={() => setPage(page - 1)} disabled={page === 1} aria-label="Previous page">
              <ChevronLeft size={16} />
            </Button>
            <span>
              Page {page} of {pages}
            </span>
            <Button variant="secondary" size="sm" iconOnly onClick={() => setPage(page + 1)} disabled={page === pages} aria-label="Next page">
              <ChevronRight size={16} />
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
