import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const OrdersStatusChart = ({ title = "نسبة الطلبات", chartData }) => {
  const [isSmall, setIsSmall] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsSmall(window.innerWidth < 480);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const defaultData = [
    { name: 'قيد التحضير', value: 40, color: '#FF954D' },
    { name: 'مكتمل', value: 32, color: '#1B5E20' },
    { name: 'في الطريق', value: 20, color: '#FFC107' },
    { name: 'ملغي', value: 8, color: '#C8E6C9' },
  ];

  const data = chartData || defaultData;

  return (
    <div
      className="w-full bg-[#EEF3F8] p-3 rounded-2xl shadow-sm font-alexandria"
      style={{ maxHeight: isSmall ? 'none' : '220px', overflow: isSmall ? 'visible' : 'hidden' }}
      dir="rtl"
    >
      <h3 className="text-sm font-bold text-[#212121] mb-2 pr-1">{title}</h3>

      <div className={`flex ${isSmall ? 'flex-col items-center' : 'flex-row items-center justify-between'} gap-2`}>

        {/* الليجند */}
        <div className={`${isSmall ? 'w-full grid grid-cols-2 gap-x-4 gap-y-2 px-2' : 'w-1/2 space-y-4 pr-4'}`}>
          {data.map((item, index) => (
            <div key={index} className="flex items-center gap-1.5">
              <div
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-[10px] font-bold text-[#212121] min-w-[60px]">{item.name}</span>
              <span className="text-xs font-black text-gray-400">{item.value}%</span>
            </div>
          ))}
        </div>

        {/* الرسمة */}
        <div className={`${isSmall ? 'w-full' : 'w-1/2'} h-[130px]`}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={35}
                outerRadius={50}
                paddingAngle={4}
                dataKey="value"
                startAngle={90}
                endAngle={450}
                stroke="none"
                cornerRadius={4}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default OrdersStatusChart;