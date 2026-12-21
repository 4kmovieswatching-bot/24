// Line art for the hero card of each city. Add one per city and name it in CITY_META.art.
export function SuratArt() {
  return (
    <svg viewBox="0 0 360 200" className="block w-full h-auto" role="img" aria-label="Line art of Surat fort, clock tower and the Tapi river" fill="none" stroke="#FFC928" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="285" cy="52" r="22" />
      <path d="M285 18v-8M285 94v8M251 52h-8M327 52h-8M261 28l-6-6M315 82l6 6M261 76l-6 6M315 22l6-6" opacity=".7" />
      {/* fort */}
      <path d="M30 150V92h12v-8h10v8h12v-8h10v8h12v-8h10v8h12v-8h10v8h12V150" />
      <path d="M30 92h128M30 108h128" opacity=".6" />
      <path d="M78 150v-26a16 16 0 0 1 32 0v26" />
      <path d="M52 124v10M126 124v10" />
      {/* clock tower */}
      <path d="M200 150V84l12-22 12 22v66" />
      <circle cx="212" cy="102" r="8" />
      <path d="M212 97v5l4 3" />
      <path d="M212 62V48M207 52h10" />
      {/* river */}
      <path d="M0 164c30-8 60 8 90 0s60 8 90 0 60 8 90 0 60 8 90 0" />
      <path d="M0 178c30-8 60 8 90 0s60 8 90 0 60 8 90 0 60 8 90 0" opacity=".6" />
      <path d="M0 192c30-8 60 8 90 0s60 8 90 0 60 8 90 0 60 8 90 0" opacity=".35" />
    </svg>
  );
}

export function AhmedabadArt() {
  return (
    <svg viewBox="0 0 360 200" className="block w-full h-auto" role="img" aria-label="Line art of Ahmedabad Sidi Saiyyed arch, minarets and Sabarmati river" fill="none" stroke="#FFC928" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="290" cy="48" r="20" />
      <path d="M55 150 V90 a45 45 0 0 1 90 0 V150" />
      <path d="M72 150 V95 a28 28 0 0 1 56 0 V150" opacity=".7" />
      <path d="M100 67 C90 85 85 110 85 140 M100 67 C110 85 115 110 115 140 M100 67 V140" opacity=".55" />
      <rect x="200" y="75" width="16" height="75" />
      <path d="M197 75 h22 l-11 -16 Z" />
      <rect x="250" y="88" width="16" height="62" />
      <path d="M247 88 h22 l-11 -14 Z" />
      <path d="M0 164c30-8 60 8 90 0s60 8 90 0 60 8 90 0 60 8 90 0" />
      <path d="M0 180c30-8 60 8 90 0s60 8 90 0 60 8 90 0 60 8 90 0" opacity=".5" />
    </svg>
  );
}

export function VadodaraArt() {
  return (
    <svg viewBox="0 0 360 200" className="block w-full h-auto" role="img" aria-label="Line art of a palace with a central tower, domes and a river" fill="none" stroke="#FFC928" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="298" cy="46" r="20" />
      <rect x="150" y="70" width="60" height="80" />
      <path d="M150 70 a30 30 0 0 1 60 0" />
      <path d="M180 40 V28 M174 34 h12" />
      <path d="M95 150 V102 h55 M265 150 V102 h-55" />
      <path d="M95 102 a15 15 0 0 1 30 0 M125 102 a15 15 0 0 1 25 -9" opacity=".7" />
      <path d="M265 102 a15 15 0 0 0 -30 0 M235 102 a15 15 0 0 0 -25 -9" opacity=".7" />
      <path d="M168 150 V118 a12 12 0 0 1 24 0 V150" opacity=".7" />
      <path d="M0 164c30-8 60 8 90 0s60 8 90 0 60 8 90 0 60 8 90 0" />
      <path d="M0 180c30-8 60 8 90 0s60 8 90 0 60 8 90 0 60 8 90 0" opacity=".5" />
    </svg>
  );
}
