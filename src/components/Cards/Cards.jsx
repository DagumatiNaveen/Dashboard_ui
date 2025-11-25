import { iconsImgs } from "../../utils/images";
import "./Cards.css";
import { useState } from 'react';
import AddCardModal from './AddCardModal';

const Cards = () => {
    const [cards, setCards] = useState([
        { id: 1, balance: 22000, last4: '1234', expiry: '12/22' }
    ]);
    const [showModal, setShowModal] = useState(false);

    const handleAdd = (data) => {
        const id = Date.now();
        const newCard = { id, balance: data.balance, last4: data.last4, expiry: data.expiry };
        setCards(prev => [...prev, newCard]);
    };

    const totalBalance = cards.reduce((s, c) => s + (Number(c.balance) || 0), 0);
    const formatCurrency = (n) => n.toLocaleString(undefined, { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

    return (
        <div className="grid-one-item grid-common grid-c1">
                <div className="grid-c-title">
                        <h3 className="grid-c-title-text">Cards</h3>
                        <button className="grid-c-title-icon" onClick={() => setShowModal(true)}>
                                <img src={ iconsImgs.plus } />
                        </button>
                </div>
                <div className="grid-c1-content">
                        <p>Balance</p>
                        <div className="lg-value">{formatCurrency(totalBalance)}</div>

                        <div className="card-list">
                            {cards.map(card => (
                                <div key={card.id} className="card-item">
                                    <div className="card-number">
                                        <span className="card-pin-hidden">**** **** **** </span>
                                        <span className="card-last4">{card.last4}</span>
                                        <div className="card-expiry text text-silver-v1">Expires {card.expiry}</div>
                                    </div>
                                    <div className="card-balance text-sm">{formatCurrency(Number(card.balance) || 0)}</div>
                                </div>
                            ))}
                        </div>
                </div>

                {showModal && (
                    <AddCardModal
                        onClose={() => setShowModal(false)}
                        onSubmit={(data) => { handleAdd(data); setShowModal(false); }}
                    />
                )}
        </div>
    )
}

export default Cards
