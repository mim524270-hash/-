export interface Spot {
  id: string;
  name: { ar: string; en: string };
  shortDesc: { ar: string; en: string };
  fullDesc: { ar: string; en: string };
  category: 'heritage' | 'waterfront' | 'culture' | 'leisure' | 'food';
  district: { ar: string; en: string };
  image: string;
  rating: number;
  reviewsCount: number;
  duration: { ar: string; en: string };
  bestTime: { ar: string; en: string };
  price: { ar: string; en: string; isFree: boolean };
  googleMapsUrl: string;
  coordinates: { lat: number; lng: number };
  insiderTip: { ar: string; en: string };
  tags: { ar: string[]; en: string[] };
  transportTip: { ar: string; en: string };
  highlight: { ar: string; en: string };
}

export const CATEGORIES = [
  { id: 'all', labelAr: 'الكل', labelEn: 'All Spots' },
  { id: 'waterfront', labelAr: 'الواجهات البحرية', labelEn: 'Waterfront & Sea' },
  { id: 'food', labelAr: 'أبرز المطاعم والمأكولات', labelEn: 'Top Restaurants & Food' },
  { id: 'heritage', labelAr: 'التراث والتاريخ', labelEn: 'Historic & Heritage' },
  { id: 'culture', labelAr: 'الفنون والمتاحف', labelEn: 'Arts & Culture' },
  { id: 'leisure', labelAr: 'الترفيه واليخوت', labelEn: 'Leisure & Marinas' },
] as const;

