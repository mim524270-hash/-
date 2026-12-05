export interface ItineraryStop {
  spotId: string;
  timeSlot: { ar: string; en: string };
  actionText: { ar: string; en: string };
  transportToNext?: { ar: string; en: string };
}

export interface Itinerary {
  id: string;
  title: { ar: string; en: string };
  subtitle: { ar: string; en: string };
  durationTag: { ar: string; en: string };
  vibeTag: { ar: string; en: string };
  heroImage: string;
  summary: { ar: string; en: string };
  stops: ItineraryStop[];
  totalDistanceKm: number;
  bestDay: { ar: string; en: string };
}

export const CURATED_ITINERARIES: Itinerary[] = [
  {
    id: 'express-24h',
    title: { ar: 'جدة في 24 ساعة (المسار الذهبي)', en: 'Jeddah in 24 Hours (The Golden Trail)' },
    subtitle: {
      ar: 'المسار المختصر لأهم ما يجب رؤيته في عروس البحر الأحمر في يوم واحد مكثف وملهم.',
      en: 'The essential 1-day condensed route taking you through Jeddah’s absolute highlights.'
    },
    durationTag: { ar: 'يوم كامل (12 ساعة)', en: 'Full Day (12 hours)' },
    vibeTag: { ar: 'معالم أساسية وتراث وبحر', en: 'Core Icons & Sea' },
    heroImage: '/src/assets/images/hero_jeddah_waterfront_1793099463785.jpg',
    summary: {
      ar: 'يبدأ هذا المسار بغداء بحري طازج في سوق السمك، تليه جولة ساحلية في كورنيش جدة وقت العصر، ثم رحلة خيالية في تيم لاب للفن الرقمي، وتختتم بالمساء الساحر في أزقة جدة التاريخية البلد وأضواء نافورة الملك فهد.',
      en: 'Begins with fresh seafood lunch, an afternoon coastal stroll at the Corniche, immersive digital wonders at teamLab, and concludes with evening heritage alleyways in Al-Balad and the majestic King Fahd Fountain.'
    },
    totalDistanceKm: 28,
    bestDay: { ar: 'الخميس أو السبت', en: 'Thursday or Saturday' },
    stops: [
      {
        spotId: 'central-fish-market',
        timeSlot: { ar: '12:30 م - 02:00 م', en: '12:30 PM - 02:00 PM' },
        actionText: {
          ar: 'غداء بحري أصيل باختيار سمك الناجل الطازج مع رز الصيادية وسلطة الحمر في البنقلة.',
          en: 'Authentic fresh Red Sea seafood lunch with caramelized sayadiyah rice.'
        },
        transportToNext: { ar: '15 دقيقة بالسيارة إلى تيم لاب بلا حدود', en: '15 min drive to teamLab Borderless' }
      },
      {
        spotId: 'teamlab-borderless',
        timeSlot: { ar: '02:30 م - 04:30 م', en: '02:30 PM - 04:30 PM' },
        actionText: {
          ar: 'جولة استكشافية غامرة في عالم الفن الرقمي والضوء التفاعلي في أحدث متاحف جدة.',
          en: 'Immersive exploration through boundary-free interactive light art.'
        },
        transportToNext: { ar: 'مشياً على الأقدام 3 دقائق إلى قلب البلد', en: '3 min walk into heart of Al-Balad' }
      },
      {
        spotId: 'al-balad-historic',
        timeSlot: { ar: '04:45 م - 07:30 م', en: '04:45 PM - 07:30 PM' },
        actionText: {
          ar: 'مشاهدة إضاءة الفوانيس ورواشين الحجر المرجاني، وشرب الشاي العدني في مقهى سطحي تراثي.',
          en: 'Walk historic UNESCO alleys at sunset, admiring wooden roshans and tea on rooftop.'
        },
        transportToNext: { ar: '12 دقيقة بالسيارة إلى كورنيش الحمراء', en: '12 min drive to Al-Hamra Corniche' }
      },
      {
        spotId: 'king-fahd-fountain',
        timeSlot: { ar: '08:00 م - 09:30 م', en: '08:00 PM - 09:30 PM' },
        actionText: {
          ar: 'الاستمتاع برذاذ وأضواء أطول نافورة في العالم وجلسة استرخاء على الشاطئ.',
          en: 'Evening waterfront relaxation observing the world record illuminated fountain.'
        }
      }
    ]
  },
  {
    id: 'red-sea-escape',
    title: { ar: 'عطلة نهاية أسبوع بحرية وأسلوب حياة', en: 'Red Sea Coastal & Lifestyle Weekend' },
    subtitle: {
      ar: 'للراغبين في الاستجمام البحري، جولات القوارب في أبحر، والمطاعم الفاخرة المطلة على اليخوت.',
      en: 'Designed for maritime recreation, yacht marina dining, and Red Sea leisure.'
    },
    durationTag: { ar: 'عصر ومساء (7 ساعات)', en: 'Afternoon & Evening (7 hrs)' },
    vibeTag: { ar: 'استرخاء فاخر وأنشطة بحرية', en: 'Luxury Leisure & Boating' },
    heroImage: '/src/assets/images/jeddah_yacht_club_marina_1793099465393.jpg',
    summary: {
      ar: 'مسار مخصص للجانب الساحلي العصري؛ استئجار قارب في مياه خليج أبحر الفيروزية، تليها جولة بالممشى البحري وتناول عشاء فاخر في نادي جدة لليخوت والمارينا تحت أضواء اليخوت.',
      en: 'Focused on Jeddah’s maritime lifestyle: private boat charter in Obhur waters, followed by sunset stroll and waterfront dining at the Yacht Club.'
    },
    totalDistanceKm: 16,
    bestDay: { ar: 'الجمعة أو السبت', en: 'Friday or Saturday' },
    stops: [
      {
        spotId: 'sharm-obhur',
        timeSlot: { ar: '03:00 م - 05:30 م', en: '03:00 PM - 05:30 PM' },
        actionText: {
          ar: 'جولة خاصة بالقارب في شرم أبحر لمشاهدة الشعاب المرجانية وغروب الشمس في الأفق البحري.',
          en: 'Private sunset boat cruise on Obhur Bay with scenic coral reef vistas.'
        },
        transportToNext: { ar: '14 دقيقة بالسيارة إلى نادي اليخوت', en: '14 min drive to Jeddah Yacht Club' }
      },
      {
        spotId: 'jeddah-yacht-club',
        timeSlot: { ar: '06:00 م - 09:00 م', en: '06:00 PM - 09:00 PM' },
        actionText: {
          ar: 'ممشى المارينا وتناول العشاء في أحد المطاعم العالمية المطلة على حوض اليخوت.',
          en: 'Marina boardwalk stroll and seaside dinner amidst docked luxury yachts.'
        },
        transportToNext: { ar: '8 دقائق إلى واجهة جدة البحرية', en: '8 min drive to Jeddah Waterfront' }
      },
      {
        spotId: 'jeddah-waterfront',
        timeSlot: { ar: '09:15 م - 11:00 م', en: '09:15 PM - 11:00 PM' },
        actionText: {
          ar: 'مشي مسائي على الجسور المعلقة ومشاهدة المنحوتات الفنية في الهواء الطلق.',
          en: 'Late evening walk on over-water bridges and open-air sculpture trail.'
        }
      }
    ]
  },
  {
    id: 'culture-heritage-trail',
    title: { ar: 'مسار الثقافة وعشاق الفنون المعمارية', en: 'Culture, Arts & Heritage Discovery' },
    subtitle: {
      ar: 'غوص عميق في الهوية الثقافية للحجاز والمتاحف المعاصرة والمجمعات الإبداعية.',
      en: 'Deep dive into Hijazi identity, palatial heritage, and cutting-edge art hubs.'
    },
    durationTag: { ar: 'نصف يوم (6 ساعات)', en: 'Half Day (6 hours)' },
    vibeTag: { ar: 'تاريخ وعمارة وفنون بصرية', en: 'History, Architecture & Art' },
    heroImage: '/src/assets/images/jeddah_albalad_heritage_1793099465732.jpg',
    summary: {
      ar: 'يجمع هذا المسار بين عراقة قصر الطيبات بمقتنياته التاريخية، وتجربة حي جميل المعمارية والفنية المعاصرة، وانتهاءً بأزقة جدة التاريخية وتيم لاب بلا حدود.',
      en: 'Combines the palatial historic grandeur of Tayebat Museum with contemporary creativity at Hayy Jameel and UNESCO Al-Balad.'
    },
    totalDistanceKm: 22,
    bestDay: { ar: 'الأربعاء أو الخميس', en: 'Wednesday or Thursday' },
    stops: [
      {
        spotId: 'tayebat-museum',
        timeSlot: { ar: '03:00 م - 05:00 م', en: '03:00 PM - 05:00 PM' },
        actionText: {
          ar: 'استكشاف أضخم قصر متحفي أهلي ومخطوطات وتراث العمارة الحجازية والإسلامية.',
          en: 'Tour 300 rooms of Arabian history and monumental coral-facade architecture.'
        },
        transportToNext: { ar: '12 دقيقة إلى حي جميل', en: '12 min drive to Hayy Jameel' }
      },
      {
        spotId: 'hayy-jameel',
        timeSlot: { ar: '05:30 م - 07:30 م', en: '05:30 PM - 07:30 PM' },
        actionText: {
          ar: 'معارض الفن المعاصر، فناء المجمع الإبداعي، وزيارة سينما حي المستقلة.',
          en: 'Contemporary art exhibitions, courtyard coffee, and design boutiques.'
        },
        transportToNext: { ar: '18 دقيقة إلى جدة التاريخية', en: '18 min drive to Al-Balad' }
      },
      {
        spotId: 'al-balad-historic',
        timeSlot: { ar: '08:00 م - 10:30 م', en: '08:00 PM - 10:30 PM' },
        actionText: {
          ar: 'التجول الليلي في حارات المظلوم واليمن والشام والتعرف على حرفيي الخشب والمرجان.',
          en: 'Nighttime walk through Al-Balad quarters, visiting craft makers and antique stalls.'
        }
      }
    ]
  },
  {
    id: 'culinary-jeddah-trail',
    title: { ar: 'مسار الذواقة وأشهر مطاعم جدة', en: 'The Epicurean & Iconic Dining Trail' },
    subtitle: {
      ar: 'جولة النكهات الأسطورية: من المندي الحجازي الأصيل وأسماك البحر الأحمر الطازجة إلى البيك العالمي.',
      en: 'The legendary taste trail: authentic Saudi Mandi, fresh Red Sea seafood, and global cult-favorite Al Baik.'
    },
    durationTag: { ar: 'يوم التذوق (8 ساعات)', en: 'Full Culinary Day (8 hrs)' },
    vibeTag: { ar: 'أشهر مطاعم وأكلات جدة', en: 'Top Food & Gastronomy' },
    heroImage: '/src/assets/images/jeddah_twina_seafood_1793121737090.jpg',
    summary: {
      ar: 'مسار صُمم لعشاق الطعام لاختصار أشهر مطابخ ومطاعم جدة؛ انطلاقة بغداء المندي الأصيل في السدة، جولة هضمية وتذوق القهوة في أزقة البلد، عشاء بحري فاخر في منتزه توينا بأبحر، وختام أسطوري بوجبة مسحب البيك.',
      en: 'A food lover’s ultimate itinerary: authentic slow-roasted Mandi at Al Saddah, heritage tea in Al-Balad, fresh Red Sea fish feast at Twina in Obhur, and a late-night Al Baik crispy chicken finale.'
    },
    totalDistanceKm: 26,
    bestDay: { ar: 'الجمعة أو السبت', en: 'Friday or Saturday' },
    stops: [
      {
        spotId: 'al-saddah',
        timeSlot: { ar: '01:00 م - 02:30 م', en: '01:00 PM - 02:30 PM' },
        actionText: {
          ar: 'غداء المندي السعودي الأصيل بلحم الخروف الطازج المطهو بالتنور مع أرز البشاور والدقوس الحار.',
          en: 'Authentic Saudi pit-roasted lamb Mandi lunch with saffron basmati rice.'
        },
        transportToNext: { ar: '18 دقيقة إلى أزقة جدة التاريخية', en: '18 min drive to Historic Al-Balad' }
      },
      {
        spotId: 'al-balad-historic',
        timeSlot: { ar: '03:30 م - 06:00 م', en: '03:30 PM - 06:00 PM' },
        actionText: {
          ar: 'جولة مشي خفيفة وتناول القهوة السعودية بالهيل والتمر في المقاهي التراثية المطلة على الرواشين.',
          en: 'Afternoon stroll and spiced Saudi coffee with dates in heritage roshan cafes.'
        },
        transportToNext: { ar: '25 دقيقة شمالاً إلى أبحر وتوينا للمأكولات البحرية', en: '25 min drive north to Twina Obhur' }
      },
      {
        spotId: 'twina-seafood',
        timeSlot: { ar: '07:00 م - 09:30 م', en: '07:00 PM - 09:30 PM' },
        actionText: {
          ar: 'عشاء بحري فاخر باختيار سمك الناجل المقرمش وطواجن الجمبري مع نسيم البحر الأحمر في أبحر.',
          en: 'Fine Red Sea seafood dinner featuring crisp Najel fish and shrimp tagines.'
        },
        transportToNext: { ar: '20 دقيقة إلى كورنيش الأندلس', en: '20 min drive to Al-Andalus Corniche' }
      },
      {
        spotId: 'al-baik',
        timeSlot: { ar: '10:15 م - 11:15 م', en: '10:15 PM - 11:15 PM' },
        actionText: {
          ar: 'ختام الرحلة بتجربة مسحب البيك الحراق وصلصة الثوم الشهيرة التي يعشقها الملايين.',
          en: 'Wrap up with Jeddah’s famous spicy Al Baik chicken and garlic dip.'
        }
      }
    ]
  }
];
