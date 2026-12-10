import { useState } from 'react'

const emptyForm = {
  title: '',
  amount: '',
  type: 'expense',
  category: '',
  date: '',
  notes: '',
}

function getDateInputValue(date) {
  if (!date) return ''
  const parsedDate = new Date(date)
  if (Number.isNaN(parsedDate.getTime())) return ''
  const localDate = new Date(parsedDate.getTime() - parsedDate.getTimezoneOffset() * 60000)
  return localDate.toISOString().slice(0, 10)
}

function getInitialForm(transaction) {
  if (!transaction) return emptyForm
  return {
    title: transaction.title ?? '',
    amount: String(transaction.amount ?? ''),
    type: transaction.type ?? 'expense',
    category: transaction.category ?? '',
    date: getDateInputValue(transaction.date),
    notes: transaction.notes ?? '',
  }
}

function TransactionForm({ transaction, onSubmit, submitting }) {
  const [form, setForm] = useState(() => getInitialForm(transaction))
  const [validationError, setValidationError] = useState('')

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
    setValidationError('')
  }

  async function submitForm(event) {
    event.preventDefault()
    const title = form.title.trim()
    const category = form.category.trim()
    const amount = Number(form.amount)

    if (!title) return setValidationError('Enter a title for this transaction.')
    if (!form.amount || !Number.isFinite(amount) || amount <= 0) {
      return setValidationError('Enter an amount greater than zero.')
    }
    if (form.type !== 'income' && form.type !== 'expense') {
      return setValidationError('Choose income or expense.')
    }
    if (!category) return setValidationError('Enter a category.')
    if (form.date && Number.isNaN(Date.parse(form.date))) {
      return setValidationError('Enter a valid date.')
    }

    const payload = {
      title,
      amount,
      type: form.type,
      category,
      notes: form.notes,
    }
    if (form.date) payload.date = new Date(`${form.date}T00:00:00`).toISOString()

    await onSubmit(payload)
  }

  return (
    <form className="transaction-form" onSubmit={submitForm} noValidate>
      <label className="field">
        <span>What was it for?</span>
        <input
          name="title"
          value={form.title}
          onChange={updateField}
          placeholder="e.g. Weekly groceries"
          required
        />
      </label>

      <div className="form-row">
        <label className="field">
          <span>Amount</span>
          <div className="amount-input">
            <span aria-hidden="true">₹</span>
            <input
              name="amount"
              type="number"
              min="0.01"
              step="any"
              value={form.amount}
              onChange={updateField}
              placeholder="0.00"
              required
            />
          </div>
        </label>
        <label className="field">
          <span>Category</span>
          <input
            name="category"
            list="category-suggestions"
            value={form.category}
            onChange={updateField}
            placeholder="e.g. Food"
            required
          />
          <datalist id="category-suggestions">
            {['Food', 'Salary', 'Utilities', 'Transport', 'Entertainment', 'Shopping', 'Other'].map(
              (category) => <option key={category} value={category} />,
            )}
          </datalist>
        </label>
      </div>

      <fieldset className="type-field">
        <legend>Type</legend>
        <div className="type-options">
          {['expense', 'income'].map((type) => (
            <label className={`type-option ${form.type === type ? 'selected' : ''}`} key={type}>
              <input
                type="radio"
                name="type"
                value={type}
                checked={form.type === type}
                onChange={updateField}
              />
              <span className={`type-dot ${type}`} />
              {type === 'income' ? 'Income' : 'Expense'}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="field">
        <span>Date <small>Optional</small></span>
        <input name="date" type="date" value={form.date} onChange={updateField} />
      </label>

      <label className="field">
        <span>Notes <small>Optional</small></span>
        <textarea
          name="notes"
          value={form.notes}
          onChange={updateField}
          placeholder="Add a note..."
          rows="3"
        />
      </label>

      {validationError && <p className="form-error" role="alert">{validationError}</p>}
      <button className="submit-button" type="submit" disabled={submitting}>
        {submitting ? 'Saving...' : transaction ? 'Save changes' : 'Add transaction'}
        {!submitting && <span aria-hidden="true">↗</span>}
      </button>
    </form>
  )
}

export default TransactionForm
