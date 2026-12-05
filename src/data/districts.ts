export interface DistrictGuide {
  id: string;
  name: { ar: string; en: string };
  role: { ar: string; en: string };
  airportDistanceKm: number;
  driveTimeFromAirport: { ar: string; en: string };
  bestFor: { ar: string; en: string };
  transportTips: { ar: string; en: string };
  keySpots: string[];
}

export const DISTRICTS_DATA: DistrictGuide[] = [
  {
    id: 'north-obhur',
    name: { ar: 'أبحر والشمال الساحلي', en: 'Obhur & Northern Coast' },
    role: { ar: 'عاصمة الرحلات البحرية، الاستجمام المائي، والمطاعم البحرية', en: 'Marine cruises, watersports & coastal seafood dining' },
    airportDistanceKm: 18,
    driveTimeFromAirport: { ar: '18 - 22 دقيقة', en: '18 - 22 minutes' },
    bestFor: { ar: 'استئجار القوارب، منتزه توينا للمأكولات البحرية، والمنتجعات', en: 'Boat charters, Twina fresh seafood park, beach clubs' },
    transportTips: {
      ar: 'خدمات أوبر وكريم متوفرة بكثرة، ومواقف السيارات متسعة عند المراسي والمطاعم.',
      en: 'Rideshares are widely available with ample marina and restaurant parking.'
    },
    keySpots: ['sharm-obhur', 'jeddah-yacht-club', 'twina-seafood']
  },
  {
    id: 'corniche-shati',
    name: { ar: 'الكورنيش الشمالي وحي الشاطئ', en: 'North Corniche & Al-Shati' },
    role: { ar: 'الواجهة البحرية الأوسع، الجسور المعلقة وممشى الفنون والمطاعم', en: 'Broad waterfront, suspension bridges, art & grill dining' },
    airportDistanceKm: 15,
    driveTimeFromAirport: { ar: '15 - 20 دقيقة', en: '15 - 20 minutes' },
    bestFor: { ar: 'المشي وقت الغروب، ركوب الدراجات، ومشاوي مطعم خيال الشهيرة', en: 'Sunset strolls, cycling, and Khayal charcoal barbecue' },
    transportTips: {
      ar: 'يُفضل الوصول قبل الغروب بـ 40 دقيقة، وتتوفر مواقف مجانية بطول الواجهة.',
      en: 'Arrive 40 min before sunset; free designated parking along the coast.'
    },
    keySpots: ['jeddah-waterfront', 'jeddah-yacht-club', 'khayal-restaurant']
  },
  {
    id: 'al-hamra',
    name: { ar: 'حي الحمراء والكورنيش الأوسط', en: 'Al-Hamra & Middle Corniche' },
    role: { ar: 'موقع نافورة الملك فهد وفروع المطاعم الأيقونية بإطلالات مباشرة', en: 'Home to King Fahd’s Fountain & iconic food spots' },
    airportDistanceKm: 24,
    driveTimeFromAirport: { ar: '22 - 28 دقيقة', en: '22 - 28 minutes' },
    bestFor: { ar: 'مشاهدة النافورة ليلاً، تجربة وجبة البيك التاريخية، والقهوة المسائية', en: 'Illuminated fountain views, iconic Al Baik feast, and seaside cafes' },
    transportTips: {
      ar: 'ممشى الحمراء مهيأ بالكامل للمشاة، وقريب من فنادق جدة الكبرى.',
      en: 'Fully pedestrian-friendly boardwalk connected to major coastal hotels.'
    },
    keySpots: ['king-fahd-fountain', 'al-baik']
  },
  {
    id: 'al-balad-south',
    name: { ar: 'جدة التاريخية والبلد القديم', en: 'Historic Jeddah & Al-Balad' },
    role: { ar: 'القلب التراثي لليونسكو ومتاحف الفن الغامر وتيم لاب وسوق السمك', en: 'UNESCO heritage heart, teamLab, and central fish harbor' },
    airportDistanceKm: 28,
    driveTimeFromAirport: { ar: '25 - 35 دقيقة', en: '25 - 35 minutes' },
    bestFor: { ar: 'عمارة الرواشين، صيد البنقلة الطازج، تيم لاب، والقهوة الحجازية', en: 'Roshan architecture, fresh harbor fish, teamLab, and cultural cafes' },
    transportTips: {
      ar: 'منطقة مشاة خالية من السيارات؛ انزل عند باب جديد أو باب مكة.',
      en: 'Car-free zone; set drop-off pin at Bab Jadeed or Bab Makkah.'
    },
    keySpots: ['al-balad-historic', 'teamlab-borderless', 'central-fish-market']
  },
  {
    id: 'rawdah-faisaliyyah',
    name: { ar: 'الروضة والفيصلية (الوسط الثقافي والطهي)', en: 'Al-Rawdah & Culinary Center' },
    role: { ar: 'عاصمة المقاهي المختصة، صالات العرض، ومطاعم المندي الأصيل', en: 'Specialty coffee strip, art galleries & authentic Mandi halls' },
    airportDistanceKm: 14,
    driveTimeFromAirport: { ar: '12 - 18 دقيقة', en: '12 - 18 minutes' },
    bestFor: { ar: 'مندي ولحم مطاعم السدة، المتاحف الشاملة، وحي جميل الثقافي', en: 'Al Saddah authentic Mandi, museums, and Hayy Jameel' },
    transportTips: {
      ar: 'ترتبط بشوارع رئيسية واسعة (طريق المدينة وطريق الأمير محمد بن عبدالعزيز).',
      en: 'Centrally connected via Madinah Road and Tahlia Street.'
    },
    keySpots: ['tayebat-museum', 'hayy-jameel', 'al-saddah']
  }
];
