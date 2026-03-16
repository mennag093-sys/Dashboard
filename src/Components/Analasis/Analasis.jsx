import React from 'react'
import {SquarePlus, ChevronDown, Search} from 'lucide-react'
import CityStatsCard from '../CityStatsCard/CityStatsCard'
import RevenueChart from '../RevenueChart/RevenueChart'
import OrdersStatusChart from '../OrdersStatusChart/OrdersStatusChart'
import BranchOrdersChart from '../BranchOrdersChart/BranchOrdersChart'
import Avarge from '../Avarge/Avarge'

const Analasis = () => {
  return (
    <div className="p-4 bg-transparent min-h-screen font-alexandria" dir="rtl">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-10">

        <div className="w-full lg:w-auto">
          <button className="flex items-center justify-between gap-20 px-4 py-2 border-2 border-[#3333334D] rounded-lg text-[#212121] bg-transparent hover:bg-gray-50 transition-colors w-full lg:w-auto">
            <span className='text-[14px] text-[#212121]'>إضافة تاريخ محدد</span>
            <SquarePlus 
              size={28}
              className="fill-[#3333334D] text-white"
           
            />
          </button>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 w-full lg:w-auto">

          <button className="flex items-center justify-between gap-6 px-3 py-2 border border-[#3333334D] rounded-lg text-[#212121] font-medium bg-transparent text-sm hover:bg-gray-50 w-full sm:w-auto">
            <span>اليوم</span>
            <ChevronDown size={18} className='text-[#33333399]' strokeWidth={3}/>
          </button>

          <button className="flex items-center justify-between gap-6 px-3 py-2 border border-[#3333334D] rounded-lg text-[#212121] font-medium bg-transparent text-sm hover:bg-gray-50 w-full sm:w-auto">
            <span>اسبوع</span>
            <ChevronDown size={18} className='text-[#33333399]' strokeWidth={3}/>
          </button>

          <button className="flex items-center justify-between gap-6 px-3 py-2 border border-[#3333334D] rounded-lg text-[#212121] font-medium bg-transparent text-sm hover:bg-gray-50 w-full sm:w-auto">
            <span>شهر</span>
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
      <div className="flex flex-col lg:flex-row-reverse gap-6 lg:gap-12 w-full mb-12">

        <div className="flex-1 w-full">
          <RevenueChart />
        </div>

        <div className="w-full lg:w-[350px]">
          <CityStatsCard />
        </div>

      </div>
      <h2 className='text-right font-bold text-[#212121] text-[26px] sm:text-[30px] mt-12 mb-6'>
        توزيع الطلبات بحسب الفروع
      </h2>

      <div className="flex flex-col lg:flex-row items-stretch gap-6 w-full">
        <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
          <OrdersStatusChart title="القاهرة" />
          <OrdersStatusChart title="الإسكندرية" />
          <OrdersStatusChart title="المنصورة" />
          <OrdersStatusChart title="طنطا" />
        </div>
        <div className="w-full lg:flex-1 px-2 flex flex-col">
          <div className="w-full min-h-[300px] lg:min-h-[400px]">
            <BranchOrdersChart />
          </div>
        </div>

      </div>
      <h2 className='text-right font-bold text-[#212121] text-[26px] sm:text-[32px] mt-12 mb-4'>
        متوسط زمن التوصيل خلال ايام الاسبوع
      </h2>

      <div className="w-full">
        <Avarge />
      </div>

    </div>
  )
}

export default Analasis