/* eslint-disable prettier/prettier */
import { HashRouter, Route, Routes, Navigate } from 'react-router-dom'
import Index from './modules/Index'
import TakeOrders from './modules/take-orders'
import Login from './login'

function App() {
  return (
    <div>
      <HashRouter>
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/orders" element={<TakeOrders />} />
          <Route path="/form" element={<TakeOrders />} />
          <Route path="/dashboard" element={<Index />} />
          {/* Add a catch-all route for unknown paths */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </div>
  )
}

export default App