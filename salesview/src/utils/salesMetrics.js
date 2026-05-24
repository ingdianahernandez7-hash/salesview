const REFERENCE_DATE = new Date('2026-05-23');

export function getReferenceDate() {
  return REFERENCE_DATE;
}

function toDateOnly(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatDateISO(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getPeriodRange(preset, referenceDate = REFERENCE_DATE) {
  const end = new Date(referenceDate);
  let start;

  switch (preset) {
    case '7d':
      start = new Date(end);
      start.setDate(start.getDate() - 6);
      break;
    case '3m':
      start = new Date(end);
      start.setDate(start.getDate() - 89);
      break;
    case 'month':
    default:
      start = new Date(end.getFullYear(), end.getMonth(), 1);
      break;
  }

  return { start, end };
}

export function getCurrentMonthRange(referenceDate = REFERENCE_DATE) {
  const start = new Date(referenceDate.getFullYear(), referenceDate.getMonth(), 1);
  const end = new Date(referenceDate.getFullYear(), referenceDate.getMonth() + 1, 0);
  return { start, end };
}

export function getPreviousPeriodRange(start, end) {
  const msPerDay = 24 * 60 * 60 * 1000;
  const days = Math.round((end - start) / msPerDay) + 1;
  const prevEnd = new Date(start);
  prevEnd.setDate(prevEnd.getDate() - 1);
  const prevStart = new Date(prevEnd);
  prevStart.setDate(prevStart.getDate() - (days - 1));
  return { start: prevStart, end: prevEnd };
}

export function filterByDate(transactions, start, end) {
  const startStr = formatDateISO(start);
  const endStr = formatDateISO(end);
  return transactions.filter((tx) => tx.fecha >= startStr && tx.fecha <= endStr);
}

export function aggregatePeriod(transactions) {
  const totalSales = transactions.reduce((sum, tx) => sum + tx.monto, 0);
  const transactionCount = transactions.length;
  const avgTicket =
    transactionCount > 0
      ? Math.round((totalSales / transactionCount) * 100) / 100
      : 0;

  return { totalSales, transactionCount, avgTicket };
}

export function comparePeriods(current, previous) {
  if (previous === 0) {
    return current > 0 ? 100 : 0;
  }
  return Math.round(((current - previous) / previous) * 1000) / 10;
}

export function goalProgress(totalSales, meta) {
  if (meta === 0) return 0;
  return Math.round((totalSales / meta) * 1000) / 10;
}

export function aggregateBySeller(transactions, team, previousTransactions) {
  const totalSales = transactions.reduce((sum, tx) => sum + tx.monto, 0);

  return team.map((member) => {
    const sellerTxs = transactions.filter((tx) => tx.vendedor === member.nombre);
    const prevTxs = previousTransactions.filter((tx) => tx.vendedor === member.nombre);
    const sellerTotal = sellerTxs.reduce((sum, tx) => sum + tx.monto, 0);
    const prevTotal = prevTxs.reduce((sum, tx) => sum + tx.monto, 0);
    const count = sellerTxs.length;
    const avgTicket = count > 0 ? Math.round((sellerTotal / count) * 100) / 100 : 0;
    const sharePercent = totalSales > 0 ? (sellerTotal / totalSales) * 100 : 0;

    return {
      nombre: member.nombre,
      color: member.color,
      totalSales: sellerTotal,
      transactionCount: count,
      avgTicket,
      changePercent: comparePeriods(sellerTotal, prevTotal),
      sharePercent,
    };
  });
}

const CATEGORY_COLORS = {
  Electrónica: '#3B82F6',
  Ropa: '#8B5CF6',
  Hogar: '#F59E0B',
  Alimentos: '#10B981',
  Deportes: '#EF4444',
};

export function getCategoryColor(categoria) {
  return CATEGORY_COLORS[categoria] || '#64748B';
}

export function aggregateByCategory(transactions) {
  const totalSales = transactions.reduce((sum, tx) => sum + tx.monto, 0);
  const byCat = {};

  transactions.forEach((tx) => {
    if (!byCat[tx.categoria]) {
      byCat[tx.categoria] = 0;
    }
    byCat[tx.categoria] += tx.monto;
  });

  return Object.entries(byCat)
    .map(([categoria, amount]) => ({
      categoria,
      amount,
      percent: totalSales > 0 ? Math.round((amount / totalSales) * 1000) / 10 : 0,
      color: getCategoryColor(categoria),
    }))
    .sort((a, b) => b.amount - a.amount);
}

export function getInitials(nombre) {
  return nombre
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export { toDateOnly, formatDateISO };
