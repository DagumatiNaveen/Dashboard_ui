
import { subscriptions as initialSubscriptions } from "../../data/data"
import { iconsImgs } from "../../utils/images"
import "./Subscriptions.css";
import { useState } from 'react';


const Subscriptions = () => {
    const [items, setItems] = useState(initialSubscriptions);
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ title: '', due_date: '', amount: '' });

    const openModal = () => {
        const today = new Date();
        const dd = String(today.getDate()).padStart(2, '0');
        const mm = String(today.getMonth() + 1).padStart(2, '0');
        const yy = String(today.getFullYear()).slice(-2);
        const formatted = `${dd}/${mm}/${yy}`;
        setForm({ title: '', due_date: formatted, amount: '' });
        setShowModal(true);
    };
    const closeModal = () => setShowModal(false);

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
    const handleNumberChange = (e) => {
        const raw = e.target.value;
        let sanitized = raw.replace(/[^0-9.]/g, '');
        const parts = sanitized.split('.');
        if (parts.length > 1) sanitized = parts[0] + '.' + parts.slice(1).join('');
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
            title: form.title || 'New Subscription',
            due_date: form.due_date || '',
            amount: Number(form.amount) || 0
        };
        setItems([newItem, ...items]);
        setForm({ title: '', due_date: '', amount: '' });
        closeModal();
    };

    const openSubscription = (subscription) => {
        // placeholder: later navigate to detail page if route exists
        console.log('Open subscription', subscription);
    }

    return (
        <div className="subgrid-two-item grid-common grid-c5">
                <div className="grid-c-title">
                        <h3 className="grid-c-title-text">Subscriptions</h3>
                        <button className="grid-c-title-icon" onClick={openModal}>
                                <img src={ iconsImgs.plus } alt="add" />
                        </button>
                </div>
                <div className="grid-c5-content">
                        <div className="grid-items">
                                {
                                        items.map((subscription) => (
                                                <div
                                                    className="grid-item clickable"
                                                    key={subscription.id}
                                                    role="button"
                                                    tabIndex={0}
                                                    onClick={() => openSubscription(subscription)}
                                                    onKeyDown={(e) => { if (e.key === 'Enter') openSubscription(subscription); }}
                                                    aria-label={`Open subscription ${subscription.title}`}
                                                >
                                                        <div className="grid-item-l">
                                                                <div className="icon">
                                                                        <img src={ iconsImgs.alert } alt="" />
                                                                </div>
                                                                <p className="text text-silver-v1">{ subscription.title } <span>due { subscription.due_date }</span></p>
                                                        </div>
                                                        <div className="grid-item-r">
                                                                <span className="text-silver-v1">$ { subscription.amount }</span>
                                                        </div>
                                                </div>
                                        ))
                                }
                        </div>
                </div>

                {showModal && (
                    <div className="subscriptions-modal">
                        <div className="subscriptions-modal-backdrop" onClick={closeModal} />
                        <div className="subscriptions-modal-content" role="dialog" aria-modal="true">
                            <button className="modal-close" onClick={closeModal} aria-label="Close">×</button>
                            <h3>Add Subscription</h3>
                            <form onSubmit={handleSubmit} className="subscriptions-form">
                                <label>Title
                                    <input name="title" value={form.title} onChange={handleChange} required />
                                </label>
                                <label>Due date
                                    <input name="due_date" value={form.due_date} onChange={handleChange} placeholder="DD/MM/YY" />
                                </label>
                                <label>Amount
                                    <input name="amount" type="text" inputMode="decimal" value={form.amount} onChange={handleNumberChange} placeholder="0.00" required />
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

export default Subscriptions
