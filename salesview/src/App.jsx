import { useMemo, useState } from 'react';
import salesData from '../data/sales.json';
import teamData from '../data/team.json';
import configData from '../data/config.json';
import Header from './components/Header';
import PeriodFilter from './components/PeriodFilter';
import KPICards from './components/KPICards';
import SalesTable from './components/SalesTable';
import CategoryBreakdown from './components/CategoryBreakdown';
import {
  getPeriodRange,
  getPreviousPeriodRange,
  getCurrentMonthRange,
  filterByDate,
  aggregatePeriod,
  comparePeriods,
  aggregateBySeller,
  aggregateByCategory,
  goalProgress,
  getReferenceDate,
} from './utils/salesMetrics';
import './App.css';

export default function App() {
  const [periodPreset, setPeriodPreset] = useState('month');
  const [sortColumn, setSortColumn] = useState('totalSales');
  const [sortDirection, setSortDirection] = useState('desc');

  const referenceDate = getReferenceDate();

  const metrics = useMemo(() => {
    const periodRange = getPeriodRange(periodPreset, referenceDate);
    const previousRange = getPreviousPeriodRange(periodRange.start, periodRange.end);

    const currentTx = filterByDate(salesData, periodRange.start, periodRange.end);
    const previousTx = filterByDate(salesData, previousRange.start, previousRange.end);

    const current = aggregatePeriod(currentTx);
    const previous = aggregatePeriod(previousTx);

    const monthRange = getCurrentMonthRange(referenceDate);
    const monthTx = filterByDate(salesData, monthRange.start, monthRange.end);
    const monthTotal = aggregatePeriod(monthTx).totalSales;

    return {
      periodRange,
      kpis: {
        totalSales: current.totalSales,
        transactionCount: current.transactionCount,
        avgTicket: current.avgTicket,
        salesChange: comparePeriods(current.totalSales, previous.totalSales),
        transactionsChange: comparePeriods(current.transactionCount, previous.transactionCount),
        ticketChange: comparePeriods(current.avgTicket, previous.avgTicket),
      },
      goalData: {
        meta: configData.meta_mensual,
        progressPercent: goalProgress(monthTotal, configData.meta_mensual),
        monthTotal,
      },
      sellers: aggregateBySeller(currentTx, teamData, previousTx),
      categories: aggregateByCategory(currentTx),
      totals: current,
    };
  }, [periodPreset, referenceDate]);

  function handleSort(column, direction) {
    setSortColumn(column);
    setSortDirection(direction);
  }

  return (
    <div className="app">
      <Header teamName={configData.nombre_equipo} />
      <main className="dashboard">
        <PeriodFilter
          activePreset={periodPreset}
          periodRange={metrics.periodRange}
          onChange={setPeriodPreset}
        />
        <KPICards kpis={metrics.kpis} goalData={metrics.goalData} />
        <div className="dashboard-main">
          <SalesTable
            sellers={metrics.sellers}
            totals={metrics.totals}
            sortColumn={sortColumn}
            sortDirection={sortDirection}
            onSort={handleSort}
          />
          <CategoryBreakdown categories={metrics.categories} />
        </div>
      </main>
    </div>
  );
}
