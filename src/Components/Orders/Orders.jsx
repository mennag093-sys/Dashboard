import React from 'react'
import { SquarePlus, ChevronDown, Search } from 'lucide-react'

const Orders = ({ apiData }) => {
  const ordersList = apiData?.orders || Array(13).fill({
    id: "#5021",
    customer: "محمد علي",
    date: "2026-03-02",
    rep: "أحمد ياسين",
    status: "قيد التحضير",
    payment: "كاش"
  });

  return (
    <div className="p-6 font-alexandria text-[#212121]" dir="rtl">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-8">

        <div className="flex w-full lg:w-auto">
          <button className="flex items-center justify-between gap-20 px-4 py-2 border-2 border-[#3333334D] rounded-lg text-[#212121] bg-transparent hover:bg-gray-50 transition-colors w-full lg:w-auto">
            <span className='text-[14px]'>إضافة طلب جديد</span>
            <SquarePlus 
              size={34} 
              className="fill-[#3333334D] text-white"
              
            />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto">
          
          <button className="flex items-center justify-between gap-6 px-3 py-2 border border-[#3333334D] rounded-lg text-[#212121] font-medium bg-transparent text-sm hover:bg-gray-50 w-full sm:w-auto">
            <span>نوع الدفع</span>
            <ChevronDown size={18} className='text-[#33333399]' strokeWidth={3}/>
          </button>

          <button className="flex items-center justify-between gap-6 px-3 py-2 border border-[#3333334D] rounded-lg text-[#212121] font-medium bg-transparent text-sm hover:bg-gray-50 w-full sm:w-auto">
            <span>التاريخ</span>
            <ChevronDown size={18} className='text-[#33333399]' strokeWidth={3}/>
          </button>

          <button className="flex items-center justify-between gap-6 px-3 py-2 border border-[#3333334D] rounded-lg text-[#212121] font-medium bg-transparent text-sm hover:bg-gray-50 w-full sm:w-auto">
            <span>حالة الطلب</span>
            <ChevronDown size={18} className='text-[#33333399]' strokeWidth={3}/>
          </button>

          <div className="relative w-full sm:w-[300px] border border-[#3333334D] bg-transparent rounded-lg overflow-hidden">
            <input 
              type="search" 
              placeholder="البحث" 
              className="w-full py-2 pr-4 pl-10 text-right text-[#212121] placeholder-[#212121] opacity-80 bg-transparent focus:outline-none font-medium text-sm"
            />
            <Search className="absolute left-3 top-2.5 text-[#33333399]" size={18} strokeWidth={3} />
          </div>

        </div>
      </div>
      <div className="w-full overflow-x-auto">
        <table className="w-full text-right border-separate border-spacing-0">
          <thead>
            <tr className="bg-[#C0E0C2] text-[#212121] text-sm text-center border-y-2 border-[#3333334D]">
              <th className="py-4 px-4 border-y-2 border-[#3333334D]">رقم الطلب</th>
              <th className="py-4 px-4 border-y-2 border-[#3333334D]">اسم العميل</th>
              <th className="py-4 px-4 border-y-2 border-[#3333334D]">تاريخ الطلب</th>
              <th className="py-4 px-4 border-y-2 border-[#3333334D]">المندوب المسؤول</th>
              <th className="py-4 px-4 border-y-2 border-[#3333334D]">الحالة</th>
              <th className="py-4 px-4 border-y-2 border-[#3333334D]">نوع الدفع</th>
              <th className="py-4 px-4 border-y-2 border-[#3333334D]">
                <div className="flex items-center justify-center gap-2">
                  <button className="w-24 text-center border border-[#3333334D] p-2 rounded-2xl text-[10px]">عرض التفاصيل</button>
                  <button className="w-24 text-center border border-[#3333334D] p-2 rounded-2xl text-[10px]">تتبع الطلب</button>
                  <button className="w-24 text-center border border-[#3333334D] p-2 rounded-2xl bg-[#E53935] text-white text-[10px]">إلغاء الطلب</button>
                </div>
              </th>
            </tr>
          </thead>

          <tbody className="text-[#212121]">
            {ordersList.map((order, index) => (
              <tr key={index} className="hover:bg-black/5 transition-colors group text-center">
                <td className="py-4 px-4 border-b-2 border-[#3333334D]">{index + 1}</td>
                <td className="py-4 px-4 border-b-2 border-[#3333334D]">{order.customer}</td>
                <td className="py-4 px-4 border-b-2 border-[#3333334D]">{order.date}</td>
                <td className="py-4 px-4 border-b-2 border-[#3333334D]">{order.rep}</td>
                <td className="py-4 px-4 border-b-2 border-[#3333334D]">
                  <span className="text-[#212121]">{order.status}</span>
                </td>
                <td className="py-4 px-4 border-b-2 border-[#3333334D]">{order.payment}</td>
                <td className="py-4 px-4 border-b-2 border-[#3333334D]">
                  <div className="flex items-center justify-center gap-2">
                    <button className="w-24 text-center border border-[#3333334D] p-2 rounded-2xl text-[10px]">عرض التفاصيل</button>
                    <button className="w-24 text-center border border-[#3333334D] p-2 rounded-2xl text-[10px]">تتبع الطلب</button>
                    <button className="w-24 text-center border border-[#3333334D] p-2 rounded-2xl bg-[#E53935] text-white text-[10px]">إلغاء الطلب</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  )
}

export default Orders