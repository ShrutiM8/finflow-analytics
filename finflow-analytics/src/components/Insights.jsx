import { useContext } from 'react'
import { AppContext } from './AppContext'

function Insights() {
  const { transactions, income, expenses } = useContext(AppContext)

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

  const savingsRate = income === 0
    ? 0
    : Math.round(((income - expenses) / income) * 100)

  const topCategoryContribution = topSpendingCategory && expenses > 0
    ? Math.round((topSpendingCategory[1] / expenses) * 100)
    : 0

  return (
    <div className="insights" id="insights">
      <div className="insights-cards">
        <div className="insights-card">
          <span className="insights-card-icon" aria-hidden="true">−</span>
          <div className="insights-card-content">
            <h2>Top Spending Category</h2>
            <p>
              {topSpendingCategory
                ? `${topSpendingCategory[0]} — ₹${topSpendingCategory[1].toLocaleString('en-IN')}`
                : 'No expenses — ₹0'}
            </p>
          </div>
        </div>

        <div className="insights-card insights-card-savings">
          <span className="insights-card-icon savings" aria-hidden="true">=</span>
          <div className="insights-card-content">
            <h2>Savings Rate</h2>
            <p>You're saving {savingsRate}% of your income</p>
          </div>
        </div>

        <div className="insights-card">
          <span className="insights-card-icon" aria-hidden="true">%</span>
          <div className="insights-card-content">
            <h2>Top Spending Category Contribution</h2>
            <p>
              {topSpendingCategory
                ? `${topSpendingCategory[0]} is ${topCategoryContribution}% of your total expenses`
                : 'No expenses'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Insights
