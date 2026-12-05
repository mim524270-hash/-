import React, { useEffect } from 'react';
import { Spot } from '../data/jeddahSpots';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSpots } from '../context/SavedSpotsContext';
import {
  X,
  MapPin,
  Clock,
  Car,
  Sparkles,
  Navigation,
  Bookmark,
  Share2,
  Check,
  Tag
} from 'lucide-react';

interface SpotDetailModalProps {
  spot: Spot | null;
  onClose: () => void;
}

export const SpotDetailModal: React.FC<SpotDetailModalProps> = ({ spot, onClose }) => {
  const { isAr, t } = useLanguage();
  const { isSaved, toggleSave } = useSavedSpots();
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (spot) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [spot, onClose]);

  if (!spot) return null;

  const saved = isSaved(spot.id);
  const name = isAr ? spot.name.ar : spot.name.en;
  const fullDesc = isAr ? spot.fullDesc.ar : spot.fullDesc.en;
  const district = isAr ? spot.district.ar : spot.district.en;
  const duration = isAr ? spot.duration.ar : spot.duration.en;
  const bestTime = isAr ? spot.bestTime.ar : spot.bestTime.en;
  const price = isAr ? spot.price.ar : spot.price.en;
  const insiderTip = isAr ? spot.insiderTip.ar : spot.insiderTip.en;
  const transportTip = isAr ? spot.transportTip.ar : spot.transportTip.en;
  const highlight = isAr ? spot.highlight.ar : spot.highlight.en;
  const tags = isAr ? spot.tags.ar : spot.tags.en;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${name} - ${spot.googleMapsUrl}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/70 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col border border-stone-200"
      >
        {/* Modal Header Image */}
        <div className="relative h-64 sm:h-72 bg-stone-900 shrink-0">
          <img
            src={spot.image}
            alt={name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent" />

          {/* Close Button */}
          <button
            onClick={onClose}
            type="button"
            className={`absolute top-4 ${
              isAr ? 'left-4' : 'right-4'
            } p-2 bg-stone-900/70 hover:bg-stone-900 text-stone-200 hover:text-white rounded-full backdrop-blur-md transition-colors`}
          >
            <X className="w-5 h-5" />
          </button>

          {/* Image Overlay Title & District */}
          <div className="absolute bottom-4 right-5 left-5 text-white">
            <div className="text-xs text-amber-300 font-semibold mb-1 flex items-center gap-2">
              <span>{district}</span>
              <span aria-hidden="true">·</span>
              <span>{spot.price.isFree ? t('مجاني', 'Free') : price}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">★ {spot.rating} ({spot.reviewsCount.toLocaleString()})</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {name}
            </h2>
          </div>
        </div>

        {/* Modal Body (Scrollable) */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Highlight Callout */}
          <div className="p-4 bg-amber-50/70 rounded-xl border border-amber-200/80 text-stone-800 text-sm flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-amber-950 block mb-0.5">
                {t('أبرز ما يميز هذا المعلم:', 'Key Spotlight:')}
              </span>
              <p className="text-stone-700 leading-relaxed">{highlight}</p>
            </div>
          </div>

          {/* Detailed Narrative */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-400">
              {t('نبذة تعريفية شاملة', 'About This Destination')}
            </h4>
            <p className="text-stone-700 leading-relaxed text-sm sm:text-base">
              {fullDesc}
            </p>
          </div>

          {/* Key Quick Facts Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2 border-y border-stone-100 text-xs text-stone-700">
            <div className="flex items-start gap-2.5">
              <Clock className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-stone-900 block">
                  {t('أفضل وقت للزيارة والمدة الموصى بها', 'Best Time & Duration')}
                </span>
                <span className="text-stone-600 block mt-0.5">
                  {bestTime} ({duration})
                </span>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Car className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-stone-900 block">
                  {t('الوصول والمواقف', 'Access & Parking')}
                </span>
                <span className="text-stone-600 block mt-0.5">{transportTip}</span>
              </div>
            </div>
          </div>

          {/* Insider Tip Box */}
          <div className="p-4 bg-stone-50 rounded-xl border border-stone-200 text-xs sm:text-sm text-stone-800 space-y-1">
            <span className="font-bold text-stone-900 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-600" />
              {t('نصيحة سرية من دليل "جدة بلس":', 'Jeddah Plus Insider Secret:')}
            </span>
            <p className="text-stone-700 leading-relaxed italic">{insiderTip}</p>
          </div>

          {/* Unboxed Tags / Categories */}
          <div className="flex items-center flex-wrap gap-2 text-xs text-stone-500">
            <span className="font-semibold text-stone-700">{t('الوسوم:', 'Tags:')}</span>
            {tags.map((tag, idx) => (
              <span key={idx} className="flex items-center gap-1">
                <span>#{tag}</span>
                {idx < tags.length - 1 && <span aria-hidden="true">·</span>}
              </span>
            ))}
          </div>
        </div>

        {/* Modal Action Bar */}
        <div className="p-4 sm:p-5 bg-stone-50 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={() => toggleSave(spot.id)}
              type="button"
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-colors ${
                saved
                  ? 'bg-amber-600 text-white hover:bg-amber-700'
                  : 'bg-white text-stone-700 border border-stone-300 hover:bg-stone-100'
              }`}
            >
              <Bookmark className="w-4 h-4 fill-current" />
              <span>
                {saved ? t('محفوظ في خطتي', 'Saved in Plan') : t('أضف لخطتي', 'Save to Plan')}
              </span>
            </button>

            <button
              onClick={handleShare}
              type="button"
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-700 bg-white border border-stone-300 hover:bg-stone-100 rounded-lg transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-600" />
                  <span>{t('تم النسخ', 'Copied')}</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>{t('مشاركة الرابط', 'Share Pin')}</span>
                </>
              )}
            </button>
          </div>

          <a
            href={spot.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2 text-xs font-bold text-stone-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-sm transition-all"
          >
            <Navigation className="w-4 h-4 text-stone-950" />
            <span>{t('فتح في خرائط جوجل للذهاب الآن', 'Open Google Maps Directions')}</span>
          </a>
        </div>
      </div>
    </div>
  );
};
