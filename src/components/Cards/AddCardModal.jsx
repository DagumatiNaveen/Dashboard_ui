import React from "react";
import "./Cards.css";

// eslint-disable-next-line react/prop-types
const AddCardModal = ({ onClose, onSubmit, initial = { balance: '', last4: '', expiry: '' } }) => {
  const [form, setForm] = React.useState(initial);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      balance: Number(form.balance) || 0,
      last4: form.last4 || String(Math.floor(1000 + Math.random() * 9000)),
      expiry: form.expiry || '12/24'
    });
  };

  return (
    <div className="cards-modal">
      <div className="cards-modal-backdrop" onClick={onClose} />
      <div className="cards-modal-content" role="dialog" aria-modal="true">
        <button className="modal-close" onClick={onClose} aria-label="Close">×</button>
        <h3>Add Card</h3>
        <form className="cards-form" onSubmit={handleSubmit}>
          <label>Balance
            <input name="balance" value={form.balance} onChange={handleChange} placeholder="e.g. 5000" />
          </label>
          <label>Last 4 digits
            <input name="last4" value={form.last4} onChange={handleChange} placeholder="1234" maxLength={4} />
          </label>
          <label>Expiry
            <input name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM/YY" />
          </label>
          <div className="form-actions">
            <button type="button" onClick={onClose}>Cancel</button>
            <button type="submit">Add Card</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddCardModal;
