import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Compass, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const { isAr, t } = useLanguage();

  return (
    <footer className="bg-stone-950 text-stone-400 border-t border-stone-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand Lockup */}
        <div className="flex flex-col sm:flex-row items-center gap-3 text-center sm:text-right rtl:sm:text-right ltr:sm:text-left">
          <div className="flex items-center gap-2 text-white font-bold text-base">
            <Compass className="w-5 h-5 text-amber-400" />
            <span>{isAr ? 'جدة بلس' : 'Jeddah Plus'}</span>
          </div>
          <span className="text-stone-500 hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="text-stone-400">
            {isAr
              ? '«جدة كدا إتي وبحر 💛 · وجدة كدا أهلي وبحر 💚» · دليل السائح لاختصار أجمل معالم جدة وتسهيل الوصول إليها'
              : '“Jeddah Keda: Itti & Sea · Ahli & Sea” · The visitor companion for discovering Jeddah’s premier spots with ease'}
          </span>
        </div>

        {/* Quick Nav Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 text-stone-400">
          <a href="#spots" className="hover:text-white transition-colors">
            {t('المعالم', 'Highlights')}
          </a>
          <a href="#itineraries" className="hover:text-white transition-colors">
            {t('المسارات', 'Itineraries')}
          </a>
          <a href="#trip-builder" className="hover:text-white transition-colors">
            {t('صانع الرحلة', 'Trip Builder')}
          </a>
          <a href="#districts" className="hover:text-white transition-colors">
            {t('المناطق', 'Districts')}
          </a>
          <a href="#handbook" className="hover:text-white transition-colors">
            {t('دليل السائح', 'Handbook')}
          </a>
        </div>

        {/* Copyright */}
        <div className="text-stone-500 text-center sm:text-left rtl:sm:text-left ltr:sm:text-right">
          © {new Date().getFullYear()} {isAr ? 'مشروع جدة بلس السياحي. جميع الحقوق محفوظة.' : 'Jeddah Plus. All rights reserved.'}
        </div>
      </div>
    </footer>
  );
};
