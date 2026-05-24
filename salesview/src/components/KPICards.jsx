import { formatCurrency, formatChangePercent } from '../utils/formatters';

function ChangeBadge({ value }) {
  const isPositive = value > 0;
  const isNegative = value < 0;
  const className = isPositive ? 'change positive' : isNegative ? 'change negative' : 'change neutral';

  return (
    <span className={className}>
      {isPositive && '↑ '}
      {isNegative && '↓ '}
      {formatChangePercent(value)}
    </span>
  );
}

function KPICard({ icon, title, value, change, children }) {
  return (
    <article className="kpi-card">
      <span className="kpi-icon" aria-hidden="true">{icon}</span>
      <div className="kpi-content">
        <p className="kpi-label">{title}</p>
        <p className="kpi-value">{value}</p>
        {change !== undefined && <ChangeBadge value={change} />}
        {children}
      </div>
    </article>
  );
}

export default function KPICards({ kpis, goalData }) {
  return (
    <section className="kpi-grid">
      <KPICard
        icon="💰"
        title="Ventas totales del mes"
        value={formatCurrency(kpis.totalSales)}
        change={kpis.salesChange}
      />
      <KPICard
        icon="🛒"
        title="Número de transacciones"
        value={kpis.transactionCount.toLocaleString('en-US')}
        change={kpis.transactionsChange}
      />
      <KPICard
        icon="📊"
        title="Ticket promedio"
        value={formatCurrency(kpis.avgTicket)}
        change={kpis.ticketChange}
      />
      <KPICard
        icon="🎯"
        title="Meta del mes"
        value={`${goalData.progressPercent}% de ${formatCurrency(goalData.meta)}`}
      >
        <div className="goal-progress">
          <div
            className="goal-progress-bar"
            style={{ width: `${Math.min(goalData.progressPercent, 100)}%` }}
          />
        </div>
      </KPICard>
    </section>
  );
}
