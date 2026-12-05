import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSavedSpots } from '../context/SavedSpotsContext';
import { Bookmark, Globe, Compass } from 'lucide-react';

interface NavbarProps {
  onOpenSavedDrawer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSavedDrawer }) => {
  const { lang, toggleLang, isAr, t } = useLanguage();
  const { count } = useSavedSpots();

  return (
    <header className="sticky top-0 z-40 bg-stone-50/95 backdrop-blur-md border-b border-stone-200/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#"
          className="text-lg sm:text-xl font-bold tracking-tight text-stone-900 hover:text-amber-800 transition-colors whitespace-nowrap shrink-0 flex items-center gap-2"
        >
          <Compass className="w-5 h-5 text-amber-700 shrink-0" />
          <span>{isAr ? 'جدة بلس' : 'Jeddah Plus'}</span>
          <span className="text-[11px] font-semibold text-stone-700 bg-stone-100/90 px-2.5 py-0.5 rounded-full border border-stone-200 hidden sm:inline-flex items-center gap-1.5 shadow-xs">
            <span className="text-amber-700 font-bold">{isAr ? 'إتي وبحر 💛' : 'Itti 💛'}</span>
            <span className="text-stone-300">|</span>
            <span className="text-emerald-700 font-bold">{isAr ? 'أهلي وبحر 💚' : 'Ahli 💚'}</span>
          </span>
        </a>

        {/* Zone 2: 4-5 Clean Nav Links (Single-line, text hover) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600">
          <a
            href="#spots"
            className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
          >
            {t('أبرز المعالم', 'Top Highlights')}
          </a>
          <a
            href="#itineraries"
            className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
          >
            {t('المسارات المختصرة', 'Curated Trails')}
          </a>
          <a
            href="#trip-builder"
            className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
          >
            {t('صانع الرحلة', 'Trip Builder')}
          </a>
          <a
            href="#districts"
            className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
          >
            {t('خريطة المناطق', 'Districts Map')}
          </a>
          <a
            href="#handbook"
            className="hover:text-stone-900 transition-colors whitespace-nowrap shrink-0"
          >
            {t('دليل السائح', 'Travel Guide')}
          </a>
        </nav>

        {/* Zone 3: 1 Primary Action Area */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Language Toggle */}
          <button
            onClick={toggleLang}
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-stone-700 bg-stone-100 hover:bg-stone-200/80 rounded-md transition-colors whitespace-nowrap shrink-0"
            title={isAr ? 'Switch to English' : 'التحويل إلى العربية'}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{isAr ? 'EN' : 'عربي'}</span>
          </button>

          {/* Primary Action: Saved Plan / Bookmarks Drawer */}
          <button
            onClick={onOpenSavedDrawer}
            type="button"
            className="flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-stone-900 bg-amber-100 hover:bg-amber-200 border border-amber-300/80 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <Bookmark className="w-3.5 h-3.5 text-amber-900" />
            <span>{t('مفضلاتي', 'Saved Spots')}</span>
            {count > 0 && (
              <span className="bg-amber-900 text-amber-50 text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                {count}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
