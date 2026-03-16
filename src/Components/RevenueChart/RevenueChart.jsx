import React, { useState, useEffect, useRef } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const RevenueChart = () => {
  const [view, setView] = useState('weekly');
  const [containerWidth, setContainerWidth] = useState(600);
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(entries => {
      for (let entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const isSmall = containerWidth < 480;
  const isMedium = containerWidth < 640;

  const dataMap = {
    weekly: [
      { name: 'الجمعة', current: 20, last: 10 },
      { name: 'السبت', current: 45, last: 40 },
      { name: 'الأحد', current: 25, last: 35 },
      { name: 'الاثنين', current: 60, last: 20 },
      { name: 'الثلاثاء', current: 40, last: 45 },
      { name: 'الأربعاء', current: 35, last: 50 },
      { name: 'الخميس', current: 65, last: 62 },
    ],
    monthly: [
      { name: 'يناير', current: 30, last: 20 },
      { name: 'فبراير', current: 40, last: 35 },
      { name: 'مارس', current: 55, last: 40 },
      { name: 'ابريل', current: 25, last: 30 },
      { name: 'مايو', current: 45, last: 50 },
      { name: 'يونيو', current: 60, last: 55 },
      { name: 'يوليو', current: 40, last: 45 },
      { name: 'أغسطس', current: 50, last: 35 },
      { name: 'سبتمبر', current: 30, last: 45 },
      { name: 'أكتوبر', current: 62, last: 25 },
      { name: 'نوفمبر', current: 40, last: 60 },
      { name: 'ديسمبر', current: 55, last: 40 },
    ],
    yearly: [
      { name: '2020', current: 20, last: 30 },
      { name: '2021', current: 35, last: 25 },
      { name: '2022', current: 45, last: 40 },
      { name: '2023', current: 30, last: 40 },
      { name: '2024', current: 50, last: 35 },
      { name: '2025', current: 45, last: 55 },
      { name: '2026', current: 62, last: 50 },
    ]
  };

  const data = dataMap[view];
  const isManyPoints = data.length > 8;

  return (
    <div
      ref={containerRef}
      style={{ fontFamily: 'Alexandria, sans-serif' }}
      className="w-full bg-[#E5ECF6] p-4 rounded-3xl flex flex-col"
      dir="rtl"
    >
      <div style={{
        display: 'flex',
        flexDirection: isSmall ? 'column' : 'row',
        alignItems: isSmall ? 'flex-start' : 'center',
        justifyContent: 'space-between',
        gap: 10,
        marginBottom: isSmall ? 12 : 20,
      }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {[
            { id: 'yearly', label: 'الإيرادات السنوية' },
            { id: 'monthly', label: 'الإيرادات الشهرية' },
            { id: 'weekly', label: 'الإيرادات الأسبوعية' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              style={{
                padding: isSmall ? '3px 8px' : '6px 14px',
                fontSize: isSmall ? 10 : 13,
                borderRadius: 8,
                border: view === item.id ? '1px solid #3333334D' : '1px solid transparent',
                background: 'transparent',
                color: '#212121',
                cursor: 'pointer',
                boxShadow: view === item.id ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {[
            { color: '#E53935', label: 'إيرادات الفترة الحالية' },
            { color: '#1B5E20', label: 'إيرادات الفترة الماضية' },
          ].map(item => (
            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <div style={{ width: 12, height: 12, borderRadius: '50%', background: item.color, flexShrink: 0 }} />
              <span style={{ fontSize: isSmall ? 9 : 12, color: '#555', fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
      <div style={{ width: '100%', height: isSmall ? 350 : isMedium ? 450 : 550 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{
              top: 10,
              right: 0,
              left: isSmall ? 30 : isMedium ? 35 : 40,
              bottom: isSmall ? 40 : 50,
            }}
          >
            <CartesianGrid horizontal={false} vertical={false} fill="#F7F9FB80" fillOpacity={1} />

            <XAxis
              dataKey="name"
              reversed={true}
              axisLine={false}
              tickLine={false}
              dy={isSmall ? 10 : 15}
              interval={isManyPoints && isSmall ? 1 : 0}
              tick={{
                fill: '#1B5E20',
                fontSize: isSmall ? (isManyPoints ? 7 : 9) : isMedium ? 11 : 13,
                fontWeight: 'bold',
              }}
            />

            <YAxis
              orientation="right"
              axisLine={false}
              tickLine={false}
              width={isSmall ? 45 : isMedium ? 55 : 65}
              domain={[0, 70]}
              ticks={[10, 20, 30, 40, 50, 60]}
              tick={{
                fill: '#1B5E20',
                fontSize: isSmall ? 9 : isMedium ? 12 : 15,
                fontWeight: 'bold',
                dx: isSmall ? 40 : isMedium ? 48 : 58,
              }}
              tickFormatter={(value) => `${value}kج`}
            />

            <Tooltip cursor={false} />

            <Area
              type="monotone"
              dataKey="last"
              stroke="#1B5E20"
              strokeWidth={isSmall ? 2 : 3}
              fill="transparent"
              dot={false}
              isAnimationActive={false}
            />

            <Area
              type="monotone"
              dataKey="current"
              stroke="#E53935"
              strokeWidth={isSmall ? 2 : 3}
              fill="transparent"
              dot={false}
              isAnimationActive={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default RevenueChart;