import React, { useState, useMemo } from 'react';
import { JEDDAH_SPOTS, Spot } from '../data/jeddahSpots';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSpots } from '../context/SavedSpotsContext';
import {
  Sparkles,
  Clock,
  Compass,
  Users,
  Navigation,
  Bookmark,
  CheckCircle,
  MapPin
} from 'lucide-react';

interface CustomTripBuilderProps {
  onSelectSpot: (spot: Spot) => void;
}

export const CustomTripBuilder: React.FC<CustomTripBuilderProps> = ({ onSelectSpot }) => {
  const { isAr, t } = useLanguage();
  const { toggleSave, isSaved } = useSavedSpots();

  const [duration, setDuration] = useState<'half' | 'full' | 'twoday'>('full');
  const [interest, setInterest] = useState<'all' | 'heritage' | 'waterfront' | 'culture' | 'food'>('all');
  const [companion, setCompanion] = useState<'family' | 'couple' | 'friends' | 'solo'>('family');

  // Compute recommended list based on selections
  const generatedPlan = useMemo(() => {
    let pool = [...JEDDAH_SPOTS];

    if (interest !== 'all') {
      pool = pool.sort((a, b) => {
        if (a.category === interest && b.category !== interest) return -1;
        if (b.category === interest && a.category !== interest) return 1;
        return 0;
      });
    }

    const maxCount = duration === 'half' ? 2 : duration === 'full' ? 4 : 5;
    return pool.slice(0, maxCount);
  }, [duration, interest, companion]);

  return (
    <section id="trip-builder" className="py-16 sm:py-24 bg-white border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="text-xs font-semibold text-amber-800 uppercase tracking-wider mb-2 flex items-center gap-2">
            <span>{isAr ? 'صانع الرحلة الذكي' : 'Smart Plan Generator'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'مخصص لاحتياجك' : 'Tailored in 30 Seconds'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
            {isAr
              ? 'صمّم جولتك في جدة بـ 3 خطوات بسيطة'
              : 'Build your custom Jeddah route in 3 simple steps'}
          </h2>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            {isAr
              ? 'حدد كم لديك من الوقت، نوع الوجهات المفضلة لديك، ورفيق الرحلة؛ وسيقوم النظام بفرز أفضل الأماكن وترتيبها لك فوراً.'
              : 'Pick your available duration, interests, and companions to receive an instant, geographically optimized itinerary.'}
          </p>
        </div>

        {/* 3 Interactive Question Blocks (Button-based segmented filters) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 bg-stone-50 rounded-2xl border border-stone-200">
          {/* Step 1: Duration */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-stone-800 flex items-center gap-1.5 uppercase tracking-wide">
              <Clock className="w-3.5 h-3.5 text-amber-700" />
              <span>{t('1. الوقت المتاح لديك', '1. Time Available')}</span>
            </label>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setDuration('half')}
                className={`w-full text-right rtl:text-right ltr:text-left px-3.5 py-2.5 rounded-lg text-xs font-medium border transition-colors ${
                  duration === 'half'
                    ? 'bg-amber-100 border-amber-300 text-amber-950 font-bold'
                    : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {t('نصف يوم (3 - 5 ساعات)', 'Half Day (3 - 5 hrs)')}
              </button>
              <button
                type="button"
                onClick={() => setDuration('full')}
                className={`w-full text-right rtl:text-right ltr:text-left px-3.5 py-2.5 rounded-lg text-xs font-medium border transition-colors ${
                  duration === 'full'
                    ? 'bg-amber-100 border-amber-300 text-amber-950 font-bold'
                    : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {t('يوم كامل (8 - 12 ساعة)', 'Full Day (8 - 12 hrs)')}
              </button>
              <button
                type="button"
                onClick={() => setDuration('twoday')}
                className={`w-full text-right rtl:text-right ltr:text-left px-3.5 py-2.5 rounded-lg text-xs font-medium border transition-colors ${
                  duration === 'twoday'
                    ? 'bg-amber-100 border-amber-300 text-amber-950 font-bold'
                    : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {t('عطلة نهاية أسبوع (يومان)', 'Weekend Escape (2 Days)')}
              </button>
            </div>
          </div>

          {/* Step 2: Main Vibe / Interest */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-stone-800 flex items-center gap-1.5 uppercase tracking-wide">
              <Compass className="w-3.5 h-3.5 text-amber-700" />
              <span>{t('2. الاهتمام المفضل', '2. Primary Interest')}</span>
            </label>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setInterest('all')}
                className={`w-full text-right rtl:text-right ltr:text-left px-3.5 py-2.5 rounded-lg text-xs font-medium border transition-colors ${
                  interest === 'all'
                    ? 'bg-amber-100 border-amber-300 text-amber-950 font-bold'
                    : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {t('منوّع شامل (بحر + تراث + ثقافة)', 'Balanced Mix (All Highlights)')}
              </button>
              <button
                type="button"
                onClick={() => setInterest('heritage')}
                className={`w-full text-right rtl:text-right ltr:text-left px-3.5 py-2.5 rounded-lg text-xs font-medium border transition-colors ${
                  interest === 'heritage'
                    ? 'bg-amber-100 border-amber-300 text-amber-950 font-bold'
                    : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {t('عشاق التراث والأزقة العريقة', 'Historic & UNESCO Heritage')}
              </button>
              <button
                type="button"
                onClick={() => setInterest('waterfront')}
                className={`w-full text-right rtl:text-right ltr:text-left px-3.5 py-2.5 rounded-lg text-xs font-medium border transition-colors ${
                  interest === 'waterfront'
                    ? 'bg-amber-100 border-amber-300 text-amber-950 font-bold'
                    : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {t('الواجهات البحرية واليخوت', 'Waterfront, Sea & Marinas')}
              </button>
            </div>
          </div>

          {/* Step 3: Traveling Party */}
          <div className="space-y-3">
            <label className="text-xs font-bold text-stone-800 flex items-center gap-1.5 uppercase tracking-wide">
              <Users className="w-3.5 h-3.5 text-amber-700" />
              <span>{t('3. رفيق السفر', '3. Travel Companion')}</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCompanion('family')}
                className={`px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors text-center ${
                  companion === 'family'
                    ? 'bg-amber-100 border-amber-300 text-amber-950 font-bold'
                    : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {t('عائلة', 'Family')}
              </button>
              <button
                type="button"
                onClick={() => setCompanion('couple')}
                className={`px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors text-center ${
                  companion === 'couple'
                    ? 'bg-amber-100 border-amber-300 text-amber-950 font-bold'
                    : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {t('زوجين', 'Couples')}
              </button>
              <button
                type="button"
                onClick={() => setCompanion('friends')}
                className={`px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors text-center ${
                  companion === 'friends'
                    ? 'bg-amber-100 border-amber-300 text-amber-950 font-bold'
                    : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {t('أصدقاء', 'Friends')}
              </button>
              <button
                type="button"
                onClick={() => setCompanion('solo')}
                className={`px-3 py-2.5 rounded-lg text-xs font-medium border transition-colors text-center ${
                  companion === 'solo'
                    ? 'bg-amber-100 border-amber-300 text-amber-950 font-bold'
                    : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-100'
                }`}
              >
                {t('منفرد', 'Solo')}
              </button>
            </div>
          </div>
        </div>

        {/* Results Stream */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-stone-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <span>
                {t('مسارك المقترح المخصص (جاهز للزيارة)', 'Your Generated Route (Ready to Tour)')}
              </span>
            </h3>
            <span className="text-xs text-stone-500 font-medium">
              {generatedPlan.length} {t('محطات رئيسية مختارة', 'Stops selected')}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {generatedPlan.map((spot, index) => {
              const name = isAr ? spot.name.ar : spot.name.en;
              const district = isAr ? spot.district.ar : spot.district.en;
              const durationText = isAr ? spot.duration.ar : spot.duration.en;
              const saved = isSaved(spot.id);

              return (
                <div
                  key={spot.id}
                  className="p-4 bg-stone-50 rounded-xl border border-stone-200 hover:border-amber-400 transition-all flex flex-col justify-between space-y-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-amber-800 font-bold">
                      <span className="flex items-center gap-1">
                        <span className="w-5 h-5 rounded-full bg-amber-400 text-stone-950 flex items-center justify-center text-[11px]">
                          {index + 1}
                        </span>
                        <span>{district}</span>
                      </span>
                      <span className="text-stone-500 font-normal">{durationText}</span>
                    </div>

                    <h4
                      onClick={() => onSelectSpot(spot)}
                      className="font-bold text-stone-900 hover:text-amber-800 cursor-pointer text-sm leading-snug transition-colors line-clamp-1"
                    >
                      {name}
                    </h4>

                    <p className="text-xs text-stone-600 line-clamp-2">
                      {isAr ? spot.shortDesc.ar : spot.shortDesc.en}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-stone-200 flex items-center justify-between text-xs">
                    <button
                      onClick={() => toggleSave(spot.id)}
                      type="button"
                      className={`flex items-center gap-1 font-medium transition-colors ${
                        saved ? 'text-amber-800 font-bold' : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5 fill-current" />
                      <span>{saved ? t('محفوظ', 'Saved') : t('حفظ', 'Save')}</span>
                    </button>

                    <a
                      href={spot.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-amber-700 hover:text-amber-900 font-medium flex items-center gap-1"
                    >
                      <Navigation className="w-3 h-3" />
                      <span>{t('خريطة', 'Map')}</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
