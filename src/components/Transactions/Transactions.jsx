import "./Transactions.css";
import { transactions as initialTransactions } from "../../data/data";
import { iconsImgs } from "../../utils/images";
import { useState } from "react";
import AddTransactionModal from './AddTransactionModal';

const Transactions = () => {
  const [items, setItems] = useState(initialTransactions);
  const [showModal, setShowModal] = useState(false);

  const handleAdd = (data) => {
    const id = Date.now();
    const newTx = { id, name: data.name, date: data.date, amount: data.amount, image: iconsImgs.plus };
    setItems(prev => [newTx, ...prev]);
  };

  return (
    <div className="grid-one-item grid-common grid-c2">
        <div className="grid-c-title">
            <h3 className="grid-c-title-text">All Transactions</h3>
            <button className="grid-c-title-icon" onClick={() => setShowModal(true)}>
                <img src={ iconsImgs.plus } />
            </button>
        </div>

        <div className="grid-content">
            <div className="grid-items">
                {
                    items.map((transaction) => (
                        <div className="grid-item" key = { transaction.id }>
                            <div className="grid-item-l">
                                <div className="avatar img-fit-cover">
                                    <img src={ transaction.image } alt="" />
                                </div>
                                <p className="text">{ transaction.name } <span>{ transaction.date }</span></p>
                            </div>
                            <div className="grid-item-r">
                                <span className="text-scarlet">$ { transaction.amount }</span>
                            </div>
                        </div>
                    ))
                }
            </div>
        </div>

        {showModal && (
          <AddTransactionModal
            onClose={() => setShowModal(false)}
            onSubmit={(data) => { handleAdd(data); setShowModal(false); }}
          />
        )}
    </div>
  )
}

export default Transactions
