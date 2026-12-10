import { useCallback, useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import SummaryCards from './components/SummaryCards.jsx'
import TransactionForm from './components/TransactionForm.jsx'
import TransactionList from './components/TransactionList.jsx'
import './App.css'

const API_URL = 'http://localhost:5000/api/transactions'

function getErrorMessage(error) {
  return error.response?.data?.error || error.message || 'Something went wrong. Please try again.'
}

function App() {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [error, setError] = useState('')
  const [editingTransaction, setEditingTransaction] = useState(null)
  const [categoryFilter, setCategoryFilter] = useState('all')

  const loadTransactions = useCallback(async () => {
    try {
      const { data } = await axios.get(API_URL)
      setTransactions(data)
    } catch (requestError) {
      setError(`Couldn't load transactions: ${getErrorMessage(requestError)}`)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    let active = true
    axios.get(API_URL)
      .then(({ data }) => {
        if (active) setTransactions(data)
      })
      .catch((requestError) => {
        if (active) setError(`Couldn't load transactions: ${getErrorMessage(requestError)}`)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  const totals = useMemo(() => {
    const income = transactions
      .filter((transaction) => transaction.type === 'income')
      .reduce((sum, transaction) => sum + transaction.amount, 0)
    const expense = transactions
      .filter((transaction) => transaction.type === 'expense')
      .reduce((sum, transaction) => sum + transaction.amount, 0)

    return { income, expense, balance: income - expense }
  }, [transactions])

  async function handleSave(payload) {
    setSaving(true)
    setError('')
    try {
      if (editingTransaction) {
        await axios.put(`${API_URL}/${editingTransaction._id}`, payload)
      } else {
        await axios.post(API_URL, payload)
      }
      setEditingTransaction(null)
      setLoading(true)
      await loadTransactions()
    } catch (requestError) {
      setError(`Couldn't save transaction: ${getErrorMessage(requestError)}`)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete(transaction) {
    if (!window.confirm(`Delete "${transaction.title}"? This can't be undone.`)) return

    setDeletingId(transaction._id)
    setError('')
    try {
      await axios.delete(`${API_URL}/${transaction._id}`)
      if (editingTransaction?._id === transaction._id) setEditingTransaction(null)
      setLoading(true)
      await loadTransactions()
    } catch (requestError) {
      setError(`Couldn't delete transaction: ${getErrorMessage(requestError)}`)
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Pocket home">
          <span className="brand-mark" aria-hidden="true">$</span>
          <span>Pocket<span className="brand-light">wise</span></span>
        </a>
        <span className="topbar-note">Your money, in focus</span>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow">PERSONAL FINANCE</p>
          <h1>Your finances, <span>at a glance.</span></h1>
          <p className="welcome-copy">Keep track of what comes in and what goes out.</p>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <span className="art-sun" />
          <span className="art-hill art-hill-back" />
          <span className="art-hill art-hill-front" />
        </div>
      </section>

      <SummaryCards balance={totals.balance} income={totals.income} expense={totals.expense} />

      {error && (
        <div className="error-banner" role="alert">
          <span>{error}</span>
            <button
              type="button"
              className="text-button"
              onClick={() => {
                setError('')
                setLoading(true)
                loadTransactions()
              }}
            >
              Try again
            </button>
        </div>
      )}

      <div className="workspace">
        <section className="panel form-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{editingTransaction ? 'UPDATE DETAILS' : 'NEW ENTRY'}</p>
              <h2>{editingTransaction ? 'Edit transaction' : 'Add a transaction'}</h2>
            </div>
            {editingTransaction && (
              <button type="button" className="text-button" onClick={() => setEditingTransaction(null)}>
                Cancel
              </button>
            )}
          </div>
          <TransactionForm
            key={editingTransaction?._id ?? 'new'}
            transaction={editingTransaction}
            onSubmit={handleSave}
            submitting={saving}
          />
        </section>

        <section className="panel transactions-panel">
          <div className="section-heading list-heading">
            <div>
              <p className="eyebrow">YOUR ACTIVITY</p>
              <h2>Transactions <span className="count-pill">{transactions.length}</span></h2>
            </div>
            <label className="filter-control">
              <span className="sr-only">Filter by category</span>
              <select value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)}>
                <option value="all">All categories</option>
                {[...new Set(transactions.map((transaction) => transaction.category))]
                  .sort((a, b) => a.localeCompare(b))
                  .map((category) => <option key={category} value={category}>{category}</option>)}
              </select>
            </label>
          </div>
          <TransactionList
            transactions={transactions}
            loading={loading}
            categoryFilter={categoryFilter}
            onEdit={setEditingTransaction}
            onDelete={handleDelete}
            deletingId={deletingId}
          />
        </section>
      </div>
      <footer className="footer">A little more clarity, every day.</footer>
    </main>
  )
}

export default App
