import React, { useState } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { Menu } from 'lucide-react'
import './App.css'
import NavBar from './Components/NavBar/NavBar'
import SideBar from './Components/SideBar/SideBar'
import Home from './Components/Home/Home'
import Orders from './Components/Orders/Orders'
import Analasis from './Components/Analasis/Analasis'

const routeToPage = {
  '/': 'الصفحة الرئيسية',
  '/orders': 'الطلبات',
  '/analytics': 'التحليلات',
  '/settings': 'الإعدادات',
};

function AppContent() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const activePage = routeToPage[location.pathname] || 'الصفحة الرئيسية';

  return (
   <div className="relative h-screen w-full overflow-hidden bg-transparent flex flex-row">
      <div className="flex-1 flex flex-col min-w-0 h-full">
        <header className="flex items-center border-b border-gray-100 flex-none bg-transparent">
          <button
            className="lg:hidden p-4 text-[#212121]"
            onClick={() => setOpen(true)}
          >
            <Menu size={26} />
          </button>
          <div className="flex-1">
            <NavBar pageTitle={activePage} />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto overflow-x-hidden p-4 lg:p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/analytics" element={<Analasis />} />
          </Routes>
        </main>
      </div>
      <aside
        className={`
          fixed top-0 right-0 h-full z-50 transition-transform duration-300
          lg:relative lg:translate-x-0 flex-none
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <SideBar
          activePage={activePage}
          setActivePage={() => setOpen(false)}
        />
      </aside>
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-[40] lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  )
}

export default App