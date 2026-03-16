import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Avarge = () => {
  const lineData = [
    { day: 'الجمعة', value: 40 },
    { day: 'السبت', value: 20 },
    { day: 'الأحد', value: 30 },
    { day: 'الاثنين', value: 10 },
    { day: 'الثلاثاء', value: 50 },
    { day: 'الأربعاء', value: 10 },
    { day: 'الخميس', value: 50 },
  ];

  const levels = [50, 40, 30, 20, 10];
  const days = lineData.map(d => d.day);

  return (
    <div className="w-full p-6 text-[#212121]" dir="rtl">
      <div style={{ display: 'flex', flexDirection: 'row', width: '100%', alignItems: 'stretch' }}>
        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'stretch', flexShrink: 0 }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            paddingTop: 30,
            paddingBottom: 50,
            width: '48px',
            textAlign: 'right',
          }}>
            {levels.map(v => (
              <span key={v} style={{ fontSize: 13, color: '#212121' }}>{v} د</span>
            ))}
          </div>
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div style={{ background: '#C0E0C2', flex: 1 }}>
            <ResponsiveContainer width="100%" height={420}>
              <LineChart
                data={lineData}
                margin={{ top: 30, right: 20, left: 20, bottom: 10 }}
              >
                <CartesianGrid vertical={false} horizontal={false} />
                <XAxis dataKey="day" hide />
                <YAxis hide domain={[10, 50]} ticks={[10, 20, 30, 40, 50]} />
                <Tooltip
                  contentStyle={{ background: '#fff', border: '1px solid #C0E0C2', borderRadius: 8, fontSize: 13 }}
                  formatter={(v) => [`${v} د`, 'القيمة']}
                />
                <Line
                  type="linear"
                  dataKey="value"
                  stroke="#FF954D"
                  strokeWidth={4}
                  dot={{ r: 7, fill: '#FF954D', strokeWidth: 2}}
                  activeDot={{ r: 9 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingTop: 12,
            paddingRight: 20,
            paddingLeft: 20,
          }}>
            {days.map(day => (
              <span key={day} style={{ fontSize: 13, color: '#212121', textAlign: 'center' }}>{day}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="w-full h-[1.5px] bg-[#3333331A] mt-8" />
    </div>
  );
};

export default Avarge;