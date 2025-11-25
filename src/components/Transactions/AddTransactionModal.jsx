import React from 'react';
import './Transactions.css';

const AddTransactionModal = ({ onClose, onSubmit, initial = { name: '', date: '', amount: '' } }) => {
  // default date formatted as YY/MM/DD to match existing data format (e.g. 23/12/04)
  const today = new Date();
  const defaultDate = `${String(today.getFullYear()).slice(2)}/${String(today.getMonth() + 1).padStart(2, '0')}/${String(today.getDate()).padStart(2, '0')}`;
  const [form, setForm] = React.useState({ ...initial, date: initial.date || defaultDate });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name: form.name || 'Unnamed', date: form.date || new Date().toLocaleDateString(), amount: Number(form.amount) || 0 });
  };

  return (
    <div className="tx-modal">
      <div className="tx-modal-backdrop" onClick={onClose} />
      <div className="tx-modal-content" role="dialog" aria-modal="true">
        <button className="tx-modal-close" onClick={onClose} aria-label="Close">×</button>
        <h3>Add Transaction</h3>
        <form className="tx-form" onSubmit={handleSubmit}>
          <label>Name
            <input name="name" value={form.name} onChange={handleChange} placeholder="e.g. John Doe" />
          </label>
          <label>Date
            <input name="date" value={form.date} onChange={handleChange} placeholder="DD/MM/YY" />
          </label>
          <label>Amount
            <input name="amount" value={form.amount} onChange={handleChange} placeholder="e.g. 1200" type="number" />
          </label>
          <div className="tx-actions">
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit">Add</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTransactionModal;
