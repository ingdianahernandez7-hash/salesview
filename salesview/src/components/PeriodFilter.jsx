import { formatPeriodRange } from '../utils/formatters';

const PRESETS = [
  { id: '7d', label: 'Últimos 7 días' },
  { id: 'month', label: 'Este mes' },
  { id: '3m', label: 'Últimos 3 meses' },
];

export default function PeriodFilter({ activePreset, periodRange, onChange }) {
  return (
    <section className="period-filter">
      <div className="period-buttons">
        {PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className={`period-btn ${activePreset === preset.id ? 'period-btn--active' : ''}`}
            onClick={() => onChange(preset.id)}
          >
            {preset.label}
          </button>
        ))}
      </div>
      <p className="period-label">
        Mostrando datos de: {formatPeriodRange(periodRange.start, periodRange.end)}
      </p>
    </section>
  );
}
