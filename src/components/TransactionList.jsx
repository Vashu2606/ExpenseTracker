import React from 'react'
import { formatINR } from '../utils/format'

export default function TransactionList({ transactions, onDelete }) {
  return (
    <div className="transactions">
      <h3>Recent Transactions</h3>
      <ul>
        {transactions.length === 0 && <li className="empty">No transactions yet</li>}
        {transactions.map((t) => (
          <li key={t.id} className={t.amount < 0 ? 'tx negative' : 'tx positive'}>
            <div>
              <strong>{t.description}</strong>
              <div className="tx-date">{new Date(t.date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</div>
            </div>
            <div className="tx-right">
              <div className="tx-amount">{Number(t.amount) < 0 ? '-' : '+'}{formatINR(Math.abs(Number(t.amount)))}</div>
              <button className="btn-delete" onClick={() => onDelete(t.id)} title="Remove transaction">✕</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}