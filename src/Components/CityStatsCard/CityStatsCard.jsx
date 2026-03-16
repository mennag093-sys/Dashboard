import React from 'react';
import cityIcon from '../../assets/svgviewer-png-output (1).png';
const CityStatsCard = () => {
  const cities = [
    { name: "القاهرة", percent: 20 },
    { name: "الإسكندرية", percent: 70 },
    { name: "الجيزة", percent: 60 },
    { name: "المنصورة", percent: 50 },
    { name: "طنطا", percent: 40 },
    { name: "أسيوط", percent: 30 },
  ];

  return (
    <div className="flex justify-center w-full px-4" dir="rtl">
      <div className="w-full max-w-[350px] bg-white rounded-3xl p-8 sm:p-16 shadow-sm border border-gray-100 font-alexandria">
        
        <div className="flex justify-center mb-6">
            <img src={cityIcon} alt="Stats" className="w-60 h-60 object-contain" />
        </div>

        <div className="space-y-4 sm:space-y-6">
          {cities.map((city, index) => (
            <div key={index} className="flex items-center gap-3">
              <span className="min-w-[60px] sm:min-w-[70px] text-right text-xs sm:text-sm font-bold text-[#212121]">
                {city.name}
              </span>
              <div className="flex-1 h-2 bg-gray-100 rounded-full">
                <div
                  className="h-full bg-[#33333399] rounded-full"
                  style={{ width: `${city.percent}%` }}
                />
              </div>
              <span className="min-w-[35px] text-left text-xs font-black text-[#33333399]">
                {city.percent}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CityStatsCard;