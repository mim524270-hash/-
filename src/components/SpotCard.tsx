import React, { useState } from 'react';
import { Spot } from '../data/jeddahSpots';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSpots } from '../context/SavedSpotsContext';
import { MapPin, Clock, Bookmark, ArrowUpRight, Sparkles, Navigation } from 'lucide-react';

interface SpotCardProps {
  spot: Spot;
  onSelect: (spot: Spot) => void;
}

export const SpotCard: React.FC<SpotCardProps> = ({ spot, onSelect }) => {
  const { isAr, t } = useLanguage();
  const { isSaved, toggleSave } = useSavedSpots();
  const [imageError, setImageError] = useState(false);
  const saved = isSaved(spot.id);

  const name = isAr ? spot.name.ar : spot.name.en;
  const desc = isAr ? spot.shortDesc.ar : spot.shortDesc.en;
  const district = isAr ? spot.district.ar : spot.district.en;
  const duration = isAr ? spot.duration.ar : spot.duration.en;
  const price = isAr ? spot.price.ar : spot.price.en;
  const tip = isAr ? spot.insiderTip.ar : spot.insiderTip.en;

  return (
    <div className="group bg-white rounded-xl border border-stone-200/90 hover:border-amber-400/80 transition-all duration-200 hover:shadow-md flex flex-col overflow-hidden">
      {/* Visual Slot */}
      <div className="relative aspect-[4/3] bg-stone-100 overflow-hidden">
        {!imageError ? (
          <img
            src={spot.image}
            alt={name}
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-amber-50 to-stone-100 text-stone-600 text-center">
            <MapPin className="w-8 h-8 text-amber-700 mb-2 opacity-80" />
            <span className="font-semibold text-sm text-stone-800">{name}</span>
            <span className="text-xs text-stone-500 mt-1">{district}</span>
          </div>
        )}

        {/* Gradient Scrim for subtle bottom readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent opacity-60 pointer-events-none" />

        {/* Bookmark Action Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleSave(spot.id);
          }}
          type="button"
          aria-label={saved ? t('إزالة من مفضلاتي', 'Remove from saved') : t('إضافة إلى مفضلاتي', 'Save spot')}
          className={`absolute top-3 ${
            isAr ? 'left-3' : 'right-3'
          } p-2 rounded-lg backdrop-blur-md transition-colors ${
            saved
              ? 'bg-amber-500 text-white shadow-sm'
              : 'bg-stone-900/60 hover:bg-stone-900/80 text-white'
          }`}
        >
          <Bookmark className="w-4 h-4 fill-current" />
        </button>

        {/* Unboxed Metadata directly on lower image edge */}
        <div className="absolute bottom-2.5 right-3 left-3 text-white text-xs flex items-center justify-between pointer-events-none drop-shadow-sm font-medium">
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-amber-300" />
            {district}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-amber-300" />
            {duration}
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          {/* Quiet Unboxed Metadata Line with typographic separators */}
          <div className="flex items-center gap-2 text-xs text-stone-500 mb-1.5 font-medium">
            <span className="text-amber-800 font-semibold">{district}</span>
            <span aria-hidden="true">·</span>
            <span>{spot.price.isFree ? t('مجاني', 'Free Entry') : price}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">★ {spot.rating}</span>
          </div>

          {/* Title */}
          <h3 className="text-lg font-bold text-stone-900 group-hover:text-amber-900 transition-colors leading-snug">
            {name}
          </h3>

          {/* Description */}
          <p className="mt-2 text-sm text-stone-600 line-clamp-2 leading-relaxed">
            {desc}
          </p>

          {/* Insider Tip Teaser */}
          <div className="mt-3.5 pt-3 border-t border-stone-100 flex items-start gap-2 text-xs text-stone-600">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
            <p className="line-clamp-1 italic text-stone-700">
              <span className="font-semibold text-stone-900 not-italic">
                {t('نصيحة جدة بلس: ', 'Plus Tip: ')}
              </span>
              {tip}
            </p>
          </div>
        </div>

        {/* Action Controls Footer */}
        <div className="pt-2 flex items-center justify-between gap-3 border-t border-stone-100 text-xs">
          <button
            onClick={() => onSelect(spot)}
            type="button"
            className="font-medium text-stone-900 hover:text-amber-800 flex items-center gap-1 transition-colors"
          >
            <span>{t('عرض التفاصيل والنصائح', 'View Full Guide')}</span>
            <ArrowUpRight className={`w-3.5 h-3.5 ${isAr ? 'rotate-180' : ''}`} />
          </button>

          <a
            href={spot.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-amber-950 bg-amber-50 hover:bg-amber-100 rounded-md transition-colors font-medium"
          >
            <Navigation className="w-3 h-3 text-amber-700" />
            <span>{t('خرائط جوجل', 'Google Maps')}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
