import { iconsImgs } from "../../utils/images";
import "./ContentTop.css";
import { useContext, useState, useRef, useEffect } from "react";
import { SidebarContext } from "../../context/sidebarContext";
import { useNavigate } from 'react-router-dom';
import { budget, subscriptions, transactions, savings } from '../../data/data';

const ContentTop = () => {
    const { toggleSidebar } = useContext(SidebarContext);
    const navigate = useNavigate();

    const [showSearch, setShowSearch] = useState(false);
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [noResults, setNoResults] = useState(false);
    const inputRef = useRef(null);
    const wrapperRef = useRef(null);

    useEffect(() => {
        if (showSearch && inputRef.current) inputRef.current.focus();
    }, [showSearch]);

    // close search when clicking outside or pressing Escape
    useEffect(() => {
        if (!showSearch) return;
        const onDocClick = (e) => {
            if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
                setShowSearch(false);
            }
        };
        const onKey = (e) => {
            if (e.key === 'Escape') setShowSearch(false);
        };
        document.addEventListener('click', onDocClick);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('click', onDocClick);
            document.removeEventListener('keydown', onKey);
        };
    }, [showSearch]);

    useEffect(() => {
        if (!query) return setResults([]);
        const q = query.toLowerCase();
        const found = [];
        // search budgets by title
        budget.forEach(b => {
            if (b.title && b.title.toLowerCase().includes(q)) found.push({ type: 'Budget', label: b.title, id: b.id });
        });
        // subscriptions
        subscriptions.forEach(s => {
            if (s.title && s.title.toLowerCase().includes(q)) found.push({ type: 'Subscription', label: s.title, id: s.id });
        });
        // transactions by name
        transactions.forEach(t => {
            if (t.name && t.name.toLowerCase().includes(q)) found.push({ type: 'Transaction', label: t.name, id: t.id });
        });
        // savings by title
        savings.forEach(sv => {
            if (sv.title && sv.title.toLowerCase().includes(q)) found.push({ type: 'Saving', label: sv.title, id: sv.id });
        });
        setResults(found.slice(0, 8));
        setNoResults(found.length === 0);
    }, [query]);

    const onResultClick = (item) => {
        setShowSearch(false);
        setQuery('');
        setResults([]);
        // navigate to a route depending on type
        if (item.type === 'Subscription') navigate('/subscriptions');
        else if (item.type === 'Budget') navigate('/budget');
        else navigate('/');
    };

    const onInputKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            if (results && results.length > 0) {
                onResultClick(results[0]);
            } else {
                // show a temporary no-results indicator
                setNoResults(true);
                setTimeout(() => setNoResults(false), 1500);
            }
        }
    };
  return (
    <div className="main-content-top">
        <div className="content-top-left">
            <button type="button" className="sidebar-toggler" onClick={() => toggleSidebar() }>
                <img src={ iconsImgs.menu } alt="" />
            </button>
            <h3 className="content-top-title">Home</h3>
        </div>
                <div className="content-top-btns">
                        <div className="search-wrapper" ref={wrapperRef}>
                            <button type="button" className="search-btn content-top-btn" onClick={() => setShowSearch(s => !s)} aria-label="Search">
                                    <img src={ iconsImgs.search } alt="" />
                            </button>
                            {showSearch && (
                                <div className="search-pop">
                                    <input ref={inputRef} className="search-input" value={query} onChange={e => setQuery(e.target.value)} onKeyDown={onInputKeyDown} placeholder="Search..." />
                                    {noResults && <div className="search-noresults">No matches</div>}
                                    {results.length > 0 && (
                                        <ul className="search-results">
                                            {results.map(r => (
                                                <li key={r.type + r.id} className="search-item" onClick={() => onResultClick(r)}>
                                                    <strong>{r.type}</strong>: {r.label}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            )}
                        </div>
            <button className="notification-btn content-top-btn">
                <img src={ iconsImgs.bell } />
                <span className="notification-btn-dot"></span>
            </button>
        </div>
    </div>
  )
}

export default ContentTop
