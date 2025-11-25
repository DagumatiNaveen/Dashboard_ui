import './App.css';
import Sidebar from './layout/Sidebar/Sidebar';
import Content from './layout/Content/Content';
import Budget from './components/Budget/Budget';
import Subscriptions from './components/Subscriptions/Subscriptions';

import { Routes, Route, Navigate } from 'react-router-dom';

function App() {
  return (
    <div className='app'>
      <Sidebar />
      <div className='app-content'>
        <Routes>
          <Route path='/' element={<Content />} />
          <Route path='/budget' element={<Budget />} />
          <Route path='/subscriptions' element={<Subscriptions />} />
        
          <Route path='*' element={<Navigate to='/' replace />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
