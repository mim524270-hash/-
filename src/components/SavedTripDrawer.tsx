import React, { useState } from 'react';
import { useSavedSpots } from '../context/SavedSpotsContext';
import { useLanguage } from '../context/LanguageContext';
import { JEDDAH_SPOTS, Spot } from '../data/jeddahSpots';
import {
  X,
  Trash2,
  Navigation,
  Share2,
  Check,
  Bookmark,
  MapPin,
  Clock,
  ArrowUpRight
} from 'lucide-react';

interface SavedTripDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectSpot: (spot: Spot) => void;
}

export const SavedTripDrawer: React.FC<SavedTripDrawerProps> = ({
  isOpen,
  onClose,
  onSelectSpot,
}) => {
  const { isAr, t } = useLanguage();
  const { savedIds, toggleSave, clearSaved } = useSavedSpots();
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const savedSpots = JEDDAH_SPOTS.filter((spot) => savedIds.includes(spot.id));

  // Build a Google Maps multi-destination search query or direction link
  const openMultiStopRoute = () => {
    if (savedSpots.length === 0) return;
    if (savedSpots.length === 1) {
      window.open(savedSpots[0].googleMapsUrl, '_blank');
      return;
    }
    // Google Maps directions with origin and destination + waypoints
    const origin = `${savedSpots[0].coordinates.lat},${savedSpots[0].coordinates.lng}`;
    const destination = `${savedSpots[savedSpots.length - 1].coordinates.lat},${
      savedSpots[savedSpots.length - 1].coordinates.lng
    }`;
    const waypoints = savedSpots
      .slice(1, -1)
      .map((s) => `${s.coordinates.lat},${s.coordinates.lng}`)
      .join('|');

    const url = `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destination}${
      waypoints ? `&waypoints=${waypoints}` : ''
    }`;
    window.open(url, '_blank');
  };

  const handleCopyItinerary = () => {
    if (savedSpots.length === 0) return;
    const text = savedSpots
      .map((s, idx) => {
        const name = isAr ? s.name.ar : s.name.en;
        const district = isAr ? s.district.ar : s.district.en;
        return `${idx + 1}. ${name} (${district}) - ${s.googleMapsUrl}`;
      })
      .join('\n');

    const header = isAr ? '📌 خطتي السياحية في جدة بلس:\n' : '📌 My Jeddah Plus Travel Route:\n';
    navigator.clipboard?.writeText(header + text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 overflow-hidden bg-stone-950/60 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div className="fixed inset-y-0 right-0 rtl:right-auto rtl:left-0 max-w-full flex">
        <div
          onClick={(e) => e.stopPropagation()}
          className="w-screen max-w-md bg-white shadow-2xl flex flex-col border-l rtl:border-l-0 rtl:border-r border-stone-200"
        >
          {/* Drawer Header */}
          <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
            <div className="flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-amber-700" />
              <h3 className="font-bold text-base text-stone-900">
                {t('مفضلاتي وحقيبة رحلتي', 'My Saved Plan')}
              </h3>
              <span className="text-xs font-semibold px-2 py-0.5 bg-amber-100 text-amber-900 rounded-full">
                {savedSpots.length}
              </span>
            </div>

            <button
              onClick={onClose}
              type="button"
              className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-200/60 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Content */}
          <div className="p-5 overflow-y-auto flex-1 space-y-4">
            {savedSpots.length === 0 ? (
              <div className="py-16 text-center space-y-3">
                <Bookmark className="w-10 h-10 text-stone-300 mx-auto" />
                <p className="text-sm font-semibold text-stone-800">
                  {t('لم تقم بحفظ أي معالم بعد', 'No spots saved yet')}
                </p>
                <p className="text-xs text-stone-500 max-w-xs mx-auto">
                  {t(
                    'تصفح المعالم في الصفحة الرئيسية واضغط على علامة الحفظ لتجميع خطة رحلتك الخاصة.',
                    'Browse spots on the homepage and click the bookmark icon to assemble your custom trip.'
                  )}
                </p>
              </div>
            ) : (
              <>
                <p className="text-xs text-stone-500 leading-relaxed">
                  {t(
                    'يمكنك تتبع هذه الأماكن أو فتح مسار تنقل كامل يربط بينها مباشرة في خرائط جوجل.',
                    'You can review these places or open an optimized driving route connecting all of them on Google Maps.'
                  )}
                </p>

                <div className="space-y-3">
                  {savedSpots.map((spot, idx) => {
                    const name = isAr ? spot.name.ar : spot.name.en;
                    const district = isAr ? spot.district.ar : spot.district.en;
                    const duration = isAr ? spot.duration.ar : spot.duration.en;

                    return (
                      <div
                        key={spot.id}
                        className="p-3 bg-stone-50 rounded-xl border border-stone-200 hover:border-amber-300 transition-all flex items-center justify-between gap-3 group"
                      >
                        <div
                          onClick={() => {
                            onClose();
                            onSelectSpot(spot);
                          }}
                          className="flex items-center gap-3 overflow-hidden cursor-pointer flex-1"
                        >
                          <span className="w-6 h-6 rounded-full bg-amber-200 text-stone-900 text-xs font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <img
                            src={spot.image}
                            alt={name}
                            referrerPolicy="no-referrer"
                            className="w-12 h-12 rounded-lg object-cover shrink-0"
                          />
                          <div className="truncate">
                            <span className="font-bold text-xs text-stone-900 group-hover:text-amber-800 transition-colors block truncate">
                              {name}
                            </span>
                            <span className="text-[11px] text-stone-500 block">
                              {district} · {duration}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <a
                            href={spot.googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-1.5 text-stone-600 hover:text-amber-800 hover:bg-stone-200/60 rounded-md transition-colors"
                            title={t('فتح في الخريطة', 'Open in Maps')}
                          >
                            <Navigation className="w-4 h-4" />
                          </a>

                          <button
                            onClick={() => toggleSave(spot.id)}
                            type="button"
                            className="p-1.5 text-stone-400 hover:text-red-600 hover:bg-stone-200/60 rounded-md transition-colors"
                            title={t('حذف من الخطة', 'Remove')}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>

          {/* Drawer Footer Actions */}
          {savedSpots.length > 0 && (
            <div className="p-4 bg-stone-50 border-t border-stone-200 space-y-2.5">
              <button
                onClick={openMultiStopRoute}
                type="button"
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold text-stone-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-sm transition-all"
              >
                <Navigation className="w-4 h-4 text-stone-950" />
                <span>{t('فتح المسار بالكامل في خرائط جوجل', 'Open Route in Google Maps')}</span>
              </button>

              <div className="flex items-center justify-between gap-2">
                <button
                  onClick={handleCopyItinerary}
                  type="button"
                  className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium text-stone-700 bg-white border border-stone-200 hover:bg-stone-100 rounded-lg transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{t('تم نسخ الخطة', 'Plan Copied')}</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{t('نسخ ملخص الخطة', 'Copy Plan')}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={clearSaved}
                  type="button"
                  className="px-3 py-2 text-xs font-medium text-red-700 bg-white border border-stone-200 hover:bg-red-50 rounded-lg transition-colors"
                >
                  {t('تفريغ', 'Clear')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
