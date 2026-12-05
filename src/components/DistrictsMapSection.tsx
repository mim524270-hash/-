import React, { useState } from 'react';
import { DISTRICTS_DATA, DistrictGuide } from '../data/districts';
import { JEDDAH_SPOTS, Spot } from '../data/jeddahSpots';
import { useLanguage } from '../context/LanguageContext';
import {
  Compass,
  Plane,
  Car,
  Navigation,
  Sparkles,
  MapPin,
  ArrowUpRight
} from 'lucide-react';

interface DistrictsMapSectionProps {
  onSelectSpot: (spot: Spot) => void;
}

export const DistrictsMapSection: React.FC<DistrictsMapSectionProps> = ({ onSelectSpot }) => {
  const { isAr, t } = useLanguage();
  const [selectedDistrictId, setSelectedDistrictId] = useState<string>(DISTRICTS_DATA[0].id);

  const selectedDistrict =
    DISTRICTS_DATA.find((d) => d.id === selectedDistrictId) || DISTRICTS_DATA[0];

  const matchedSpots = JEDDAH_SPOTS.filter((s) => selectedDistrict.keySpots.includes(s.id));

  return (
    <section id="districts" className="py-16 sm:py-24 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="text-xs font-semibold text-amber-800 uppercase tracking-wider mb-2 flex items-center gap-2">
            <span>{isAr ? 'توزيع المناطق والوصول الجغرافي' : 'Districts & Spatial Access'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'تسهيل التنقل' : 'Seamless Navigation'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
            {isAr
              ? 'تسهيل الوصول: خريطة مناطق جدة وأوقات التنقل'
              : 'Effortless access: Jeddah zones & transit estimates'}
          </h2>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            {isAr
              ? 'جدة تمتد طويلاً بمحاذاة ساحل البحر الأحمر. تعرّف على مسافات المناطق من مطار الملك عبدالعزيز الدولي وأفضل وسائل الانتقال لتفادي أوقات الذروة.'
              : 'Jeddah stretches gracefully along the Red Sea. Discover drive times from King Abdulaziz International Airport and smart transit advice for each area.'}
          </p>
        </div>

        {/* District Selector & Details Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: District Tabs (5 Cols) */}
          <div className="lg:col-span-5 space-y-3">
            {DISTRICTS_DATA.map((district) => {
              const isSelected = district.id === selectedDistrictId;
              const name = isAr ? district.name.ar : district.name.en;
              const role = isAr ? district.role.ar : district.role.en;
              const drive = isAr ? district.driveTimeFromAirport.ar : district.driveTimeFromAirport.en;

              return (
                <button
                  key={district.id}
                  onClick={() => setSelectedDistrictId(district.id)}
                  type="button"
                  className={`w-full text-right rtl:text-right ltr:text-left p-4 rounded-xl border transition-all flex flex-col space-y-1.5 ${
                    isSelected
                      ? 'bg-white border-amber-400 shadow-sm'
                      : 'bg-white/60 hover:bg-white border-stone-200'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-stone-900 text-sm sm:text-base">
                      {name}
                    </span>
                    <span className="text-stone-500 font-medium flex items-center gap-1">
                      <Plane className="w-3 h-3 text-amber-700" />
                      <span className="tabular-nums">{district.airportDistanceKm} {t('كم', 'km')}</span>
                    </span>
                  </div>

                  <p className="text-xs text-stone-600 line-clamp-1">{role}</p>

                  <div className="text-[11px] text-amber-800 font-medium pt-1 flex items-center gap-2">
                    <span>{t('من المطار: ', 'Airport: ')}{drive}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Selected District Spotlight & Featured Spots (7 Cols) */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-2xl border border-stone-200 shadow-sm space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-800">
                <MapPin className="w-4 h-4" />
                <span>{isAr ? selectedDistrict.name.ar : selectedDistrict.name.en}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {selectedDistrict.airportDistanceKm} {t('كم من مطار جدة الدولي', 'km from Airport')}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-stone-900 leading-snug">
                {isAr ? selectedDistrict.role.ar : selectedDistrict.role.en}
              </h3>

              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                <strong className="text-stone-900">
                  {t('أفضل الأنشطة في هذه المنطقة: ', 'Best experienced for: ')}
                </strong>
                {isAr ? selectedDistrict.bestFor.ar : selectedDistrict.bestFor.en}
              </p>
            </div>

            {/* Transit & Commute Tip */}
            <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 text-xs text-stone-700 space-y-1">
              <span className="font-bold text-stone-900 flex items-center gap-1.5">
                <Car className="w-4 h-4 text-amber-700" />
                {t('إرشادات وتسهيلات الوصول إلى المنطقة:', 'Transport & Access Advice:')}
              </span>
              <p className="text-stone-600 leading-relaxed">
                {isAr ? selectedDistrict.transportTips.ar : selectedDistrict.transportTips.en}
              </p>
            </div>

            {/* Spots located in this District */}
            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
                {t('أبرز الوجهات الواقعة في هذه المنطقة:', 'Highlights in this District:')}
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {matchedSpots.map((spot) => {
                  const spotName = isAr ? spot.name.ar : spot.name.en;
                  const spotPrice = isAr ? spot.price.ar : spot.price.en;

                  return (
                    <div
                      key={spot.id}
                      onClick={() => onSelectSpot(spot)}
                      className="p-3 bg-stone-50 hover:bg-amber-50/50 border border-stone-200 hover:border-amber-300 rounded-xl cursor-pointer transition-all flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-3 overflow-hidden">
                        <img
                          src={spot.image}
                          alt={spotName}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-lg object-cover shrink-0"
                        />
                        <div className="truncate">
                          <span className="font-bold text-xs text-stone-900 group-hover:text-amber-900 transition-colors block truncate">
                            {spotName}
                          </span>
                          <span className="text-[11px] text-stone-500 block">
                            {spot.price.isFree ? t('دخول مجاني', 'Free Entry') : spotPrice}
                          </span>
                        </div>
                      </div>

                      <ArrowUpRight className={`w-4 h-4 text-stone-400 group-hover:text-amber-800 shrink-0 ${isAr ? 'rotate-180' : ''}`} />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
