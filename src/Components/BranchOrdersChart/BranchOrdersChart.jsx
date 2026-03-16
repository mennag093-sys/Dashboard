import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const BranchOrdersChart = () => {
  const data = [
    { name: 'القاهرة', value: 20 },
    { name: 'الاسكندرية', value: 32 },
    { name: 'المنصورة', value: 39 },
    { name: '6 اكتوبر', value: 21 },
  ];

  return (
    <div
      className="
        w-full
        bg-[#C0E0C2]
        p-4 sm:p-6 lg:p-8
        rounded-3xl
        font-alexandria
        flex flex-col
        min-h-[320px] sm:min-h-[350px] lg:min-h-[400px]
      "
      dir="rtl"
    >
      <h3 className="text-lg sm:text-xl font-bold text-[#212121] mb-4 sm:mb-6 text-right pr-2 sm:pr-4">
        توزيع الطلبات بحسب الفرع
      </h3>
      <div className="w-full h-[250px] sm:h-[280px] lg:h-[320px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 20 }}>
            
            <XAxis 
              dataKey="name" 
              axisLine={{ stroke: '#212121', strokeWidth: 1 }} 
              tickLine={false} 
              tick={{ fill: '#212121', fontSize: 13, fontWeight: 'bold' }}
              dy={15} 
            />
            
            <YAxis 
              orientation="left" 
              axisLine={{ stroke: '#212121', strokeWidth: 1.5 }} 
              tickLine={false} 
              tick={{ fill: '#212121', fontSize: 14 }}
              tickFormatter={(value) => (value === 0 ? "" : `${value}%`)}
              domain={[0, 45]}
              dx={-28} 
              ticks={[10, 20, 30, 40]} 
            />

            <Tooltip cursor={{ fill: 'transparent' }} />

            <Bar 
              dataKey="value" 
              barSize={22} 
              radius={[20, 20, 20, 20]}
            >
              {data.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill="#FF954D" 
                  style={{ transform: 'translateY(-8px)' }} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BranchOrdersChart;