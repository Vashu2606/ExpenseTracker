import React from 'react'
import { formatINR } from '../utils/format'

export default function Balance({ transactions }) {
  const amounts = transactions.map((t) => Number(t.amount))
  const income = amounts.filter((a) => a > 0).reduce((s, v) => s + v, 0)
  const expenses = amounts.filter((a) => a < 0).reduce((s, v) => s + v, 0)
  const total = income + expenses

  return (
    <div className="balance">
      <div className="current">
        <div>
          <h2 className="balance-title">Current Balance</h2>
          <div className="balance-sub">Updated just now</div>
        </div>
        <div className="amount">{formatINR(total)}</div>
      </div>

      <div className="income-expense">
        <div className="card-small">
          <small>Income</small>
          <div className="green">{formatINR(income)}</div>
        </div>
        <div className="card-small">
          <small>Expenses</small>
          <div className="red">{formatINR(Math.abs(expenses))}</div>
        </div>
      </div>
    </div>
  )
}
