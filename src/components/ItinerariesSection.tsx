import React, { useState } from 'react';
import { CURATED_ITINERARIES, Itinerary } from '../data/itineraries';
import { JEDDAH_SPOTS, Spot } from '../data/jeddahSpots';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSpots } from '../context/SavedSpotsContext';
import {
  Clock,
  Compass,
  ArrowRight,
  Navigation,
  CheckCircle2,
  Car,
  Bookmark,
  Calendar,
  Sparkles
} from 'lucide-react';

interface ItinerariesSectionProps {
  onSelectSpot: (spot: Spot) => void;
}

export const ItinerariesSection: React.FC<ItinerariesSectionProps> = ({ onSelectSpot }) => {
  const { isAr, t } = useLanguage();
  const { toggleSave, isSaved } = useSavedSpots();
  const [activeItineraryId, setActiveItineraryId] = useState<string>(CURATED_ITINERARIES[0].id);

  const activeItinerary =
    CURATED_ITINERARIES.find((i) => i.id === activeItineraryId) || CURATED_ITINERARIES[0];

  const getSpot = (id: string) => JEDDAH_SPOTS.find((s) => s.id === id);

  const handleSaveAllStops = (itinerary: Itinerary) => {
    itinerary.stops.forEach((stop) => {
      if (!isSaved(stop.spotId)) {
        toggleSave(stop.spotId);
      }
    });
  };

  return (
    <section id="itineraries" className="py-16 sm:py-24 bg-stone-100/60 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="text-xs font-semibold text-amber-800 uppercase tracking-wider mb-2 flex items-center gap-2">
            <span>{isAr ? 'مسارات سياحية جاهزة ومختصرة' : 'Curated Shortcut Trails'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'توفير الوقت والجهد' : 'Maximum Experience, Zero Stress'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
            {isAr
              ? 'يختصر لك يومك: جداول سياحية مرتبة بالتوقيت والمسافات'
              : 'Shortcut itineraries: Handcrafted schedules with exact driving times'}
          </h2>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            {isAr
              ? 'لا داعي للتفكير والحيرة في ترتيب الأماكن. اختر المسار المناسب لوقتك واتبع التسلسل المحسوب جغرافياً لتجنب الازدحام.'
              : 'Take the guesswork out of planning. Select an itinerary matched to your available hours with chronologically ordered stops to avoid peak traffic.'}
          </p>
        </div>

        {/* Tab Selector (Functional Segmented Control) */}
        <div className="flex items-center gap-2 p-1.5 bg-stone-200/80 rounded-xl overflow-x-auto max-w-full">
          {CURATED_ITINERARIES.map((itinerary) => {
            const isActive = itinerary.id === activeItineraryId;
            const title = isAr ? itinerary.title.ar : itinerary.title.en;
            const duration = isAr ? itinerary.durationTag.ar : itinerary.durationTag.en;

            return (
              <button
                key={itinerary.id}
                onClick={() => setActiveItineraryId(itinerary.id)}
                type="button"
                className={`px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 flex items-center gap-2 ${
                  isActive
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900 hover:bg-stone-200/50'
                }`}
              >
                <span>{title}</span>
                <span className="text-[11px] font-normal text-stone-500 hidden sm:inline">
                  ({duration})
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Itinerary Card Box */}
        <div className="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left / Overview Column (5 Cols) */}
          <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-stone-200 bg-stone-50/50">
            <div className="space-y-4">
              <div className="relative aspect-[16/9] rounded-xl overflow-hidden bg-stone-200 shadow-inner">
                <img
                  src={activeItinerary.heroImage}
                  alt={isAr ? activeItinerary.title.ar : activeItinerary.title.en}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 right-3 left-3 text-white text-xs font-medium flex items-center justify-between">
                  <span>
                    {isAr ? activeItinerary.durationTag.ar : activeItinerary.durationTag.en}
                  </span>
                  <span>
                    {isAr ? activeItinerary.vibeTag.ar : activeItinerary.vibeTag.en}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-stone-900 leading-snug">
                  {isAr ? activeItinerary.title.ar : activeItinerary.title.en}
                </h3>
                <p className="text-xs text-amber-800 font-medium mt-1">
                  {isAr ? activeItinerary.subtitle.ar : activeItinerary.subtitle.en}
                </p>
                <p className="mt-3 text-sm text-stone-600 leading-relaxed">
                  {isAr ? activeItinerary.summary.ar : activeItinerary.summary.en}
                </p>
              </div>

              {/* Itinerary Quick Meta Stats */}
              <div className="pt-2 grid grid-cols-2 gap-3 text-xs text-stone-600 border-t border-stone-200">
                <div className="flex items-center gap-1.5">
                  <Car className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>
                    {t('إجمالي المسافة: ', 'Total Distance: ')}
                    <strong className="text-stone-900 tabular-nums">
                      ~{activeItinerary.totalDistanceKm} {t('كم', 'km')}
                    </strong>
                  </span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-amber-700 shrink-0" />
                  <span>
                    {t('اليوم الموصى به: ', 'Recommended: ')}
                    <strong className="text-stone-900">
                      {isAr ? activeItinerary.bestDay.ar : activeItinerary.bestDay.en}
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-6 mt-6 border-t border-stone-200 flex flex-wrap items-center gap-3">
              <button
                onClick={() => handleSaveAllStops(activeItinerary)}
                type="button"
                className="w-full sm:w-auto flex-1 flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold text-stone-900 bg-amber-100 hover:bg-amber-200 border border-amber-300 rounded-lg transition-colors whitespace-nowrap"
              >
                <Bookmark className="w-4 h-4 text-amber-900" />
                <span>{t('حفظ جميع محطات المسار في خطتي', 'Save All Stops to My Plan')}</span>
              </button>
            </div>
          </div>

          {/* Right / Timeline Column (7 Cols) */}
          <div className="lg:col-span-7 p-6 sm:p-8 space-y-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
              {t('الجدول الزمني وتسلسل الرحلة', 'Sequential Timeline & Milestones')}
            </h4>

            <div className="relative pl-6 pr-6 border-l-2 border-stone-200 space-y-8 ml-2 rtl:ml-0 rtl:mr-2 rtl:border-l-0 rtl:border-r-2">
              {activeItinerary.stops.map((stop, idx) => {
                const spot = getSpot(stop.spotId);
                if (!spot) return null;

                const spotName = isAr ? spot.name.ar : spot.name.en;
                const spotDistrict = isAr ? spot.district.ar : spot.district.en;
                const timeSlot = isAr ? stop.timeSlot.ar : stop.timeSlot.en;
                const action = isAr ? stop.actionText.ar : stop.actionText.en;
                const transport = stop.transportToNext
                  ? isAr
                    ? stop.transportToNext.ar
                    : stop.transportToNext.en
                  : null;

                return (
                  <div key={idx} className="relative group">
                    {/* Timeline Node Icon */}
                    <div
                      className={`absolute -left-[31px] rtl:-left-auto rtl:-right-[31px] top-0.5 w-6 h-6 rounded-full bg-amber-500 text-stone-950 font-bold text-xs flex items-center justify-center shadow-sm`}
                    >
                      {idx + 1}
                    </div>

                    <div className="space-y-1.5">
                      {/* Quiet Unboxed Metadata */}
                      <div className="flex items-center gap-2 text-xs text-amber-800 font-semibold">
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        <span className="tabular-nums">{timeSlot}</span>
                        <span aria-hidden="true">·</span>
                        <span>{spotDistrict}</span>
                      </div>

                      {/* Stop Heading */}
                      <div className="flex items-center justify-between gap-2">
                        <h5
                          onClick={() => onSelectSpot(spot)}
                          className="text-base font-bold text-stone-900 hover:text-amber-800 cursor-pointer transition-colors"
                        >
                          {spotName}
                        </h5>

                        <a
                          href={spot.googleMapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs text-amber-700 hover:text-amber-900 font-medium shrink-0"
                        >
                          <Navigation className="w-3 h-3" />
                          <span>{t('خريطة', 'Map')}</span>
                        </a>
                      </div>

                      {/* Action Narrative */}
                      <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                        {action}
                      </p>

                      {/* Transport hint to next destination */}
                      {transport && (
                        <div className="mt-2.5 pt-2 flex items-center gap-2 text-xs text-stone-500 italic">
                          <Car className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                          <span>
                            {t('الانتقال للتالي: ', 'Transit to next: ')}
                            {transport}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
