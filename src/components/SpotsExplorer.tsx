import React, { useState, useMemo } from 'react';
import { CATEGORIES, JEDDAH_SPOTS, Spot } from '../data/jeddahSpots';
import { SpotCard } from './SpotCard';
import { useLanguage } from '../context/LanguageContext';
import { Search, SlidersHorizontal, Sparkles, X } from 'lucide-react';

interface SpotsExplorerProps {
  onSelectSpot: (spot: Spot) => void;
}

export const SpotsExplorer: React.FC<SpotsExplorerProps> = ({ onSelectSpot }) => {
  const { isAr, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [onlyFree, setOnlyFree] = useState<boolean>(false);

  // Filter spots
  const filteredSpots = useMemo(() => {
    return JEDDAH_SPOTS.filter((spot) => {
      // Category check
      if (selectedCategory !== 'all' && spot.category !== selectedCategory) {
        return false;
      }

      // Free filter check
      if (onlyFree && !spot.price.isFree) {
        return false;
      }

      // Search query check
      if (searchQuery.trim()) {
        const query = searchQuery.trim().toLowerCase();
        const nameAr = spot.name.ar.toLowerCase();
        const nameEn = spot.name.en.toLowerCase();
        const districtAr = spot.district.ar.toLowerCase();
        const districtEn = spot.district.en.toLowerCase();
        const descAr = spot.shortDesc.ar.toLowerCase();
        const descEn = spot.shortDesc.en.toLowerCase();
        const tags = [...spot.tags.ar, ...spot.tags.en].join(' ').toLowerCase();

        const match =
          nameAr.includes(query) ||
          nameEn.includes(query) ||
          districtAr.includes(query) ||
          districtEn.includes(query) ||
          descAr.includes(query) ||
          descEn.includes(query) ||
          tags.includes(query);

        if (!match) return false;
      }

      return true;
    });
  }, [selectedCategory, searchQuery, onlyFree]);

  return (
    <section id="spots" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <div className="text-xs font-semibold text-amber-800 uppercase tracking-wider mb-2 flex items-center gap-2">
            <span>{isAr ? 'دليل الوجهات المختارة' : 'Selected Tourist Destinations'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'الأكثر تفضيلاً في جدة' : 'Visitor Favorites'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
            {isAr
              ? 'أجمل الأماكن السياحية في جدة: منتقاة بعناية'
              : 'Jeddah’s most cherished spots: Hand-curated for visitors'}
          </h2>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            {isAr
              ? 'اختر وجهتك المفضلة، تعرّف على أفضل وقت لزيارتها، واستفد من نصائح "جدة بلس" الحصرية مع إحداثيات الخريطة الفورية.'
              : 'Browse standout landmarks, discover optimal visiting hours, and enjoy insider tips with direct Google Maps routes.'}
          </p>
        </div>

        {/* Live Search Bar */}
        <div className="w-full md:w-72 relative">
          <Search className="w-4 h-4 text-stone-400 absolute top-1/2 -translate-y-1/2 right-3.5 rtl:right-3.5 rtl:left-auto ltr:left-3.5 ltr:right-auto" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('ابحث عن معلم، حي، أو نشاط...', 'Search spot, district, or tag...')}
            className="w-full text-xs sm:text-sm bg-white border border-stone-200 rounded-xl pr-10 pl-8 rtl:pr-10 rtl:pl-8 ltr:pl-10 ltr:pr-8 py-2.5 focus:outline-none focus:border-amber-400 transition-colors shadow-2xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              type="button"
              className="absolute top-1/2 -translate-y-1/2 left-3 rtl:left-3 rtl:right-auto ltr:right-3 ltr:left-auto text-stone-400 hover:text-stone-700"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Segmented Filter Buttons (Functional Buttons) */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-b border-stone-200 pb-4">
        <div className="flex items-center gap-1.5 p-1 bg-stone-100/90 rounded-xl overflow-x-auto max-w-full">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                type="button"
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-white text-stone-900 shadow-sm'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {isAr ? cat.labelAr : cat.labelEn}
              </button>
            );
          })}
        </div>

        {/* Additional Toggle Filter */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setOnlyFree(!onlyFree)}
            type="button"
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors flex items-center gap-1.5 whitespace-nowrap ${
              onlyFree
                ? 'bg-amber-100 border-amber-300 text-amber-950 font-bold'
                : 'bg-white border-stone-200 text-stone-600 hover:bg-stone-50'
            }`}
          >
            <span>{t('معالم مجانية فقط', 'Free Entry Only')}</span>
          </button>

          <span className="text-xs text-stone-500 font-medium">
            {filteredSpots.length} {t('معلم متاح', 'spots')}
          </span>
        </div>
      </div>

      {/* Grid of Spot Cards */}
      {filteredSpots.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredSpots.map((spot) => (
            <SpotCard key={spot.id} spot={spot} onSelect={onSelectSpot} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="py-16 text-center bg-stone-50 rounded-2xl border border-stone-200 space-y-3">
          <Search className="w-8 h-8 text-stone-300 mx-auto" />
          <h3 className="text-base font-bold text-stone-800">
            {t('لم نجد معالم مطابقة لبحثك', 'No matching spots found')}
          </h3>
          <p className="text-xs text-stone-500 max-w-sm mx-auto">
            {t(
              'جرّب مسح نص البحث أو اختيار تصنيف آخر مثل "الكل" أو تصفح مساراتنا الجاهزة.',
              'Try clearing search keywords or choosing another category.'
            )}
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
              setOnlyFree(false);
            }}
            type="button"
            className="px-4 py-2 text-xs font-semibold bg-stone-900 text-white rounded-lg hover:bg-stone-800 transition-colors"
          >
            {t('إعادة ضبط عوامل التصفية', 'Reset Filters')}
          </button>
        </div>
      )}
    </section>
  );
};
