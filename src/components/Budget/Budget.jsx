import "./Budget.css";
import { iconsImgs } from "../../utils/images";
import { budget as initialBudget } from "../../data/data";
import { useState } from 'react';

const Budget = () => {
    const [items, setItems] = useState(initialBudget);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ title: '', type: '', amount: '' });

    const openModal = () => setShowModal(true);
    const closeModal = () => setShowModal(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    // allow only numbers and at most one decimal point (e.g. 1234.56)
    const handleNumberChange = (e) => {
        const raw = e.target.value;
        // remove any character that is not a digit or dot
        let sanitized = raw.replace(/[^0-9.]/g, '');
        // if more than one dot, keep first and remove the rest
        const parts = sanitized.split('.');
        if (parts.length > 1) {
            sanitized = parts[0] + '.' + parts.slice(1).join('');
        }
        // optional: limit to two decimal places
        if (sanitized.includes('.')) {
            const [intPart, decPart] = sanitized.split('.');
            sanitized = intPart + '.' + decPart.slice(0, 2);
        }
        setForm({ ...form, amount: sanitized });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newItem = {
            id: Date.now(),
            title: form.title || 'New Budget',
            type: form.type || null,
            amount: Number(form.amount) || 0
        };
        setItems([newItem, ...items]);
        setForm({ title: '', type: '', amount: '' });
        closeModal();
    };

    return (
    <div className="grid-two-item grid-common grid-c4">
        <div className="grid-c-title">
            <h3 className="grid-c-title-text">Budget</h3>
            <button className="grid-c-title-icon" onClick={openModal}>
                <img src={ iconsImgs.plus } />
            </button>
        </div>
        <div className="grid-c-top text-silver-v1">
            <h2 className="lg-value">Cash</h2>
            <span className="lg-value">$ 100,000</span>
        </div>
        <div className="grid-c4-content bg-jet">
            <div className="grid-items">
                                {
                                        items.map((budget) => (
                                                <div className="grid-item" key = { budget.id }>
                                                        <div className="grid-item-l">
                                                                <div className="icon">
                                                                        <img src={ iconsImgs.check } />
                                                                </div>
                                                                <p className="text text-silver-v1">{ budget.title } <span>{ budget.type }</span></p>
                                                        </div>
                                                        <div className="grid-item-r">
                                                                <span className="text-silver-v1">$ { budget.amount }</span>
                                                        </div>
                                                </div>
                                        ))
                                }
            </div>
        </div>
                {showModal && (
                    <div className="budget-modal">
                        <div className="budget-modal-backdrop" onClick={closeModal} />
                        <div className="budget-modal-content" role="dialog" aria-modal="true">
                            <button className="modal-close" onClick={closeModal} aria-label="Close">×</button>
                            <h3>Add Budget</h3>
                            <form onSubmit={handleSubmit} className="budget-form">
                                <label>Title
                                    <input name="title" value={form.title} onChange={handleChange} required />
                                </label>
                                <label>Type
                                    <input name="type" value={form.type} onChange={handleChange} />
                                </label>
                                <label>Amount
                                    <input
                                        name="amount"
                                        type="text"
                                        
                                        value={form.amount}
                                        onChange={handleNumberChange}
                                       
                                        required
                                    />
                                </label>
                                <div className="form-actions">
                                    <button type="button" onClick={closeModal}>Cancel</button>
                                    <button type="submit">Add</button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}
    </div>
  )
}

export default Budget