export const JEDDAH_SPOTS: Spot[] = [
  {
    id: 'al-balad-historic',
    name: { ar: 'جدة التاريخية (البلد)', en: 'Historic Jeddah (Al-Balad)' },
    shortDesc: {
      ar: 'موقع التراث العالمي لليونسكو، أزقة عريقة تحتضن بيوت الحجر المرجاني والرواشين الخشبية الأصيلة.',
      en: 'UNESCO World Heritage site with coral-stone tower houses and handcrafted wooden roshan balconies.'
    },
    fullDesc: {
      ar: 'قلب جدة النابض بالتاريخ منذ قرون. تمتاز بمبانيها الحجازية الفريدة المشيدة بالحجر المنقبي والمرجان، مع شرفات الرواشين الخشبية المحفورة بدقة متناهية. تضم بيت نصيف، وزوايا الحرفيين، والمقاهي التراثية التي تقدم القهوة السعودية والشاي العدني اللذيذ.',
      en: 'The centuries-old soul of Jeddah. Renowned for multi-story coral-limestone mansions with ornate teakwood roshan balconies. Explore Beit Nassif, artisan alleyways, antique markets, and atmospheric rooftop cafes serving Saudi coffee.'
    },
    category: 'heritage',
    district: { ar: 'وسط البلد', en: 'Al-Balad Center' },
    image: '/src/assets/images/jeddah_albalad_heritage_1793099465732.jpg',
    rating: 4.9,
    reviewsCount: 14200,
    duration: { ar: '3 - 4 ساعات', en: '3 - 4 hours' },
    bestTime: { ar: 'قبل الغروب وحتى منتصف الليل', en: 'Late afternoon to midnight' },
    price: { ar: 'دخول مجاني للمنطقة', en: 'Free entry to the district', isFree: true },
    googleMapsUrl: 'https://maps.google.com/?q=Historic+Jeddah+Al+Balad',
    coordinates: { lat: 21.4858, lng: 39.1866 },
    insiderTip: {
      ar: 'ابدأ جولتك من باب جديد قبل أذان المغرب بساعة لتشهد إضاءة الفوانيس التراثية، ولا تفوّت تجربة الشاي بالنعناع في مقهى تراثي.',
      en: 'Start at Bab Jadeed one hour before sunset to see the historic lanterns illuminate, and enjoy mint tea at an authentic rooftop.'
    },
    tags: {
      ar: ['يونسكو', 'تاريخي', 'تصوير', 'مقاهي شعبية', 'مشياً على الأقدام'],
      en: ['UNESCO', 'Historic', 'Photography', 'Heritage Cafes', 'Walkable']
    },
    transportTip: {
      ar: 'تتوفر مواقف سيارات مخصصة عند باب جديد، ويُفضل استخدام سيارات الأجرة لأن الأزقة مخصصة للمشاة فقط.',
      en: 'Designated parking exists at Bab Jadeed. Taxis are recommended as internal alleys are pedestrian-only.'
    },
    highlight: { ar: 'أكبر متحف مفتوح للعمارة الحجازية الأصيلة في العالم', en: 'World-famous open-air museum of Hijazi coral architecture' }
  },
  {
    id: 'jeddah-waterfront',
    name: { ar: 'واجهة جدة البحرية (الكورنيش الجديد)', en: 'Jeddah Waterfront Corniche' },
    shortDesc: {
      ar: 'ممشى ساحلي عصري بطول يتجاوز 4.5 كم يضم مجسمات فنية عالمية، ومسارات للدراجات، وإطلالات بحرية بانورامية.',
      en: 'A scenic 4.5km coastal promenade featuring public sculptures, cycling tracks, and panoramic Red Sea views.'
    },
    fullDesc: {
      ar: 'وجهة الاسترخاء الأولى لسكان وزوار جدة. تتميز بمسارات مظللة للمشاة، ومناطق ألعاب تفاعلية، وجسور مشاة معلقة فوق مياه البحر الأحمر، ومجموعة نادرة من المنحوتات الفنية لأشهر فناني العالم مثل هنري مور وفيكتور فازاريلي.',
      en: 'The premier coastal recreational hub in the kingdom. Features shaded pedestrian lanes, dedicated cycling tracks, over-water observation bridges, and open-air public art by international sculptors like Henry Moore and Joan Miró.'
    },
    category: 'waterfront',
    district: { ar: 'حي الشاطئ', en: 'Al-Shati District' },
    image: '/src/assets/images/hero_jeddah_waterfront_1793099463785.jpg',
    rating: 4.8,
    reviewsCount: 22800,
    duration: { ar: '2 - 3 ساعات', en: '2 - 3 hours' },
    bestTime: { ar: 'وقت الغروب والمساء', en: 'Golden hour sunset & evening' },
    price: { ar: 'مجاني للعامة', en: 'Free public access', isFree: true },
    googleMapsUrl: 'https://maps.google.com/?q=Jeddah+Corniche+Waterfront',
    coordinates: { lat: 21.5714, lng: 39.1098 },
    insiderTip: {
      ar: 'استأجر دراجة هوائية ذكية عند المدخل الشمالي واستمتع بركوبها بالتزامن مع غروب الشمس في البحر الأحمر.',
      en: 'Rent an on-demand smart bicycle at the north gate and ride as the sun dips into the Red Sea horizon.'
    },
    tags: {
      ar: ['بحر', 'عائلي', 'رياضة ومشي', 'فنون عامة', 'غروب'],
      en: ['Sea View', 'Family Friendly', 'Cycling & Walking', 'Public Art', 'Sunset']
    },
    transportTip: {
      ar: 'مواقف مجانية واسعة على طول طريق الكورنيش، وسهولة الوصول لسيارات أوبر عند البوابات المرقمة.',
      en: 'Abundant designated parking along Corniche Road with clear numbered pickup points for rideshares.'
    },
    highlight: { ar: 'أجمل إطلالة غروب على ساحل البحر الأحمر ومسارات مشاة فسيحة', en: 'Pristine Red Sea sunsets and award-winning pedestrian infrastructure' }
  },
  {
    id: 'jeddah-yacht-club',
    name: { ar: 'نادي جدة لليخوت والمارينا', en: 'Jeddah Yacht Club & Marina' },
    shortDesc: {
      ar: 'مرسى يخوت فاخر بتصميم معماري يحاكي أشرعة المراكب، ومطاعم عالمية راقية مطلة على حوض الميناء.',
      en: 'World-class marina featuring modern sail-inspired architecture and fine dining along the water.'
    },
    fullDesc: {
      ar: 'تحفة معمارية ساحلية تجمع بين أسلوب الحياة العصري ورفاهية البحر الأحمر. يحتضن ممشى المارينا أرقى المطاعم والمقاهي العالمية مع إطلالة مباشرة على اليخوت الفاخرة، بالإضافة إلى برج المراقبة الأيقوني بتصميمه الانسيابي.',
      en: 'A premier lifestyle and maritime destination overlooking turquoise waters. The marina promenade hosts Michelin-caliber international restaurants and sleek cafes alongside visiting luxury yachts, crowned by an iconic sail-shaped lighthouse.'
    },
    category: 'leisure',
    district: { ar: 'شمال الكورنيش', en: 'North Corniche' },
    image: '/src/assets/images/jeddah_yacht_club_marina_1793099465393.jpg',
    rating: 4.8,
    reviewsCount: 6100,
    duration: { ar: '2 - 3 ساعات', en: '2 - 3 hours' },
    bestTime: { ar: 'المساء (من 6:00 م حتى 12:00 ص)', en: 'Evening (6:00 PM – Midnight)' },
    price: { ar: 'الدخول مجاني للممشى (المطاعم حسب الطلب)', en: 'Free promenade entry (dining at menu rates)', isFree: true },
    googleMapsUrl: 'https://maps.google.com/?q=Jeddah+Yacht+Club',
    coordinates: { lat: 21.6322, lng: 39.1023 },
    insiderTip: {
      ar: 'احجز طاولة على التيراس الخارجي قبل الغروب بـ 45 دقيقة للاستمتاع بانعكاس الشفق على صفحة الماء.',
      en: 'Reserve an outdoor terrace table 45 minutes prior to sunset to watch the twilight reflections over the marina.'
    },
    tags: {
      ar: ['يخوت', 'مطاعم فاخرة', 'جلسات راقية', 'إطلالة بحرية'],
      en: ['Yachts', 'Fine Dining', 'Scenic Ambience', 'Sea Views']
    },
    transportTip: {
      ar: 'خدمة صف السيارات (فاليه) متوفرة عند المدخل الرئيسي، ومواقف إلكترونية منظمة.',
      en: 'Valet parking available at the main drop-off with organized smart parking bays.'
    },
    highlight: { ar: 'أفخم مرسى بحري على البحر الأحمر مع نخبة المطاعم الحائزة على جوائز', en: 'Top-tier Red Sea marina with celebrated culinary and leisure venues' }
  },
  {
    id: 'teamlab-borderless',
    name: { ar: 'تيم لاب بلا حدود جدة', en: 'teamLab Borderless Jeddah' },
    shortDesc: {
      ar: 'أول متحف رقمي غامر في الشرق الأوسط، يضم أكثر من 80 عملاً فنياً تفاعلياً ثلاثي الأبعاد بلا حدود.',
      en: 'The first immersive digital art museum in the Middle East, with 80+ dynamic boundary-free artworks.'
    },
    fullDesc: {
      ar: 'تجربة بصرية مذهلة في منطقة جدة التاريخية تمتد على مساحة 10,000 متر مربع. تتنقل الأعمال الفنية وتتفاعل مع الزوار وتتداخل مع الأعمال الأخرى لتخلق عالماً سحرياً متواصلاً يجمع بين الطبيعة والضوء والتكنولوجيا المتطورة.',
      en: 'A transformative 10,000 sqm museum nestled by Historic Jeddah. Artworks move out of rooms, communicate with other works, influence one another, and seamlessly intermingle with visitors in real-time.'
    },
    category: 'culture',
    district: { ar: 'جدة التاريخية (البلد)', en: 'Al-Balad Heritage' },
    image: '/src/assets/images/jeddah_teamlab_culture_1793099466501.jpg',
    rating: 4.9,
    reviewsCount: 8900,
    duration: { ar: '2 - 3 ساعات', en: '2 - 3 hours' },
    bestTime: { ar: 'ظهراً أو عصراً لتفادي الازدحام', en: 'Early afternoon or weekday slots' },
    price: { ar: 'تذكرة دخول تبدأ من 150 ريال', en: 'Tickets from 150 SAR', isFree: false },
    googleMapsUrl: 'https://maps.google.com/?q=teamLab+Borderless+Jeddah',
    coordinates: { lat: 21.4885, lng: 39.1821 },
    insiderTip: {
      ar: 'ارتدِ ملابس ذات ألوان فاتحة أو بيضاء لتنعكس عليها إسقاطات الزهور والضوء بشكل ساحر في الصور.',
      en: 'Wear white or light-toned clothing so that the dynamic floral light projections reflect onto you in photos.'
    },
    tags: {
      ar: ['فن رقمي', 'تفاعلي', 'تجربة غامرة', 'عائلات وشباب', 'مكيفة'],
      en: ['Digital Art', 'Interactive', 'Immersive', 'All Ages', 'Indoor AC']
    },
    transportTip: {
      ar: 'احجز التذاكر مسبقاً عبر الإنترنت وحدد موعد الوصول بدقة لتجنب طوابير الانتظار.',
      en: 'Book tickets online in advance and arrive within your reserved time slot.'
    },
    highlight: { ar: 'وجهة فنية عالمية تجعل من زائرها جزءاً حياً من اللوحات الضوئية', en: 'Global digital art marvel where visitors physically interact with living light' }
  },
  {
    id: 'sharm-obhur',
    name: { ar: 'شرم أبحر والرحلات البحرية', en: 'Sharm Obhur & Marine Cruises' },
    shortDesc: {
      ar: 'خليج بحري ساحر بمياهه الفيروزية الصافية، مركز تأجير القوارب، اليخوت، ورياضات الغوص وركوب الأمواج.',
      en: 'A tranquil turquoise coastal inlet, the capital of boat rentals, private yachts, diving, and water sports.'
    },
    fullDesc: {
      ar: 'الملاذ البحري المفضل لعشاق المغامرة والاسترخاء في جدة. يمكنك استئجار قارب خاص لجولة بحرية في أعماق البحر الأحمر، أو ممارسة السباحة والغطس واستكشاف الشعاب المرجانية البكر، أو الاستمتاع بمقاهي الشاطئ الهادئة.',
      en: 'Jeddah’s marine playground known for crystal waters and pristine coral reefs. Visitors can charter private boats for sandbar excursions, scuba dive along dramatic marine drop-offs, or unwind in serene coastal beach lounges.'
    },
    category: 'waterfront',
    district: { ar: 'أبحر الشمالية والجنوبية', en: 'North & South Obhur' },
    image: '/src/assets/images/jeddah_obhur_coastal_1793099466099.jpg',
    rating: 4.7,
    reviewsCount: 9400,
    duration: { ar: '3 - 5 ساعات', en: '3 - 5 hours' },
    bestTime: { ar: 'الصباح الباكر للأنشطة، وعصراً للقوارب', en: 'Morning for diving, afternoon for boat trips' },
    price: { ar: 'الجولات البحرية حسب نوع القارب', en: 'Cruises vary by boat size', isFree: false },
    googleMapsUrl: 'https://maps.google.com/?q=Sharm+Obhur+Jeddah',
    coordinates: { lat: 21.7102, lng: 39.1245 },
    insiderTip: {
      ar: 'احجز جولة قارب وقت الغروب تمر تحت جسر أبحر المعلق لتشاهد الإضاءة الليلية الرائعة للجسر فوق الخليج.',
      en: 'Book a sunset boat cruise that sails under the Obhur suspension bridge to view its evening architectural glow.'
    },
    tags: {
      ar: ['قوارب', 'غوص', 'شواطئ', 'مغامرات بحرية', 'شعاب مرجانية'],
      en: ['Boating', 'Diving', 'Beaches', 'Water Sports', 'Coral Reefs']
    },
    transportTip: {
      ar: 'تبعد حوالي 25 دقيقة من مطار جدة شمالاً، وتتوافر مراسي متعددة مثل مرسى الأحلام ومرسى الأندلس.',
      en: '25 min drive north from the airport; accessible via recognized marinas like Al-Ahlam Marina.'
    },
    highlight: { ar: 'عاصمة الرياضات البحرية والرحلات الخاصة في البحر الأحمر', en: 'Hub for Red Sea nautical adventures, coral dives, and private sandbar cruises' }
  },
  {
    id: 'king-fahd-fountain',
    name: { ar: 'نافورة الملك فهد (أطول نافورة في العالم)', en: "King Fahd's Fountain" },
    shortDesc: {
      ar: 'أعلى نافورة مائية في العالم تقذف مياه البحر بارتفاع يصل إلى 312 متراً، معلم أيقوني يزين سماء جدة.',
      en: "The world's tallest water fountain, shooting Red Sea water over 312 meters high into the coastal sky."
    },
    fullDesc: {
      ar: 'أحد أشهر رموز مدينة جدة المعترف به عالمياً. تم ضخ مياه البحر عبر مضخات جبارة لتصل إلى ارتفاع يتجاوز برج إيفل، وتضاء في المساء بأكثر من 500 كشاف ضوئي ضخم يقدم مشهداً بصرياً أخاذاً يمكن رؤيته من معظم شواطئ المدينة.',
      en: 'An iconic engineering wonder and Jeddah signature. Pumping seawater up to 312 meters into the atmosphere with sheer elegance. Illuminated after dusk by over 500 high-intensity floodlights, providing a breathtaking view along the Hamra corniche.'
    },
    category: 'waterfront',
    district: { ar: 'حي الحمراء', en: 'Al-Hamra District' },
    image: '/src/assets/images/hero_jeddah_waterfront_1793099463785.jpg',
    rating: 4.9,
    reviewsCount: 31000,
    duration: { ar: 'ساعة إلى ساعتين', en: '1 - 2 hours' },
    bestTime: { ar: 'بعد صلاة المغرب وليلاً', en: 'Sunset and nighttime' },
    price: { ar: 'مشاهدة مجانية من الكورنيش', en: 'Free viewing from promenade', isFree: true },
    googleMapsUrl: 'https://maps.google.com/?q=King+Fahd%27s+Fountain+Jeddah',
    coordinates: { lat: 21.5169, lng: 39.1554 },
    insiderTip: {
      ar: 'أفضل زاوية لالتقاط الصور هي من ممشى كورنيش الحمراء بجوار مقهى مطل مع تناول القهوة والمكسرات الطازجة.',
      en: 'Best vantage point for photography is along Al-Hamra Corniche boardwalk with an outdoor coffee seat.'
    },
    tags: {
      ar: ['معلم عالمي', 'تصوير', 'مجاني', 'إطلالة ليلية'],
      en: ['World Record', 'Photography', 'Free View', 'Night Views']
    },
    transportTip: {
      ar: 'يمكنك إيقاف السيارة في مواقف كورنيش الأندلس والمشي 3 دقائق إلى الممشى الساحلي.',
      en: 'Park along Al-Andalus Corniche parking lots and stroll directly to the shoreline.'
    },
    highlight: { ar: 'مسجلة في موسوعة غينيس كأعلى نافورة في العالم بارتفاع 312 متراً', en: 'Guinness World Record holder for the tallest fountain globally' }
  },
  {
    id: 'hayy-jameel',
    name: { ar: 'حي جميل للفنون والإبداع', en: 'Hayy Jameel Creative Hub' },
    shortDesc: {
      ar: 'المجمع الثقافي الإبداعي المستقل الأول في جدة، يضم صالات عرض معاصرة، وسينما مستقلة، ومتاجر تصميم.',
      en: 'Jeddah’s bespoke arts and creative complex, hosting modern galleries, indie cinema, and design studios.'
    },
    fullDesc: {
      ar: 'مساحة عصرية صُممت لتكون ملتقى للفنانين والمبدعين والجمهور. يتميز بتصميمه المعماري الفائز بجوائز دولية والمستوحى من الأفنية العربية التقليدية، ويحتوي على صالات معارض دورية، ومسرح سينما مستقل، ومكتبة، واستوديوهات حرفية.',
      en: 'A 17,000 sqm dedicated cultural complex crafted around a central courtyard. Features exhibitions by regional and international contemporary artists, Hayy Cinema (the kingdom’s first bespoke indie film center), design studios, and artisan culinary shops.'
    },
    category: 'culture',
    district: { ar: 'حي المحمدية', en: 'Al-Mohammadiyyah' },
    image: '/src/assets/images/jeddah_teamlab_culture_1793099466501.jpg',
    rating: 4.8,
    reviewsCount: 4200,
    duration: { ar: '2 - 3 ساعات', en: '2 - 3 hours' },
    bestTime: { ar: 'عصراً ومساءً (الأربعاء إلى الأحد)', en: 'Afternoon & evening (Wed-Sun)' },
    price: { ar: 'دخول صالات المعارض مجاني', en: 'Free gallery admission', isFree: true },
    googleMapsUrl: 'https://maps.google.com/?q=Hayy+Jameel+Jeddah',
    coordinates: { lat: 21.6148, lng: 39.1432 },
    insiderTip: {
      ar: 'تحقق من جدول عروض سينما حي للأفلام الوثائقية والمستقلة، واستمتع بالمعجنات الطازجة في مقهى الفناء المركزي.',
      en: 'Check the Hayy Cinema indie screening schedule, and savor artisanal bakery treats in the open courtyard.'
    },
    tags: {
      ar: ['فن معاصر', 'سينما مستقلة', 'عمارة حديثة', 'ثقافة', 'ورش عمل'],
      en: ['Contemporary Art', 'Indie Cinema', 'Modern Architecture', 'Culture', 'Workshops']
    },
    transportTip: {
      ar: 'مواقف أرضية متوفرة في المبنى مع سهولة الوصول عبر طريق المدينة وطريق الملك.',
      en: 'Underground parking available in-building with easy access from Madinah Road.'
    },
    highlight: { ar: 'المركز الفني والسينمائي المستقل الأبرز في المملكة بتصميم معماري رائد', en: 'Leading contemporary creative hub & independent cultural cinema venue' }
  },
  {
    id: 'tayebat-museum',
    name: { ar: 'متحف مدينة الطيبات العالمية للعلوم والمعرفة', en: 'Al-Tayebat International Museum' },
    shortDesc: {
      ar: 'قصر متحفي مهيب على الطراز الحجازي يضم أكثر من 60 ألف قطعة أثرية تروي تاريخ شبه الجزيرة العربية.',
      en: 'A palatial museum constructed in classic Hijazi style, holding 60,000+ historical artifacts.'
    },
    fullDesc: {
      ar: 'صرح تراثي متكامل يمتد على عدة مبانٍ متصلة مشيدة بأروع فنون العمارة الإسلامية والحجازية. يحوي 300 قاعة عرض تضم مخطوطات نادرة، وعملات قديمة، وأزياء تراثية لمختلف مناطق المملكة، مع مجسمات تجسد أسواق الحجاز التاريخية.',
      en: 'A multi-building complex capturing centuries of Arabian civilization and Islamic history. Across 300 rooms, explore rare manuscripts, ancient currency, bedouin handicrafts, regional costumes, and lifelike historical market recreations.'
    },
    category: 'heritage',
    district: { ar: 'حي الفيصلية', en: 'Al-Faisaliyyah' },
    image: '/src/assets/images/jeddah_albalad_heritage_1793099465732.jpg',
    rating: 4.7,
    reviewsCount: 5800,
    duration: { ar: '2 - 3 ساعات', en: '2 - 3 hours' },
    bestTime: { ar: 'الفترة الصباحية (9:00 ص) أو العصر', en: 'Morning 9:00 AM or late afternoon' },
    price: { ar: 'تذكرة دخول 80 ريال', en: 'Tickets 80 SAR', isFree: false },
    googleMapsUrl: 'https://maps.google.com/?q=Al+Tayebat+International+City+Jeddah',
    coordinates: { lat: 21.5791, lng: 39.1834 },
    insiderTip: {
      ar: 'المبنى من الخارج بحد ذاته تحفة معمارية رائعة للتصوير بهياكله المتدرجة ورواشينه الخشبية المنحوتة.',
      en: 'The exterior architecture alone is a marvel for photography with tiered coral-toned towers and roshans.'
    },
    tags: {
      ar: ['تاريخي', 'متحف ضخم', 'مخطوطات', 'تراث إسلامي', 'عمارة حجازية'],
      en: ['Historical', 'Extensive Museum', 'Manuscripts', 'Islamic Heritage', 'Architecture']
    },
    transportTip: {
      ar: 'يقع في قلب حي الفيصلية، وتتوفر مواقف خارجية فسيحة أمام بوابات المتحف.',
      en: 'Located in Al-Faisaliyyah with spacious exterior parking right outside the gates.'
    },
    highlight: { ar: 'أضخم وأشمل متحف أهلي يوثق تراث وثقافات الحجاز والجزيرة العربية', en: 'Largest private heritage museum documenting Arabian and Islamic history' }
  },
  {
    id: 'central-fish-market',
    name: { ar: 'سوق السمك المركزي والمطاعم البحرية (البنقلة)', en: 'Central Fish Market (Al-Bangalah)' },
    shortDesc: {
      ar: 'أكبر سوق للمأكولات البحرية الطازجة على البحر الأحمر، تجربة حيوية لشراء وطهي أسماك الناجل والهامور فوراً.',
      en: 'Jeddah’s historic fish harbor market; pick fresh catch like Red Sea Najel and have it cooked on the spot.'
    },
    fullDesc: {
      ar: 'تجربة حجازية أصيلة لا تكتمل زيارة جدة بدونها. يصل صيد الصيادين يومياً في ساعات الصباح الباكر، حيث تتلألأ أسماك الناجل والحريد والهامور والجمبري. يمكنك اختيار صيدك بالوزن والتوجه مباشرة إلى صالات الطهي الملحقة لتناوله مقلياً أو مشوياً مع رز الصيادية وطحينة السمسم الحارة.',
      en: 'A quintessential local culinary journey. Fishermen dock daily with prized Red Sea Najel (coral trout), grouper, parrotfish, and giant prawns. Select your fresh catch and take it to the on-site cooking hall to be grilled or fried with traditional Sayadiyah rice and tahini sauce.'
    },
    category: 'food',
    district: { ar: 'حي البغدادية الغربية', en: 'West Baghdadiyah' },
    image: '/src/assets/images/jeddah_obhur_coastal_1793099466099.jpg',
    rating: 4.6,
    reviewsCount: 11200,
    duration: { ar: '1.5 - 2 ساعة', en: '1.5 - 2 hours' },
    bestTime: { ar: 'وقت الغداء (12:30 م إلى 3:30 م)', en: 'Lunchtime (12:30 PM - 3:30 PM)' },
    price: { ar: 'حسب وزن السمك المختار والطهي', en: 'Based on fish weight & cooking', isFree: false },
    googleMapsUrl: 'https://maps.google.com/?q=Central+Fish+Market+Jeddah',
    coordinates: { lat: 21.5032, lng: 39.1764 },
    insiderTip: {
      ar: 'اطلب سمك الناجل الحر مشوياً مع رز صيادية وسلطة حمر وطحينة، واحرص على الحضور قبل الساعة 2 ظهراً لتفادي نفاذ الصيد المميز.',
      en: 'Order Red Sea Najel grilled with traditional dark caramelized Sayadiyah rice and tamarind (Humar) sauce.'
    },
    tags: {
      ar: ['مأكولات بحرية', 'تجربة محلية', 'غداء طازج', 'صيادية حجازية'],
      en: ['Seafood', 'Authentic Food', 'Fresh Lunch', 'Sayadiyah Rice']
    },
    transportTip: {
      ar: 'قريب جداً من الكورنيش وجدة التاريخية، ومواقف السيارات متوفرة في الساحة الجنوبية للسوق.',
      en: 'Moments away from Al-Balad and Corniche; dedicated parking in south plaza.'
    },
    highlight: { ar: 'الوجهة الأولى لتذوق أسماك البحر الأحمر الطازجة بالطريقة الجداوية الشعبية', en: 'The quintessential spot to savor freshly caught Red Sea fish' }
  },
  {
    id: 'twina-seafood',
    name: { ar: 'مطاعم ومنتزه توينا للمأكولات البحرية', en: 'Twina Coastal Seafood Restaurant & Park' },
    shortDesc: {
      ar: 'أرقى مطعم بحري متكامل في جدة؛ يقدم أسماك البحر الأحمر الطازجة كالناجل والهامور في أجواء ساحلية خيالية.',
      en: 'Jeddah’s flagship luxury seafood destination featuring fresh Red Sea catch in a stunning coastal garden setting.'
    },
    fullDesc: {
      ar: 'وجهة الضيافة البحرية الأولى على مستوى المملكة. يمتاز بتقديم تجربة استثنائية تبدأ باختيار الأسماك الحية والطازجة المعروضة على الجليد، مروراً باختيار طريقة الطهي المفضلة (مشوي على الفحم، مقلي، طاجن حُمَر بالفرن)، وتقديمها في جلسات خارجية مطلة على النوافير والمساحات الخضراء أو البحر، مع خدمة ملكية وضيافة حجازية رفيعة.',
      en: 'The gold standard for seafood dining in Jeddah. Guests personally select fresh Red Sea treasures—prized Najel (coral trout), Hamour, and jumbo lobster—from an iced display. Expert chefs prepare them charcoal-grilled, deep-fried to crisp perfection, or simmered in authentic claypot tamarind stews, served in tranquil open-air coastal pavilions.'
    },
    category: 'food',
    district: { ar: 'أبحر الشمالية / طريق الكورنيش', en: 'North Obhur / Corniche Way' },
    image: '/src/assets/images/jeddah_twina_seafood_1793121737090.jpg',
    rating: 4.8,
    reviewsCount: 19500,
    duration: { ar: '2 - 3 ساعات', en: '2 - 3 hours' },
    bestTime: { ar: 'وقت الغداء المتأخر أو العشاء مع نسيم البحر', en: 'Late lunch or evening sea breeze dining' },
    price: { ar: 'متوسط إلى مرتفع (120 - 220 ريال للشخص)', en: 'Fine casual (120 - 220 SAR/person)', isFree: false },
    googleMapsUrl: 'https://maps.google.com/?q=Twina+Park+Obhur+Jeddah',
    coordinates: { lat: 21.7289, lng: 39.1176 },
    insiderTip: {
      ar: 'اطلب سمك الناجل مقلي ومقرمش، وطاجن الجمبري بالجبن أو الحمر، مع رز الصيادية البني وسلطة الطحينة المعلمة.',
      en: 'Don’t miss their crisp fried Najel, signature shrimp claypot tagine, and dark spiced Sayadiyah rice.'
    },
    tags: {
      ar: ['أسماك طازجة', 'إطلالة بحرية', 'عائلي فاخر', 'ناجل وهامور', 'صيادية'],
      en: ['Fresh Seafood', 'Seaside Ambiance', 'Family Luxury', 'Red Sea Catch', 'Sayadiyah']
    },
    transportTip: {
      ar: 'يقع في أبحر الشمالية مع مواقف فسيحة وخدمة صف السيارات فاليه، ويبعد 20 دقيقة عن المطار.',
      en: 'Located in North Obhur with valet parking; 20 minutes drive north from the airport.'
    },
    highlight: { ar: 'أفضل تجربة سمك بحري طازج في جدة بتصنيف استثنائي وخدمة خمس نجوم', en: 'Renowned as Jeddah’s premier seaside seafood feast destination' }
  },
  {
    id: 'al-saddah',
    name: { ar: 'مطاعم السدة للمندي والمأكولات الشعبية', en: 'Al Saddah Traditional Mandi Restaurant' },
    shortDesc: {
      ar: 'المرجع الأول في جدة للمندي والمظبي ولحم الحنيذ، تجربة الأكلات السعودية الأصيلة والذبائح الطازجة.',
      en: 'The benchmark for authentic Saudi Mandi, tender pit-roasted lamb, and aromatic saffron rice in Jeddah.'
    },
    fullDesc: {
      ar: 'المقصد الأساسي لكل زائر يبحث عن الطعم الحقيقي للمندي والمظبي والمضغوط السعودي. يُطهى لحم الخراف المحلية الطازجة في حفر التنور التقليدية حتى يذوب اللحم طراوة ويكتسب نكهة الحطب المميزة، ويُسكب فوق جبال من أرز البسمتي المعطر بالزعفران والمكسرات والزبيب الذهبي مع مرق اللحم الغني وسلطة الدقوس الحارة.',
      en: 'The definitive dining stop for genuine Saudi comfort feasts. Local lamb is slow-cooked in traditional stone underground pit ovens until meltingly tender and infused with hickory smoke. Served atop mounds of saffron-scented basmati rice adorned with toasted almonds, golden raisins, accompanied by hot tomato dakous and savory meat broth.'
    },
    category: 'food',
    district: { ar: 'شارع التحلية وحي حراء', en: 'Tahlia St & Hira Districts' },
    image: '/src/assets/images/jeddah_mandi_feast_1793121750999.jpg',
    rating: 4.8,
    reviewsCount: 28400,
    duration: { ar: '1.5 - 2 ساعة', en: '1.5 - 2 hours' },
    bestTime: { ar: 'وجبة الغداء (1:00 م - 4:00 م) أو العشاء (8:00 م - 11:30 م)', en: 'Peak lunch (1:00 - 4:00 PM) or dinner' },
    price: { ar: 'متوسط (55 - 95 ريال للشخص)', en: 'Moderate (55 - 95 SAR/person)', isFree: false },
    googleMapsUrl: 'https://maps.google.com/?q=Al+Saddah+Restaurant+Tahlia+Jeddah',
    coordinates: { lat: 21.5541, lng: 39.1825 },
    insiderTip: {
      ar: 'اطلب نفر لحم مندي مع رز بشاور أو شعبي، واطلب شوربة اللحم المجانية وسلطة اللبن بالخيار المبردة.',
      en: 'Ask for Peshawar rice with your tender Mandi lamb cut, alongside complimentary hot broth and cucumber yogurt.'
    },
    tags: {
      ar: ['مندي سعودي', 'لحم مظبي', 'كبسة أصيلة', 'جلسات أرضية وعائلية', 'كرم ضيافة'],
      en: ['Saudi Mandi', 'Pit Roasted Lamb', 'Traditional Kabsa', 'Authentic Dining', 'Generous Portions']
    },
    transportTip: {
      ar: 'فرع شارع التحلية وفرع شارع حراء يتميزان بمواقف سيارات مريحة وخدمة سريعة رغم الإقبال الكبير.',
      en: 'Branches on Tahlia and Hira feature dedicated parking attendants and rapid table turnover.'
    },
    highlight: { ar: 'المطعم الأكثر توصية من أهالي جدة لتذوق المندي السعودي على أصوله', en: 'Jeddah’s most acclaimed restaurant for authentic Saudi Mandi hospitality' }
  },
  {
    id: 'khayal-restaurant',
    name: { ar: 'مطعم خيال للمشاوي والمعجنات', en: 'Khayal Charcoal Grills & Turkish Kitchen' },
    shortDesc: {
      ar: 'صاحب أطول سيخ كباب في العالم، مشهور بالمشاوي على الفحم، والخبز التركي المنفوخ، والمقبلات الفاخرة.',
      en: 'World-famous for its record-breaking skewers, charcoal-grilled meats, piping-hot balloon bread, and mezza.'
    },
    fullDesc: {
      ar: 'أحد أشهر وأكبر مطاعم المشاوي في المملكة والشرق الأوسط. يتميز بأجواء عائلية رحبة وحيوية، حيث تخرج أسياخ الكباب الحلبي والشيش طاووق والريش المشوية على الفحم مباشرة إلى طاولتك، مع أرغفة الخبز الساخن الخارج من أفران الحجر، وتشكيلة مبهرة من المقبلات مثل الحمص البيروتي والمتبل والتبولة.',
      en: 'One of the largest and most vibrant grill halls in Saudi Arabia. Renowned for dramatic table-side skewers stretching up to 1.5 meters, sizzling succulent lamb kebabs, spiced chicken tawook, tender lamb chops, balloon bread fresh from the stone ovens, and decadent mezzas.'
    },
    category: 'food',
    district: { ar: 'شارع الأمير سلطان (حي الزهراء)', en: 'Prince Sultan St (Al-Zahra)' },
    image: '/src/assets/images/jeddah_khayal_grills_1793121763543.jpg',
    rating: 4.7,
    reviewsCount: 34500,
    duration: { ar: '1.5 - 2 ساعة', en: '1.5 - 2 hours' },
    bestTime: { ar: 'العشاء من 7:00 م حتى 1:00 ص', en: 'Dinner from 7:00 PM to 1:00 AM' },
    price: { ar: 'متوسط (65 - 120 ريال للشخص)', en: 'Moderate (65 - 120 SAR/person)', isFree: false },
    googleMapsUrl: 'https://maps.google.com/?q=Khayal+Restaurant+Prince+Sultan+Jeddah',
    coordinates: { lat: 21.5891, lng: 39.1472 },
    insiderTip: {
      ar: 'اطلب سيخ الكباب بالمتر إن كنتم مجموعة، ولا تفوت الفطائر بالجبن والعسل والشاي التركي الخادر بعد الوجبة.',
      en: 'Order the signature meter-long skewer for groups, and pair it with Turkish black tea and fresh kunafa.'
    },
    tags: {
      ar: ['مشاوي بالفحم', 'أطول سيخ كباب', 'عائلي كبير', 'خبز تنور', 'مقبلات'],
      en: ['Charcoal Grills', 'Meter Long Kebab', 'Family Sized', 'Oven Bread', 'Mezza']
    },
    transportTip: {
      ar: 'يقع على شارع الأمير سلطان الحيوي، تتوفر مواقف سيارات خلفية وخدمة صف السيارات.',
      en: 'Located on Prince Sultan Street with rear parking and convenient valet service.'
    },
    highlight: { ar: 'المقصد الأبرز لعشاق المشاوي الشامية والتركية في جدة بكميات وفيرة وطعم لا يُعلى عليه', en: 'The ultimate charcoal barbecue dining destination in western Saudi Arabia' }
  },
  {
    id: 'al-baik',
    name: { ar: 'مطعم البيك (أسطورة جدة العالمية)', en: 'Al Baik Restaurant (Jeddah Global Legend)' },
    shortDesc: {
      ar: 'أشهر سلسلة وجبات سريعة سعودية انطلقت من جدة عام 1974، معروفة بالدجاج المقرمش وصلصة الثوم الخرافية.',
      en: 'The worldwide cult-favorite Saudi fried chicken & shrimp icon, founded in Jeddah in 1974.'
    },
    fullDesc: {
      ar: 'أيقونة جدة الغذائية الأكثر شهرة عالمياً التي لا يمكن لأي سائح مغادرة المدينة دون تجربتها. بدأت في حي الشرفية بجدة وتطورت لتصبح ظاهرة محبوبة بمذاق الدجاج والجمبري المقرمش بالتتبيلة السرية المقرمشة، مع صلصة الثوم الشهيرة ومسحب الدجاج والبطاطس المقرمشة بأسعار مناسبة وجودة فائقة.',
      en: 'A true cultural and culinary phenomenon born in Jeddah. Tourists and locals line up for their craveable secret-spiced crispy broasted chicken, jumbo fried shrimp, crispy chicken nuggets (Nuggets/Musahhab), and legendary pungent garlic sauce at unbeatable value.'
    },
    category: 'food',
    district: { ar: 'فروع متعددة (طريق الأندلس، التحلية، المطار)', en: 'Multiple Hubs (Al-Andalus, Tahlia, Airport)' },
    image: '/src/assets/images/jeddah_albaik_crispy_1793121777029.jpg',
    rating: 4.9,
    reviewsCount: 68000,
    duration: { ar: '45 دقيقة - 1 ساعة', en: '45 mins - 1 hour' },
    bestTime: { ar: 'أي وقت من الظهيرة حتى الفجر', en: 'Lunch through late night (open till 2 AM)' },
    price: { ar: 'اقتصادي (18 - 35 ريال للوجبة الكاملة)', en: 'Budget-friendly (18 - 35 SAR/meal)', isFree: false },
    googleMapsUrl: 'https://maps.google.com/?q=Al+Baik+Al+Andalus+Jeddah',
    coordinates: { lat: 21.5204, lng: 39.1629 },
    insiderTip: {
      ar: 'اطلب وجبة "مسحب حراق 10 قطع" أو وجبة "دجاج البيك الحراق 4 قطع" مع علبة ثوم إضافية وكولسلو وخبز دافئ.',
      en: 'Order the Spicy 10-piece Musahhab or the 4-piece Spicy Broast, and always ask for extra garlic sauce tubs.'
    },
    tags: {
      ar: ['أيقونة جدة', 'دجاج مقرمش', 'صلصة ثوم', 'سريع واقتصادي', 'تجربة لا تفوت'],
      en: ['Jeddah Icon', 'Crispy Chicken', 'Famous Garlic Sauce', 'Fast Casual', 'Must Try']
    },
    transportTip: {
      ar: 'فرع طريق الأندلس وفرع المطار هما الأسهل للزوار، كما تتوفر خدمة الطلب المسبق عبر تطبيق البيك للاستلام السريع.',
      en: 'Al-Andalus and Airport branches are most convenient; use the Al Baik mobile app for quick pickup.'
    },
    highlight: { ar: 'رمز الطهي الأكثر ارتباطاً بهوية جدة والوجهة الإلزامية لكل زائر', en: 'Saudi Arabia’s most beloved fast-food phenomenon born right here in Jeddah' }
  }
];
