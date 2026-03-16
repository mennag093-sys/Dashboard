import React from 'react'
import { Link } from 'react-router-dom'
import delivary from '../../assets/Person on scooter delivering pizza (1).png'
import { House, ShoppingCart, ChartColumnDecreasing, Settings } from 'lucide-react'

const SideBar = ({ activePage, setActivePage }) => {

  const menuItems = [
    { id: 'الصفحة الرئيسية', path: '/', icon: House },
    { id: 'الطلبات', path: '/orders', icon: ShoppingCart },
    { id: 'التحليلات', path: '/analytics', icon: ChartColumnDecreasing },
    { id: 'الإعدادات', path: '/settings', icon: Settings },
  ];

  return (
    <div className="w-52 h-screen sticky top-0 flex flex-none flex-col items-center py-6 border-l border-gray-100 bg-[#3333334D]">

      <img src={delivary} alt='delivery' className="w-24 h-24 object-contain mb-2" />

      <h2
        className="text-xl font-bold text-[#FFEBEB] mb-6 text-center"
        style={{ fontFamily: "'Fruitz-Custom', sans-serif" }}
      >
        Delivery Home
      </h2>

      <h3 className="w-full px-4 text-center text-[#212121] text-lg font-bold mb-4 font-alexandria tracking-tighter">
        محتوى الموقع
      </h3>

      <div className="w-full px-3 flex flex-col gap-1">
        {menuItems.map((item) => (
          <Link
            key={item.id}
            to={item.path}
            onClick={() => setActivePage(item.id)}
            className={`flex flex-row-reverse items-center justify-start gap-3 w-full px-3 py-2.5 rounded-xl transition-all mt-2 text-[14px]
              ${activePage === item.id
                ? 'bg-[#E53935] text-white shadow-md'
                : 'text-[#212121] border border-[#3333334D] hover:bg-gray-100'}`}
          >
            <span className="font-medium flex-1 text-right">{item.id}</span>
            <item.icon
              size={18}
              strokeWidth={2.5}
              className={activePage === item.id ? "text-white" : "text-gray-500"}
            />
          </Link>
        ))}
      </div>
    </div>
  )
}

export default SideBar