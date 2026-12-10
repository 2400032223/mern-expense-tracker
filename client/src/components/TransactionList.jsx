function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(value)
}

function formatDate(value) {
  if (!value) return 'No date'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'No date'
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date)
}

function TransactionList({
  transactions,
  loading,
  categoryFilter,
  onEdit,
  onDelete,
  deletingId,
}) {
  if (loading) {
    return (
      <div className="list-status" role="status">
        <span className="spinner" />
        Loading transactions...
      </div>
    )
  }

  const visibleTransactions = transactions.filter(
    (transaction) => categoryFilter === 'all' || transaction.category === categoryFilter,
  )

  if (visibleTransactions.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-icon" aria-hidden="true">⌁</span>
        <h3>{transactions.length ? 'No transactions in this category' : 'A fresh start'}</h3>
        <p>{transactions.length ? 'Try another category to see more activity.' : 'Add your first transaction to see it here.'}</p>
      </div>
    )
  }

  return (
    <div className="transaction-list">
      {visibleTransactions.map((transaction) => (
        <article className="transaction-row" key={transaction._id}>
          <div className={`transaction-type-icon ${transaction.type}`} aria-hidden="true">
            {transaction.type === 'income' ? '↙' : '↗'}
          </div>
          <div className="transaction-info">
            <h3>{transaction.title}</h3>
            <p>{transaction.category}<span className="meta-separator">·</span>{formatDate(transaction.date)}</p>
          </div>
          {transaction.notes && <p className="transaction-notes">{transaction.notes}</p>}
          <p className={`transaction-amount ${transaction.type}`}>
            {transaction.type === 'income' ? '+' : '−'}{formatCurrency(transaction.amount)}
          </p>
          <div className="row-actions">
            <button type="button" className="icon-button" onClick={() => onEdit(transaction)} aria-label={`Edit ${transaction.title}`} title="Edit">
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m13.7 3.3 3 3M3 17l3.7-.8L17 5.9 14.1 3 3.8 13.3 3 17Z" /></svg>
            </button>
            <button
              type="button"
              className="icon-button delete-button"
              onClick={() => onDelete(transaction)}
              disabled={deletingId === transaction._id}
              aria-label={`Delete ${transaction.title}`}
              title="Delete"
            >
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 6h11M8 6V4h4v2m2.5 0-.6 10H6.1L5.5 6m3 3v4m3-4v4" /></svg>
            </button>
          </div>
        </article>
      ))}
    </div>
  )
}

export default TransactionList
