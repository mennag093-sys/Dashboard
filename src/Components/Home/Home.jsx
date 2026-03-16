import React from 'react'
import userImg from '../../assets/People.png'
import timeImg from '../../assets/Stopwatch.png'
import moneyImg from '../../assets/Dollar Bag.png'
import orderImg from '../../assets/French Fries.png'
import CityStatsCard from '../CityStatsCard/CityStatsCard'
import RevenueChart from '../RevenueChart/RevenueChart'
import OrdersStatusChart from '../OrdersStatusChart/OrdersStatusChart'
import { Calendar, User, ChevronDown, Search } from 'lucide-react'
import BranchOrdersChart from '../BranchOrdersChart/BranchOrdersChart'

const Home = ({ apiData }) => {
  const stats = [
    { id: 1, title: "المندوبين الجدد", value: apiData?.newReps || "12", unit: "فرد", img: userImg },
    { id: 2, title: "المستخدمين الجدد", value: apiData?.newUsers || "12", unit: "فرد", img: userImg },
    { id: 3, title: "متوسط زمن التوصيل", value: apiData?.avgTime || "30", unit: "Min", img: timeImg },
    { id: 4, title: "إجمالي الإيرادات", value: apiData?.revenue || "10000", unit: "ج", img: moneyImg },
    { id: 5, title: "طلبات اليوم", value: apiData?.todayOrders || "1030", unit: "", img: orderImg },
  ];

  const repsList = apiData?.reps || [
    { name: "أحمد محمد", region: "القاهرة", info: "نشط" },
    { name: "سارة محمود", region: "الإسكندرية", info: "في انتظار طلب" },
    { name: "ياسين علي", region: "الجيزة", info: "مشغول" },
    { name: "منى حسن", region: "طنطا", info: "نشط" },
    { name: "خالد وليد", region: "المنصورة", info: "أوفلاين" },
  ];

  return (
    <div className="p-4 sm:p-6 font-alexandria">
      <div className="flex flex-wrap flex-row-reverse gap-4 justify-center mb-12">
        {stats.map((item) => (
          <div 
            key={item.id}
            className={`w-full sm:w-52 md:w-56 p-4 sm:p-6 rounded-2xl shadow-sm border border-[#3333331A] 
              ${item.id % 2 !== 0 ? 'bg-[#C0E0C2]' : 'bg-[#E5ECF6]'}`}
          >
            <h2 className="text-center text-[#33333399] font-bold text-sm mb-3 sm:mb-4">
              {item.title}
            </h2>
            <div className="flex items-center justify-center flex-row-reverse gap-4 sm:gap-8">
              <div className={`flex items-baseline gap-1 ${item.id === 3 ? 'flex-row' : 'flex-row-reverse'}`}>
                <span className="text-lg sm:text-xl font-medium text-[#33333399]">{item.value}</span>
                <span className="text-sm sm:text-base font-bold text-[#33333399]">{item.unit}</span>
              </div>
              <img src={item.img} alt="" className="w-8 h-8 sm:w-10 sm:h-10 object-contain" />
            </div>
          </div>
        ))}
      </div>
      <div className="flex flex-col lg:flex-row-reverse gap-6 lg:gap-12 w-full mb-12">
        <div className="flex-none w-full lg:w-[350px]">
          <CityStatsCard />
        </div>
        <div className="flex-1 w-full">
          <RevenueChart />
        </div>
      </div>
      <div className="flex flex-col md:flex-row-reverse gap-6 mb-12 w-full">
        <div className="md:flex-[0.6] w-full md:w-auto flex">
          <div className="w-full rounded-3xl p-4 flex h-full">
            <div className="w-full h-full">
              <OrdersStatusChart />
            </div>
          </div>
        </div>
        <div
          className="md:flex-[1.4] w-full rounded-3xl shadow-sm overflow-x-auto border border-[#3333334D]"
          dir="rtl"
        >
          <table className="w-full text-center border-collapse min-w-[300px]">
            <thead>
              <tr className="bg-[#C0E0C2] text-[#212121]">
                <th className="py-2 px-4  border-l border-b border-[#3333334D] text-sm">اسم المندوب</th>
                <th className="py-2 px-4  border-l border-b border-[#3333334D] text-sm">المنطقة</th>
                <th className="py-2 px-4  border-b border-[#3333334D] text-sm">بياناته</th>
              </tr>
            </thead>
            <tbody>
              {repsList.map((rep, index) => (
                <tr key={index} className="hover:bg-black/5 transition-colors group">
                  <td className="py-3 px-2 text-[#3333334D] font-medium border-l border-b border-[#3333334D] text-sm">
                    <div className="flex items-center justify-between">
                      <span>{rep.name}</span>
                      <User size={20} 
                       strokeWidth={3} 
                      className="text-[#3333334D] group-hover:text-[#2E7D32] transition-colors" />
                    </div>
                  </td>
                  <td className="py-3 px-2 text-[#3333334D] font-medium border-l border-b border-[#3333334D] text-sm">{rep.region}</td>
                  <td className="py-3 px-2 text-[#3333334D] cursor-pointer border-b border-[#3333334D] text-sm">
                    <div className="flex items-center justify-between">
                      <span>{rep.info}</span>
                      <Calendar size={20}
                       strokeWidth={3}  />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
      <div className="flex flex-col md:flex-row-reverse gap-6 mb-4 w-full">
        <div className="w-full md:w-[45%] flex-none self-stretch">
          <div className="h-full w-full">
            <BranchOrdersChart />
          </div>
        </div>
        <div className="w-full md:w-[55%] flex-none font-alexandria" dir="rtl">
          <div className="flex flex-col md:flex-row items-start justify-between mb-4 gap-3">
            <h2 className="text-lg font-bold text-[#212121]">أهم الطلبات الجارية</h2>
            <div className="flex flex-1 items-center gap-2 w-full md:w-auto">
              <button className="flex items-center gap-2 px-3 py-1 border border-[#3333334D] rounded text-sm font-medium text-[#212121]">
                حالة الطلب <ChevronDown size={16} />
              </button>
              <div className="relative w-full max-w-xs border border-[#3333334D] bg-transparent rounded overflow-hidden">
                <input
                  type="search"
                  placeholder="البحث"
                  className="w-full py-1.5 pr-3 pl-9 text-right text-[#212121] bg-transparent focus:outline-none text-sm font-medium"
                />
                <Search className="absolute left-2 top-2 text-[#33333399]" size={16} />
              </div>
            </div>
          </div>
          <div className="w-full h-full overflow-x-auto rounded-2xl">
            <table className="w-full text-right border-collapse text-sm mt-3 border-x-2 border-[#3333331A] min-w-[300px]">
              <thead>
                <tr className="bg-[#C0E0C2] text-[#212121] text-center border-2 border-[#3333334D]">
                  <th className="py-2 px-3 font-bold">رقم الطلب</th>
                  <th className="py-2 px-3 font-bold">اسم العميل</th>
                  <th className="py-2 px-3 font-bold">الحالة</th>
                  <th className="py-2 px-3 font-bold">الوقت المتبقي</th>
                  <th className="py-2 px-3 font-bold">المندوب المسؤول</th>
                </tr>
              </thead>
              <tbody>
                {[1, 2, 3, 4, 5, 6].map((order, index) => (
                  <tr key={index} className="hover:bg-black/5 transition-colors text-center border-b-2 border-[#3333334D]">
                    <td className="py-3 px-2">{index + 1}</td>
                    <td className="py-3 px-2">محمد علي</td>
                    <td className="py-3 px-2">قيد التحضير</td>
                    <td className="py-3 px-2">15 دقيقة</td>
                    <td className="py-3 px-2">أحمد ياسين</td>
                    
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

    </div>
  )
}

export default Home