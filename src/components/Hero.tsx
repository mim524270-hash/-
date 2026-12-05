import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Compass, MapPin, Sparkles, Navigation, Clock } from 'lucide-react';

export const Hero: React.FC = () => {
  const { isAr, t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-stone-900 text-stone-100">
      {/* Background Hero Image with measured scrim */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_jeddah_waterfront_1793099463785.jpg"
          alt="Jeddah Red Sea Waterfront and King Fahd Fountain at Sunset"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-45 scale-105 transition-transform duration-1000 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/70 to-stone-950/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 pb-16">
        <div className="max-w-3xl space-y-6">
          {/* Cultural Motto Badges (Celebrating both iconic Jeddah sayings) */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-300 text-xs sm:text-sm font-bold shadow-sm backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
              <span>{isAr ? '«جدة كدا.. إتي وبحر! 💛🖤»' : '“Jeddah Keda: Itti & Sea”'}</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/50 text-emerald-300 text-xs sm:text-sm font-bold shadow-sm backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>{isAr ? '«جدة كدا.. أهلي وبحر! 💚🤍»' : '“Jeddah Keda: Ahli & Sea”'}</span>
            </div>
          </div>

          {/* Natural human editorial kicker */}
          <div className="flex items-center gap-2 text-xs tracking-wide text-amber-300 font-medium">
            <span>{isAr ? 'مشروع جدة بلس السياحي' : 'Jeddah Plus Tourism Project'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'عروس البحر الأحمر' : 'The Bride of the Red Sea'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'دليل المسافر الذكي' : 'Smart Visitor Companion'}</span>
          </div>

          {/* Main Headline */}
          <h1
            className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight sm:leading-tight"
            style={{ textWrap: 'balance' }}
          >
            {isAr
              ? 'يختصر لك أجمل أماكن جدة ويسهل وصولك إليها'
              : 'Discover Jeddah’s finest spots with effortless navigation'}
          </h1>

          {/* Subtitle / Value proposition */}
          <p className="text-base sm:text-lg text-stone-300 leading-relaxed max-w-2xl">
            {isAr
              ? 'من عبق أزقة البلد التراثية وأفخر مطاعم المارينا، إلى نسيم الكورنيش وروائع الفن المعاصر. جدة بلس يجمع لك الوجهات المفضلة للسياح في منصة واحدة مع المسارات والإحداثيات المباشرة.'
              : 'From UNESCO-listed coral stone alleyways and luxury yacht marinas to serene Red Sea sunsets and cutting-edge art. Jeddah Plus condenses the city’s favorite tourist gems with direct map routes.'}
          </p>

          {/* Action Row */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="#spots"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-stone-950 bg-amber-400 hover:bg-amber-300 rounded-lg shadow-sm transition-all whitespace-nowrap"
            >
              <Compass className="w-4 h-4" />
              <span>{t('تصفح المعالم المختارة', 'Explore Highlighted Spots')}</span>
            </a>

            <a
              href="#itineraries"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-stone-200 bg-stone-800/80 hover:bg-stone-800 border border-stone-700 rounded-lg transition-colors whitespace-nowrap"
            >
              <Navigation className="w-4 h-4 text-amber-400" />
              <span>{t('المسارات السريعة (24 س)', 'Quick 24h Shortcuts')}</span>
            </a>

            <a
              href="#trip-builder"
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-stone-300 hover:text-white hover:bg-stone-800/50 rounded-lg transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{t('صانع الرحلة المخصص', 'Custom Itinerary Builder')}</span>
            </a>
          </div>
        </div>

        {/* 4-Item KPI Strip below Hero (Full-width row) */}
        <div className="mt-14 pt-8 border-t border-stone-800/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-stone-300">
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">12+</div>
            <div className="text-xs text-stone-400 mt-1">
              {t('وجهات ومطاعم منتقاة بعناية', 'Curated Spots & Top Restaurants')}
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">100%</div>
            <div className="text-xs text-stone-400 mt-1">
              {t('إحداثيات مباشرة لخرائط جوجل', 'Direct Google Maps Navigation')}
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">4</div>
            <div className="text-xs text-stone-400 mt-1">
              {t('مسارات سريعة ومسار للذواقة', 'Curated Trails & Food Route')}
            </div>
          </div>
          <div>
            <div className="text-2xl sm:text-3xl font-bold text-white tabular-nums">24 / 7</div>
            <div className="text-xs text-stone-400 mt-1">
              {t('دليل سائح شامل بالعربية والإنجليزية', 'Bilingual Visitor Handbook')}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
