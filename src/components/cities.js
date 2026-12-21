'use client';

import Link from './L';
import { useLang } from '../lib/i18n';
import { Banner } from './ui';

// One entry per ready City Explorer. Add a new city here when its Explorer page exists.
const CITIES = [
  {
    slug: 'surat',
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક', en: '2 core days + 1 optional' },
    name: { gu: 'સુરત એક્સપ્લોરર', en: 'Surat Explorer' },
    // AI-generated illustration (not a photograph). Replace with a real photo when available.
    image: { src: '/images/surat-illustration.webp', alt: { gu: 'સુરત તાપી રિવરફ્રન્ટનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of the Surat Tapi riverfront with a cable-stayed bridge at dusk' }, w: 1000, h: 571 },
    desc: { gu: 'સુરત પહેલી વાર જોનાર માટે માર્ગદર્શિકા: જૂનું સુરત, આધુનિક સુરત અને ડુમસ બીચ, વૈકલ્પિક પ્રકૃતિ દિવસ, ફૂડ અને શોપિંગ, અને બજેટ અંદાજ.', en: 'A guide to Surat for first-time visitors: old Surat heritage, modern Surat and Dumas Beach, an optional nature day, food and shopping, and a budget estimator.' },
  },
  {
    slug: 'ahmedabad',
    days: { gu: '2 મુખ્ય દિવસ + 1 વિસ્તૃત દિવસ', en: '2 core days + 1 extended day' },
    name: { gu: 'અમદાવાદ એક્સપ્લોરર', en: 'Ahmedabad Explorer' },
    // AI-generated illustration (not a photograph). Replace with a real photo when available.
    image: { src: '/images/ahmedabad-illustration.webp', alt: { gu: 'અમદાવાદ રિવરફ્રન્ટનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of the Ahmedabad riverfront at sunset' }, w: 1000, h: 571 },
    desc: { gu: 'અમદાવાદ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: જૂનું શહેર અને હેરિટેજ, સાબરમતી આશ્રમ અને કાંકરિયા, વિસ્તૃત દિવસ, ફૂડ અને શોપિંગ, અને બજેટ અંદાજ.', en: 'A guide to Ahmedabad for first-time visitors: the old city and heritage, Sabarmati Ashram and Kankaria, an extended day, food and shopping, and a budget estimator.' },
  },
  {
    slug: 'vadodara',
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક પ્રવાસ દિવસ', en: '2 core days + 1 optional excursion day' },
    name: { gu: 'વડોદરા એક્સપ્લોરર', en: 'Vadodara Explorer' },
    // AI-generated illustration (not a photograph). Replace with a real photo when available.
    image: { src: '/images/vadodara-illustration.webp', alt: { gu: 'વડોદરા શૈલીના મહેલનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of a Vadodara-style palace beside a lake at dusk' }, w: 1000, h: 571 },
    desc: { gu: 'વડોદરા પહેલી વાર જોનાર માટે માર્ગદર્શિકા: લક્ષ્મી વિલાસ પેલેસ, સયાજી બાગ, સુરસાગર તળાવ, જૂના શહેરનો વારસો, વૈકલ્પિક ચાંપાનેર-પાવાગઢ પ્રવાસ, ફૂડ અને બજેટ અંદાજ.', en: 'A guide to Vadodara for first-time visitors: Laxmi Vilas Palace, Sayaji Baug, Sursagar Lake, old city heritage, an optional Champaner-Pavagadh excursion, food and a budget estimator.' },
  },
  {
    slug: 'rajkot',
    days: { gu: '2 મુખ્ય દિવસ + 1 વૈકલ્પિક દિવસ', en: '2 core days + 1 optional day' },
    name: { gu: 'રાજકોટ એક્સપ્લોરર', en: 'Rajkot Explorer' },
    // AI-generated illustration (not a photograph). Replace with a real photo when available.
    image: { src: '/images/rajkot-illustration.webp', alt: { gu: 'રાજકોટ શૈલીના શહેરના દૃશ્યનું AI થી બનાવેલું ચિત્ર', en: 'AI-generated illustration of a Rajkot-style city scene' }, w: 1000, h: 571 },
    desc: { gu: 'રાજકોટ પહેલી વાર જોનાર માટે માર્ગદર્શિકા: કબા ગાંધીનો ડેલો, વોટસન મ્યુઝિયમ, રીજનલ સાયન્સ સેન્ટર, રોટરી ડોલ્સ મ્યુઝિયમ અને ગોંડલ-વીરપુર જેવા વૈકલ્પિક પ્રવાસ. જે બાબતો સત્તાવાર પેજ પર નથી તે “ચકાસણી બાકી” તરીકે દર્શાવી છે.', en: 'A first-time visitor guide to Rajkot: Kaba Gandhi No Delo, Watson Museum, Regional Science Centre, Rotary Dolls Museum and optional day trips such as Gondal and Virpur. Details not on an official page are shown as Verification Pending.' },
  },
];

export function CityCards() {
  const { t, tx, lp } = useLang();
  return (
    <ul className="grid plans-grid">
      {CITIES.map((c) => (
        <li className="card go" key={c.slug}>
          {c.image ? (
            <figure style={{ margin: '0 0 12px' }}>
              <img src={c.image.src} alt={tx(c.image.alt)} width={c.image.w} height={c.image.h} loading="lazy" style={{ display: 'block', width: '100%', height: 'auto', aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: 10 }} />
            </figure>
          ) : null}
          <span className="dist">{tx(c.days)}</span>
          <h3>{tx(c.name)}</h3>
          <p>{tx(c.desc)}</p>
          <Link href={lp('/' + c.slug)}>
            <b>{t('viewPlan')} →</b>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CitiesPage() {
  const { tx } = useLang();
  return (
    <>
      <Banner
        title={tx({ gu: 'શહેર પ્રમાણે એક્સપ્લોર', en: 'Explore by City' })}
        subtitle={tx({ gu: 'શહેર પસંદ કરો અને દિવસ પ્રમાણે ફરવાનો કાર્યક્રમ, ફૂડ અને બજેટ અંદાજ જુઓ.', en: 'Pick a city to see a day-wise itinerary, local food and a budget estimate.' })}
      />
      <div className="wrap pg-plans" style={{ padding: '30px 16px' }}>
        <CityCards />
        <p className="note">{tx({ gu: 'ટિકિટ દર અને સમય મુલાકાત પહેલાં સ્થળ પર ખાતરી કરો.', en: 'Confirm ticket rates and timings locally before you visit.' })}</p>
      </div>
    </>
  );
}

// A short link from a destination / district page to the matching City Explorer.
const CITY_OF = { 'surat-city': 'surat', surat: 'surat', ahmedabad: 'ahmedabad', vadodara: 'vadodara' };
const CITY_NAME = {
  surat: { gu: 'સુરત એક્સપ્લોરર', en: 'Surat Explorer' },
  ahmedabad: { gu: 'અમદાવાદ એક્સપ્લોરર', en: 'Ahmedabad Explorer' },
  vadodara: { gu: 'વડોદરા એક્સપ્લોરર', en: 'Vadodara Explorer' },
};

export function CityGuideLink({ slug }) {
  const { tx } = useLang();
  const city = CITY_OF[slug];
  if (!city) return null;
  return (
    <p>
      <Link className="btn out" href={'/' + city}>
        {tx({ gu: 'સિટી ગાઇડ: ', en: 'City guide: ' })}{tx(CITY_NAME[city])} →
      </Link>
    </p>
  );
}
