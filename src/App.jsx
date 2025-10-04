import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import Balance from './components/Balance'
import TransactionList from './components/TransactionList'
import AddTransaction from './components/AddTransaction'

const LOCAL_KEY = 'expense_tracker_transactions'

export default function App() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const raw = localStorage.getItem(LOCAL_KEY)
      return raw ? JSON.parse(raw) : []
    } catch (e) {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(transactions))
  }, [transactions])

  function addTransaction(tx) {
    setTransactions((t) => [tx, ...t])
  }

  function deleteTransaction(id) {
    setTransactions((t) => t.filter((x) => x.id !== id))
  }

  return (
    <div className="app-container">
      <div className="card">
        <Header />
        <Balance transactions={transactions} />
        <TransactionList transactions={transactions} onDelete={deleteTransaction} />
        <AddTransaction onAdd={addTransaction} />
      </div>
    </div>
  )
}
