import { useMemo } from 'react';
import { formatCurrency, formatChangePercent } from '../utils/formatters';
import { getInitials } from '../utils/salesMetrics';

const COLUMNS = [
  { key: 'nombre', label: 'Vendedor', sortable: false },
  { key: 'totalSales', label: 'Ventas totales', sortable: true },
  { key: 'transactionCount', label: 'Transacciones', sortable: true },
  { key: 'avgTicket', label: 'Ticket promedio', sortable: true },
  { key: 'changePercent', label: 'vs. Mes anterior', sortable: true },
  { key: 'sharePercent', label: 'Barra de progreso', sortable: true },
];

function SortIcon({ active, direction }) {
  if (!active) return <span className="sort-icon sort-icon--idle">↕</span>;
  return (
    <span className="sort-icon">{direction === 'asc' ? '▲' : '▼'}</span>
  );
}

export default function SalesTable({
  sellers,
  totals,
  sortColumn,
  sortDirection,
  onSort,
}) {
  const topSellerName = useMemo(() => {
    if (sellers.length === 0) return null;
    return [...sellers].sort((a, b) => b.totalSales - a.totalSales)[0].nombre;
  }, [sellers]);

  const sortedSellers = useMemo(() => {
    const sorted = [...sellers];
    sorted.sort((a, b) => {
      const aVal = a[sortColumn];
      const bVal = b[sortColumn];
      if (typeof aVal === 'string') {
        return sortDirection === 'asc'
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
    });
    return sorted;
  }, [sellers, sortColumn, sortDirection]);

  function handleSort(key) {
    const col = COLUMNS.find((c) => c.key === key);
    if (!col?.sortable) return;

    if (sortColumn === key) {
      onSort(key, sortDirection === 'desc' ? 'asc' : 'desc');
    } else {
      onSort(key, 'desc');
    }
  }

  return (
    <section className="sales-table-section card">
      <h2 className="section-title">Ventas por vendedor</h2>
      <div className="table-wrapper">
        <table className="sales-table">
          <thead>
            <tr>
              {COLUMNS.map((col) => (
                <th
                  key={col.key}
                  className={col.sortable ? 'sortable' : ''}
                  onClick={() => handleSort(col.key)}
                >
                  <span>{col.label}</span>
                  {col.sortable && (
                    <SortIcon
                      active={sortColumn === col.key}
                      direction={sortDirection}
                    />
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedSellers.map((seller) => {
              const isTop = seller.nombre === topSellerName && seller.totalSales > 0;
              const changeClass =
                seller.changePercent > 0
                  ? 'positive'
                  : seller.changePercent < 0
                    ? 'negative'
                    : 'neutral';

              return (
                <tr key={seller.nombre}>
                  <td>
                    <div className="seller-cell">
                      <span
                        className="avatar"
                        style={{ backgroundColor: seller.color }}
                      >
                        {getInitials(seller.nombre)}
                      </span>
                      <span className="seller-name">
                        {seller.nombre}
                        {isTop && <span className="trophy" aria-label="Mejor vendedor"> 🏆</span>}
                      </span>
                    </div>
                  </td>
                  <td className="amount">{formatCurrency(seller.totalSales)}</td>
                  <td>{seller.transactionCount}</td>
                  <td className="amount">{formatCurrency(seller.avgTicket)}</td>
                  <td className={changeClass}>
                    {seller.changePercent > 0 && '↑ '}
                    {seller.changePercent < 0 && '↓ '}
                    {formatChangePercent(seller.changePercent)}
                  </td>
                  <td>
                    <div className="share-bar">
                      <div
                        className="share-bar-fill"
                        style={{ width: `${seller.sharePercent}%` }}
                      />
                    </div>
                    <span className="share-label">{seller.sharePercent.toFixed(1)}%</span>
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="totals-row">
              <td><strong>Total equipo</strong></td>
              <td className="amount"><strong>{formatCurrency(totals.totalSales)}</strong></td>
              <td><strong>{totals.transactionCount}</strong></td>
              <td className="amount"><strong>{formatCurrency(totals.avgTicket)}</strong></td>
              <td>—</td>
              <td><strong>100%</strong></td>
            </tr>
          </tfoot>
        </table>
      </div>
    </section>
  );
}
