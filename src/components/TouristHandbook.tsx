import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import {
  Sun,
  Car,
  CreditCard,
  HeartHandshake,
  Train,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';

export const TouristHandbook: React.FC = () => {
  const { isAr, t } = useLanguage();

  const TIPS = [
    {
      icon: Sun,
      title: { ar: 'أفضل أوقات الزيارة والطقس', en: 'Best Times to Visit & Weather' },
      desc: {
        ar: 'تتميز جدة بأجواء ساحلية معتدلة ورائعة من نوفمبر حتى إبريل. في أشهر الصيف، تكون الأنشطة المسائية والمتاحف المكيفة (مثل تيم لاب وحي جميل) ومراكز التسوق هي الخيار الأمثل.',
        en: 'Jeddah boasts pleasant coastal weather from November to April. In summer months, evenings, air-conditioned museums (teamLab, Hayy Jameel), and coastal yacht clubs are prime.'
      }
    },
    {
      icon: Car,
      title: { ar: 'المواصلات وسيارات الأجرة', en: 'Getting Around & Ridesharing' },
      desc: {
        ar: 'تطبيقات أوبر (Uber) وكريم (Careem) وبولت (Bolt) تعمل على مدار الساعة وتعتبر الوسيلة الأسهل للسياح للوصول مباشرة إلى أي معلم دون عناء البحث عن مواقف في المناطق الحيوية.',
        en: 'Ridesharing apps (Uber, Careem, Bolt) operate 24/7 and are by far the smoothest option for tourists to reach popular spots without parking hassles.'
      }
    },
    {
      icon: Train,
      title: { ar: 'قطار الحرمين السريع', en: 'Haramain High-Speed Railway' },
      desc: {
        ar: 'يربط مطار الملك عبدالعزيز الدولي مباشرة بمكة المكرمة (50 دقيقة) والمدينة المنورة (ساعتان) بسرعة 300 كم/ساعة، مما يجعل جدة نقطة انطلاق مثالية للرحلات التراثية والدينية.',
        en: 'Connects Jeddah Airport directly to Makkah (50 mins) and Madinah (2 hours) at 300 km/h, making Jeddah the premier gateway for coastal and heritage travel.'
      }
    },
    {
      icon: CreditCard,
      title: { ar: 'الدفع الإلكتروني (100% رقمي)', en: '100% Cashless Convenience' },
      desc: {
        ar: 'المملكة من أكثر دول العالم اعتماداً على الدفع الرقمي. جميع المقاهي الشعبية، سيارات الأجرة، والبسطات التراثية تقبل أبل باي (Apple Pay) وبطاقات مدى وفيزا وماستركارد.',
        en: 'Saudi Arabia is virtually cashless. Every heritage souq stall, coastal cafe, and taxi accepts Apple Pay, Visa, Mastercard, and contactless cards.'
      }
    },
    {
      icon: HeartHandshake,
      title: { ar: 'الحفاوة الحجازية وشغف البحر والرياضة', en: 'Hijazi Warmth & Sports Culture' },
      desc: {
        ar: 'سواء كنت تردد بحماس "جدة كدا إتي وبحر!" أو "جدة كدا أهلي وبحر!"، ستعيش في جدة أجواء استثنائية تجمع حماس ديربي البحر وشغف الرياضة مع كرم الضيافة بالقهوة السعودية والتمر في كل زاوية.',
        en: 'Whether cheering "Jeddah Keda: Itti & Sea" or "Ahli & Sea", you’ll experience thrilling sports passion and genuine Hijazi hospitality with Saudi coffee and dates wherever you go.'
      }
    }
  ];

  return (
    <section id="handbook" className="py-16 sm:py-24 bg-white border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="max-w-2xl">
          <div className="text-xs font-semibold text-amber-800 uppercase tracking-wider mb-2 flex items-center gap-2">
            <span>{isAr ? 'دليل السائح العملي' : 'Essential Tourist Handbook'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'إرشادات السفر' : 'Practical Travel Tips'}</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-stone-900 tracking-tight leading-tight">
            {isAr
              ? 'كل ما تحتاج معرفته قبل انطلاق رحلتك في جدة'
              : 'Everything you need to know before stepping out in Jeddah'}
          </h2>
          <p className="mt-3 text-stone-600 text-sm sm:text-base leading-relaxed">
            {isAr
              ? 'معلومات موثوقة وموجزة حول الطقس، المواصلات، وسائل الدفع، وثقافة المدينة لتجربة سفر مريحة وخالية من المفاجآت.'
              : 'Clear, reliable advice on local climate, transport options, cashless payments, and cultural etiquette for a smooth trip.'}
          </p>
        </div>

        {/* Tips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TIPS.map((tip, index) => {
            const Icon = tip.icon;
            const title = isAr ? tip.title.ar : tip.title.en;
            const desc = isAr ? tip.desc.ar : tip.desc.en;

            return (
              <div
                key={index}
                className="p-6 bg-stone-50 rounded-2xl border border-stone-200 hover:border-amber-300 transition-all flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-base text-stone-900">{title}</h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
