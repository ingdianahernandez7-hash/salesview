import { formatCurrency } from '../utils/formatters';

export default function CategoryBreakdown({ categories }) {
  const leader = categories[0];

  return (
    <section className="category-section card">
      <h2 className="section-title">Ventas por categoría</h2>
      <ul className="category-list">
        {categories.map((cat) => (
          <li key={cat.categoria} className="category-item">
            <div className="category-header">
              <span className="category-name">{cat.categoria}</span>
              <span className="category-amount">{formatCurrency(cat.amount)}</span>
            </div>
            <div className="category-bar-track">
              <div
                className="category-bar-fill"
                style={{
                  width: `${cat.percent}%`,
                  backgroundColor: cat.color,
                }}
              />
            </div>
            <span className="category-percent">{cat.percent}% del total</span>
          </li>
        ))}
      </ul>
      {leader && (
        <p className="category-leader">
          Categoría líder: <strong>{leader.categoria}</strong> con{' '}
          <strong>{leader.percent}%</strong>
        </p>
      )}
    </section>
  );
}
