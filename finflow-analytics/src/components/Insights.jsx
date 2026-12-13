import { useContext } from 'react'
import { AppContext } from './AppContext'

function Insights() {
  const { transactions } = useContext(AppContext)

  const spendingByCategory = transactions.reduce((totals, transaction) => {
    if (transaction.type !== 'expense') return totals

    const category = transaction.category || 'Other'
    totals[category] = (totals[category] || 0) + transaction.amount
    return totals
  }, {})

  const topSpendingCategory = Object.entries(spendingByCategory).reduce(
    (topCategory, categoryEntry) =>
      !topCategory || categoryEntry[1] > topCategory[1]
        ? categoryEntry
        : topCategory,
    null
  )

  return (
    <div className="insights" id="insights">
      <section className="summary-grid">
        <div className="summary-card summary-card-expenses">
          <div className="summary-top">
            <span className="summary-label">Top Spending Category</span>
            <span className="summary-icon expense">−</span>
          </div>

          <h2>{topSpendingCategory ? topSpendingCategory[0] : 'No expenses'}</h2>
          <p>
            {topSpendingCategory
              ? `₹${topSpendingCategory[1].toLocaleString('en-IN')}`
              : '₹0'}
          </p>
        </div>
      </section>
    </div>
  )
}

export default Insights
