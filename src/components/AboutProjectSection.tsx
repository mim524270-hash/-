import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Compass, Sparkles, Navigation, Clock, ShieldCheck, Heart } from 'lucide-react';

export const AboutProjectSection: React.FC = () => {
  const { isAr, t } = useLanguage();

  const PILLARS = [
    {
      icon: Clock,
      title: { ar: 'اختصار الوقت والحيرة', en: 'Curated Shortcuts' },
      desc: {
        ar: 'بدلاً من البحث لساعات في مواقع عشوائية، يجمع لك جدة بلس أفضل الأماكن السياحية المجربة التي تهم الزائر فعلياً ويقدمها في مسارات محكمة التوقيت.',
        en: 'Instead of spending hours sifting through unverified lists, Jeddah Plus condenses the highest-rated tourist favorites into streamlined, timed itineraries.'
      }
    },
    {
      icon: Navigation,
      title: { ar: 'تسهيل الوصول والتنقل', en: 'Effortless Navigation' },
      desc: {
        ar: 'ربط مباشر بخرائط جوجل بضغطة زر واحدة لكل معلم، مع توضيح مسافات الأحياء من مطار جدة ونصائح المواقف وسيارات الأجرة لتفادي الاختناقات.',
        en: '1-tap direct Google Maps navigation for each destination, clear airport driving times, and transit advice to avoid local traffic bottlenecks.'
      }
    },
    {
      icon: Sparkles,
      title: { ar: 'نصائح محلية صادقة', en: 'Authentic Local Insights' },
      desc: {
        ar: 'لكل وجهة "نصيحة جدة بلس" الحصرية: أفضل زاوية للتصوير، التوقيت الذهبي للغروب، وتوصيات تذوق القهوة السعودية والمأكولات البحرية الطازجة.',
        en: 'Exclusive insider tips for each landmark: optimal photo vantage points, golden hour sunset timings, and local culinary recommendations.'
      }
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-stone-900 text-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="text-xs font-semibold text-amber-300 uppercase tracking-wider flex items-center gap-2">
            <span>{isAr ? 'عن مشروع جدة بلس' : 'About Jeddah Plus Project'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'رؤية المنصة' : 'Platform Vision'}</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
            {isAr
              ? 'مشروع صُمم ليكون رفيق كل زائر وسائح في عروس البحر'
              : 'Built to be every traveler’s trusted companion in Jeddah'}
          </h2>

          <p className="text-stone-300 text-sm sm:text-base leading-relaxed">
            {isAr
              ? 'انطلق مشروع "جدة بلس" بهدف محدد: تمكين السائحين والزوار من عيش تجربة استثنائية في مدينة جدة بدون إهدار الوقت. نركز على المعالم الأيقونية، والواجهات الساحلية، والكنوز التراثية، مع توفير كل ما يلزم لتصل إليها بكل يسر وسهولة.'
              : 'The Jeddah Plus initiative was founded with one clear mission: empower visitors and tourists to experience the very best of Jeddah effortlessly. We spotlight iconic landmarks, coastal shores, and heritage treasures with direct navigational ease.'}
          </p>
        </div>

        {/* 3 Pillars Bento-Style Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, index) => {
            const Icon = pillar.icon;
            const title = isAr ? pillar.title.ar : pillar.title.en;
            const desc = isAr ? pillar.desc.ar : pillar.desc.en;

            return (
              <div
                key={index}
                className="p-6 sm:p-8 rounded-2xl bg-stone-800/60 border border-stone-700/80 hover:border-amber-400/60 transition-colors space-y-4"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-400 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-white">{title}</h3>
                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                  {desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom Quote & Trust Band */}
        <div className="p-6 bg-stone-800/40 rounded-2xl border border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-6 text-stone-300 text-xs sm:text-sm">
          <div className="flex items-center gap-3">
            <Heart className="w-5 h-5 text-amber-400 shrink-0" />
            <span className="leading-relaxed">
              {isAr
                ? '«جدة كدا إتي وبحر 💛🖤 .. وجدة كدا أهلي وبحر 💚🤍» - تجمعنا عروس البحر الأحمر بحيويتها وشغفها وحفاوتها الحجازية.'
                : '“Jeddah Keda: Itti & Sea · Ahli & Sea” - Welcoming all to the Bride of the Red Sea with passion, heritage, and genuine warmth.'}
            </span>
          </div>

          <div className="flex items-center gap-4 text-xs font-semibold text-amber-400 shrink-0">
            <span>{isAr ? 'دليل محدّث لعام 2026' : 'Updated 2026 Guide'}</span>
            <span aria-hidden="true">·</span>
            <span>{isAr ? 'بيانات وإحداثيات موثقة' : 'Verified Coordinates'}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
