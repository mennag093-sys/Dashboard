import React from 'react'
import { User, Mail, LogOut, Search } from 'lucide-react'

const NavBar = ({ pageTitle = "الصفحة الرئيسية" }) => {
  return (
    <nav className="flex items-center justify-between px-4 sm:px-6 lg:px-10 py-4 lg:py-6 bg-transparent border-b-2 border-[#3333334D] w-full flex-row-reverse">
      <h1 className="text-l font-black text-[#212121] text-right" style={{ fontFamily: 'Alexandria' }}>
        {pageTitle}
      </h1>
     <div className="hidden sm:flex relative items-center justify-center flex-1 mx-4">
        <div className="relative w-full max-w-md border border-[#3333334D] bg-transparent rounded overflow-hidden">
       <input 
       type="search" 
       placeholder="البحث" 
       className="w-full py-1.5 pl-4 text-right text-[#212121] placeholder-[#212121] opacity-80 bg-transparent focus:outline-none transition-all font-medium"
       style={{ fontFamily: 'Alexandria' }}
       />
          <Search 
            className="absolute left-3 top-2 text-[#33333399]" 
            size={18} 
            strokeWidth={3} 
          />
        </div>
      </div>
      <div className="flex items-center gap-6 flex-row-reverse">
        <User className="text-gray-600 cursor-pointer hover:text-red-600 transition-colors" size={24} strokeWidth={4} />
        <Mail className="text-gray-600 cursor-pointer hover:text-red-600 transition-colors" size={24} strokeWidth={4} />
        <LogOut 
          className="text-gray-600 cursor-pointer hover:text-red-600 transition-colors transform scale-x-[-1]" 
          size={24} 
          strokeWidth={4} 
        />
      </div>

    </nav>
  )
}

export default NavBar