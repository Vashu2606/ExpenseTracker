import React, { useState } from 'react'

function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8)
}

export default function AddTransaction({ onAdd }) {
  const [description, setDescription] = useState('')
  const [amount, setAmount] = useState('')

  function submit(e) {
    e.preventDefault()
    if (!description.trim() || !amount) return
    const tx = {
      id: uid(),
      description: description.trim(),
      amount: Number(amount),
      date: new Date().toLocaleString()
    }
    onAdd(tx)
    setDescription('')
    setAmount('')
  }

  return (
    <form className="add-tx" onSubmit={submit}>
      <h3>Add Transaction</h3>
      <div className="form-row">
        <label>Description</label>
        <input value={description} onChange={(e) => setDescription(e.target.value)} placeholder="e.g., Coffee" />
      </div>
      <div className="form-row">
        <label>Amount</label>
        <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="Positive for income, negative for expense" />
      </div>
      <div className="form-actions">
        <button className="btn-primary" type="submit">Add</button>
      </div>
    </form>
  )
}
