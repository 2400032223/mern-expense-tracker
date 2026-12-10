function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value)
}

function SummaryCards({ balance, income, expense }) {
  const cards = [
    { label: 'Total balance', value: balance, icon: '↗', tone: 'balance' },
    { label: 'Income', value: income, icon: '↓', tone: 'income' },
    { label: 'Expense', value: expense, icon: '↑', tone: 'expense' },
  ]

  return (
    <section className="summary-grid" aria-label="Transaction summary">
      {cards.map((card) => (
        <article className={`summary-card ${card.tone}`} key={card.label}>
          <div className="summary-topline">
            <span>{card.label}</span>
            <span className="summary-icon" aria-hidden="true">{card.icon}</span>
          </div>
          <p className="summary-value">{formatCurrency(card.value)}</p>
          <p className="summary-caption">
            {card.tone === 'balance' ? 'Available balance' : `Total ${card.label.toLowerCase()}`}
          </p>
        </article>
      ))}
    </section>
  )
}

export default SummaryCards
