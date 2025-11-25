import { savings as initialSavings } from "../../data/data";
import { iconsImgs, personsImgs } from "../../utils/images";
import "./Savings.css";
import { useState } from 'react';

const Savings = () => {
    const [items, setItems] = useState(initialSavings);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ title: '', saving_amount: '', date_taken: '' });

        const openModal = () => {
                const today = new Date();
                const dd = String(today.getDate()).padStart(2, '0');
                const mm = String(today.getMonth() + 1).padStart(2, '0');
                const yy = String(today.getFullYear()).slice(-2);
                const formatted = `${dd}/${mm}/${yy}`;
                setForm({ title: '', saving_amount: '', date_taken: formatted });
                setShowModal(true);
        };
    const closeModal = () => setShowModal(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    // numeric sanitizer for amounts
    const handleNumberChange = (e) => {
        const raw = e.target.value;
        let sanitized = raw.replace(/[^0-9.]/g, '');
        const parts = sanitized.split('.');
        if (parts.length > 1) sanitized = parts[0] + '.' + parts.slice(1).join('');
        if (sanitized.includes('.')) {
            const [intPart, decPart] = sanitized.split('.');
            sanitized = intPart + '.' + decPart.slice(0, 2);
        }
        setForm({ ...form, saving_amount: sanitized });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newItem = {
            id: Date.now(),
            image: personsImgs.person_one,
            saving_amount: Number(form.saving_amount) || 0,
            title: form.title || 'New Saving',
            date_taken: form.date_taken || new Date().toLocaleDateString('en-GB'),
            amount_left: Number(form.saving_amount) || 0
        };
        setItems([newItem, ...items]);
        setForm({ title: '', saving_amount: '', date_taken: '' });
        closeModal();
    };

    return (
        <div className="subgrid-two-item grid-common grid-c6">
                <div className="grid-c-title">
                        <h3 className="grid-c-title-text">Savings</h3>
                        <button className="grid-c-title-icon" onClick={openModal}>
                                <img src={ iconsImgs.plus } />
                        </button>
                </div>
                <div className="grid-c6-content">
                        <div className="grid-items">
                                {
                                        items.map((saving) => (
                                                <div className="grid-item" key={ saving.id }>
                                                        <div className="grid-item-top">
                                                                <div className="grid-item-top-l">
                                                                        <div className="avatar img-fit-cover">
                                                                                <img src={ saving.image || personsImgs.person_one } />
                                                                        </div>
                                                                        <p className="text text-silver-v1">{ saving.title }</p>
                                                                </div>
                                                                <div className="grid-item-top-r">
                                                                        <span className="text-silver-v1">$ { saving.saving_amount }</span>
                                                                </div>
                                                        </div>
                                                        <div className="grid-item-bottom">
                                                                <div className="grid-item-badges">
                                                                        <span className="grid-item-badge">Date taken { saving.date_taken }</span>
                                                                        <span className="grid-item-badge">Amount left $ { saving.amount_left }</span>
                                                                </div>
                                                                <div className="grid-item-progress">
                                                                        <div className="grid-item-fill"></div>
                                                                </div>
                                                        </div>
                                                </div>
                                        ))
                                }
                        </div>
                </div>

                {showModal && (
                    <div className="savings-modal">
                        <div className="savings-modal-backdrop" onClick={closeModal} />
                        <div className="savings-modal-content" role="dialog" aria-modal="true">
                            <button className="modal-close" onClick={closeModal} aria-label="Close">×</button>
                            <h3>Add Saving</h3>
                            <form onSubmit={handleSubmit} className="savings-form">
                                <label>Title
                                    <input name="title" value={form.title} onChange={handleChange} required />
                                </label>
                                <label>Amount
                                    <input name="saving_amount" type="text" inputMode="decimal" value={form.saving_amount} onChange={handleNumberChange} placeholder="0.00" required />
                                </label>
                                <label>Date taken
                                    <input name="date_taken" value={form.date_taken} onChange={handleChange} placeholder="DD/MM/YY" />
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

export default Savings
