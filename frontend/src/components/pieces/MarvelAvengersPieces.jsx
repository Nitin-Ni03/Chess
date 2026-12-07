import React from 'react';
import { ChessPedestal, usePieceId } from './pieceShared';

// ─────────────────────────────────────────────────────────────────────────────
// WHITE: AVENGERS
// ─────────────────────────────────────────────────────────────────────────────

function IronManKing({ className }) {
  const id = usePieceId('imk');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_red`} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="50%" stopColor="#b91c1c" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
        <linearGradient id={`${id}_gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="45%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <radialGradient id={`${id}_arc`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </radialGradient>
      </defs>

      {/* Regal Cross / Arc Finial */}
      <path d="M50 3 L54 9 L50 15 L46 9 Z" fill={`url(#${id}_gold)`} stroke="#451a03" strokeWidth="1.2" />
      <rect x="43" y="7.5" width="14" height="3.2" rx="1.5" fill={`url(#${id}_gold)`} stroke="#451a03" strokeWidth="1.1" />
      <circle cx="50" cy="9.1" r="1.6" fill="#38bdf8" />

      {/* Broad Armored Torso & Pauldrons */}
      <path
        d="M23 50 Q24 41 36 39 L64 39 Q76 41 77 50 L71 76 L29 76 Z"
        fill={`url(#${id}_red)`}
        stroke="#27272a"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Gold Shoulder Plates */}
      <path d="M23 50 Q26 42 36 41 L34 55 L25 56 Z" fill={`url(#${id}_gold)`} stroke="#451a03" strokeWidth="1.2" />
      <path d="M77 50 Q74 42 64 41 L66 55 L75 56 Z" fill={`url(#${id}_gold)`} stroke="#451a03" strokeWidth="1.2" />
      {/* Gold Abdominal Ribbing */}
      <path d="M36 65 L64 65 L61 75 L39 75 Z" fill={`url(#${id}_gold)`} stroke="#451a03" strokeWidth="1.2" />
      <line x1="38" y1="70" x2="62" y2="70" stroke="#78350f" strokeWidth="1.2" />

      {/* Glowing Hexagonal Arc Reactor */}
      <polygon
        points="50,45 57,49 57,57 50,61 43,57 43,49"
        fill="#1e293b"
        stroke={`url(#${id}_gold)`}
        strokeWidth="1.8"
      />
      <polygon points="50,47 55,50 55,56 50,59 45,56 45,50" fill={`url(#${id}_arc)`} />

      {/* Iron Man Helmet */}
      <path
        d="M37 22 Q38 14 50 14 Q62 14 63 22 L61 36 Q55 41 50 41 Q45 41 39 36 Z"
        fill={`url(#${id}_red)`}
        stroke="#27272a"
        strokeWidth="1.7"
      />
      {/* Gold Faceplate */}
      <path
        d="M41 21 L47 22 L50 20 L53 22 L59 21 L58 33 L53 38 L47 38 L42 33 Z"
        fill={`url(#${id}_gold)`}
        stroke="#451a03"
        strokeWidth="1.1"
      />
      {/* Glowing Cyan Eye Slits & Chin Line */}
      <path d="M43 26.5 L48 27.5 L47.5 29 L43.5 28.5 Z" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="0.6" />
      <path d="M57 26.5 L52 27.5 L52.5 29 L56.5 28.5 Z" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="0.6" />
      <path d="M46 34.5 L54 34.5" stroke="#78350f" strokeWidth="1.3" strokeLinecap="round" />

      <ChessPedestal isWhite={true} rank="royal" accentColor="#f59e0b" idPrefix={id} />
    </svg>
  );
}

function ThorQueen({ className }) {
  const id = usePieceId('thq');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_cape`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
        <linearGradient id={`${id}_steel`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="45%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
        <linearGradient id={`${id}_gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#d97706" />
        </linearGradient>
      </defs>

      {/* Flowing Crimson Cape (Queen sweeping robe silhouette) */}
      <path
        d="M32 37 Q16 54 19 76 L81 76 Q84 54 68 37 Z"
        fill={`url(#${id}_cape)`}
        stroke="#27272a"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      {/* Queen 5-Point Winged Asgardian Coronet */}
      <path d="M35 23 L27 11 L39 17 L44 7 L50 15 L56 7 L61 17 L73 11 L65 23 Z" fill={`url(#${id}_steel)`} stroke="#334155" strokeWidth="1.4" strokeLinejoin="round" />
      <circle cx="44" cy="7" r="2.2" fill={`url(#${id}_gold)`} stroke="#451a03" strokeWidth="0.8" />
      <circle cx="56" cy="7" r="2.2" fill={`url(#${id}_gold)`} stroke="#451a03" strokeWidth="0.8" />
      <circle cx="27" cy="11" r="2.2" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="0.8" />
      <circle cx="73" cy="11" r="2.2" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="0.8" />
      <circle cx="50" cy="14" r="2.4" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="0.8" />

      {/* Golden Flowing Hair & Helm Brow */}
      <path d="M36 22 Q31 32 33 41 L67 41 Q69 32 64 22 Z" fill={`url(#${id}_gold)`} stroke="#78350f" strokeWidth="1.2" />
      <path d="M40 22 Q40 37 50 39 Q60 37 60 22 Z" fill="#fde68a" stroke="#78350f" strokeWidth="1.2" />
      {/* Lightning Eyes & Beard */}
      <circle cx="45.5" cy="27.5" r="1.4" fill="#38bdf8" />
      <circle cx="54.5" cy="27.5" r="1.4" fill="#38bdf8" />
      <path d="M43 32 Q50 38 57 32 L54 39 L46 39 Z" fill="#d97706" />

      {/* Asgardian Armor Tunic with 6 Silver Disks */}
      <path d="M35 39 L65 39 L69 76 L31 76 Z" fill="#1e293b" stroke="#0f172a" strokeWidth="1.6" />
      <circle cx="41" cy="46" r="3.3" fill={`url(#${id}_steel)`} stroke="#475569" strokeWidth="1" />
      <circle cx="59" cy="46" r="3.3" fill={`url(#${id}_steel)`} stroke="#475569" strokeWidth="1" />
      <circle cx="41" cy="56" r="3" fill={`url(#${id}_steel)`} stroke="#475569" strokeWidth="1" />
      <circle cx="59" cy="56" r="3" fill={`url(#${id}_steel)`} stroke="#475569" strokeWidth="1" />

      {/* Mjolnir Emblem Centerpiece & Lightning */}
      <rect x="44" y="45" width="12" height="8" rx="1.5" fill={`url(#${id}_steel)`} stroke="#1e293b" strokeWidth="1.4" />
      <rect x="48.5" y="53" width="3" height="12" rx="1" fill="#78350f" stroke="#451a03" strokeWidth="1" />
      <path d="M29 52 L36 47 L33 54 L39 58" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M71 52 L64 47 L67 54 L61 58" stroke="#38bdf8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />

      <ChessPedestal isWhite={true} rank="royal" accentColor="#38bdf8" idPrefix={id} />
    </svg>
  );
}

function CaptainAmericaRook({ className }) {
  const id = usePieceId('car');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_tower`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1d4ed8" />
          <stop offset="45%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
        <linearGradient id={`${id}_trim`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#cbd5e1" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>

      {/* Crenellated Rook Battlements (Unmistakable Flat Tower Top) */}
      <path
        d="M27 11 L36 11 L36 17 L44 17 L44 11 L56 11 L56 17 L64 17 L64 11 L73 11 L73 25 L68 29 L68 76 L32 76 L32 29 L27 25 Z"
        fill={`url(#${id}_tower)`}
        stroke="#1e293b"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Top Rim & Wing Reliefs */}
      <rect x="27" y="22" width="46" height="4" fill={`url(#${id}_trim)`} stroke="#1e293b" strokeWidth="1.2" />
      <path d="M32 34 L25 29 L28 38 Z" fill={`url(#${id}_trim)`} stroke="#334155" strokeWidth="1" />
      <path d="M68 34 L75 29 L72 38 Z" fill={`url(#${id}_trim)`} stroke="#334155" strokeWidth="1" />

      {/* Iconic Vibranium Concentric Shield Mounted on Fortress */}
      <circle cx="50" cy="52" r="19" fill="#dc2626" stroke="#1e293b" strokeWidth="1.6" />
      <circle cx="50" cy="52" r="14.5" fill="#f8fafc" />
      <circle cx="50" cy="52" r="10" fill="#dc2626" />
      <circle cx="50" cy="52" r="6" fill="#1d4ed8" />
      {/* Crisp White 5-Point Star */}
      <polygon
        points="50,46.2 51.5,50.1 55.6,50.2 52.3,52.7 53.5,56.6 50,54.3 46.5,56.6 47.7,52.7 44.4,50.2 48.5,50.1"
        fill="#ffffff"
      />
      {/* Specular gleam across shield */}
      <path d="M37 42 Q49 34 62 41" stroke="rgba(255,255,255,0.45)" strokeWidth="2.2" strokeLinecap="round" />

      <ChessPedestal isWhite={true} rank="minor" accentColor="#2563eb" idPrefix={id} />
    </svg>
  );
}

function DoctorStrangeBishop({ className }) {
  const id = usePieceId('dsb');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_cloak`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#991b1b" />
        </linearGradient>
        <linearGradient id={`${id}_tunic`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#1e40af" />
          <stop offset="50%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>

      {/* Eldritch Golden Mandala Halo behind Mitre */}
      <circle cx="50" cy="36" r="18" stroke="#f59e0b" strokeWidth="1.2" strokeDasharray="3 2" opacity="0.85" />
      <rect x="37.5" y="23.5" width="25" height="25" stroke="#fbbf24" strokeWidth="1" opacity="0.6" transform="rotate(45 50 36)" />

      {/* Bishop Top Finial Orb (Glowing Time Stone) */}
      <circle cx="50" cy="8.5" r="4.2" fill="#22c55e" stroke="#f59e0b" strokeWidth="1.5" />
      <circle cx="48.8" cy="7.3" r="1.3" fill="#bbf7d0" />

      {/* High Upturned Cloak of Levitation Collar (Forms pointed Bishop Mitre silhouette!) */}
      <path
        d="M50 13 Q63 23 64 38 L75 30 L70 50 L67 76 L33 76 L30 50 L25 30 L36 38 Q37 23 50 13 Z"
        fill={`url(#${id}_cloak)`}
        stroke="#27272a"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      {/* Inner Blue Sanctum Robe Spire */}
      <path d="M50 15 Q58 26 57 42 L61 76 L39 76 L43 42 Q42 26 50 15 Z" fill={`url(#${id}_tunic)`} stroke="#0f172a" strokeWidth="1.4" />

      {/* Diagonal Bishop Sash & Eye of Agamotto */}
      <line x1="42" y1="30" x2="57" y2="23" stroke="#fbbf24" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="50" cy="52" rx="9" ry="6.5" fill="#fbbf24" stroke="#78350f" strokeWidth="1.4" />
      <ellipse cx="50" cy="52" rx="5.2" ry="3.8" fill="#16a34a" stroke="#14532d" strokeWidth="1" />
      <circle cx="50" cy="52" r="2" fill="#86efac" />
      {/* Gold Waist Sash */}
      <path d="M39 67 L61 67 L62 72 L38 72 Z" fill="#fbbf24" stroke="#78350f" strokeWidth="1.1" />

      <ChessPedestal isWhite={true} rank="minor" accentColor="#16a34a" idPrefix={id} />
    </svg>
  );
}

function BlackPantherKnight({ className }) {
  const id = usePieceId('bpn');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_suit`} x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="45%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
        <linearGradient id={`${id}_vib`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#e9d5ff" />
          <stop offset="50%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#c084fc" />
        </linearGradient>
      </defs>

      {/* Unmistakable Left-Facing Chess Knight Silhouette (Panther Head & S-Curved Neck) */}
      <path
        d="M66 76 L67 52 Q69 31 58 20 L59 9 L50 16 L44 9 L42 18 Q31 24 23 34 L21 41 L32 43 Q37 43 42 40 L43 44 Q33 55 31 76 Z"
        fill={`url(#${id}_suit)`}
        stroke="#cbd5e1"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />

      {/* Silver/Violet Tribal Mask Facets */}
      <path d="M44 19 L55 24 L58 37 L44 43" stroke="#94a3b8" strokeWidth="1.3" strokeLinecap="round" fill="none" />
      <path d="M35 28 L43 26 L46 31" stroke="#c084fc" strokeWidth="1.4" strokeLinecap="round" />

      {/* Fierce White-Violet Panther Eye */}
      <path d="M33 30 L40 28.5 L38.5 32 Z" fill="#f3e8ff" stroke="#a855f7" strokeWidth="0.6" />
      {/* Whisker / Cheek Claws */}
      <line x1="27" y1="36" x2="34" y2="35" stroke="#94a3b8" strokeWidth="1.1" strokeLinecap="round" />
      <line x1="28" y1="39" x2="35" y2="38" stroke="#94a3b8" strokeWidth="1.1" strokeLinecap="round" />

      {/* Vibranium Kinetic Tooth Necklace around Knight Neck */}
      <path d="M36 53 Q50 61 66 53" stroke={`url(#${id}_vib)`} strokeWidth="2.4" strokeLinecap="round" fill="none" />
      <polygon points="43,56 45,62 47,57" fill="#e2e8f0" />
      <polygon points="50,57 52,64 54,57" fill="#e2e8f0" />
      <polygon points="57,56 59,62 61,55" fill="#e2e8f0" />

      <ChessPedestal isWhite={true} rank="minor" accentColor="#a855f7" idPrefix={id} />
    </svg>
  );
}

function ShieldPawn({ className }) {
  const id = usePieceId('shp');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_body`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#64748b" />
          <stop offset="40%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
      </defs>

      {/* Compact Pawn Torso (Noticeably shorter than major pieces: starts at y=25) */}
      <path
        d="M39 48 Q35 61 29 77 L71 77 Q65 61 61 48 Z"
        fill={`url(#${id}_body)`}
        stroke="#1e293b"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Tactical Blue Chest Plate & S.H.I.E.L.D. Eagle Crest */}
      <path d="M40 53 L60 53 L57 68 L50 72 L43 68 Z" fill="#1e3a8a" stroke="#94a3b8" strokeWidth="1.2" />
      <path d="M44 58 L50 55 L56 58 L53 62 L50 67 L47 62 Z" fill="#f8fafc" />

      {/* Neck Collar */}
      <rect x="37" y="44" width="26" height="4.5" rx="2.2" fill="#94a3b8" stroke="#1e293b" strokeWidth="1.3" />

      {/* Spherical Tactical Dome Helmet (Classic Pawn silhouette!) */}
      <circle cx="50" cy="34" r="11.5" fill={`url(#${id}_body)`} stroke="#1e293b" strokeWidth="1.7" />
      {/* Glowing Cyan Visor */}
      <path d="M41 33 Q50 36 59 33 L58 37 Q50 39.5 42 37 Z" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="0.9" />

      <ChessPedestal isWhite={true} rank="pawn" accentColor="#38bdf8" idPrefix={id} />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// BLACK: THANOS & VILLAINS
// ─────────────────────────────────────────────────────────────────────────────

function ThanosKing({ className }) {
  const id = usePieceId('thk');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="50%" stopColor="#ca8a04" />
          <stop offset="100%" stopColor="#713f12" />
        </linearGradient>
        <linearGradient id={`${id}_skin`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="100%" stopColor="#581c87" />
        </linearGradient>
      </defs>

      {/* Sovereign Spiked Infinity Crown Finial */}
      <path d="M43 13 L45 5 L50 9 L55 5 L57 13 Z" fill={`url(#${id}_gold)`} stroke="#18181b" strokeWidth="1.2" />

      {/* Heavy Titan Armor & Spiked Pauldrons */}
      <path
        d="M20 49 Q23 39 36 38 L64 38 Q77 39 80 49 L73 76 L27 76 Z"
        fill="#1e1b4b"
        stroke="#e4e4e7"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M20 49 L32 39 L37 52 L24 56 Z" fill={`url(#${id}_gold)`} stroke="#422006" strokeWidth="1.2" />
      <path d="M80 49 L68 39 L63 52 L76 56 Z" fill={`url(#${id}_gold)`} stroke="#422006" strokeWidth="1.2" />

      {/* Thanos Visage & Ridged Warlord Helm */}
      <path d="M37 22 Q39 13 50 13 Q61 13 63 22 L61 36 Q55 41 50 41 Q45 41 39 36 Z" fill={`url(#${id}_skin)`} stroke="#e4e4e7" strokeWidth="1.4" />
      <path d="M36 22 Q40 12 50 12 Q60 12 64 22 L61 25 L53 20 L50 26 L47 20 L39 25 Z" fill={`url(#${id}_gold)`} stroke="#422006" strokeWidth="1.2" />
      <circle cx="45" cy="27" r="1.4" fill="#ef4444" />
      <circle cx="55" cy="27" r="1.4" fill="#ef4444" />
      {/* Chin Grooves */}
      <line x1="47" y1="36" x2="47" y2="40" stroke="#3b0764" strokeWidth="1" />
      <line x1="50" y1="36" x2="50" y2="40.5" stroke="#3b0764" strokeWidth="1" />
      <line x1="53" y1="36" x2="53" y2="40" stroke="#3b0764" strokeWidth="1" />

      {/* Infinity Gauntlet Core with 6 Glowing Stones */}
      <path d="M39 45 L61 45 L58 68 L42 68 Z" fill={`url(#${id}_gold)`} stroke="#422006" strokeWidth="1.4" />
      <circle cx="50" cy="56" r="3.4" fill="#facc15" stroke="#713f12" strokeWidth="0.9" />
      <circle cx="43.5" cy="50" r="2.3" fill="#a855f7" />
      <circle cx="47.8" cy="48.5" r="2.3" fill="#3b82f6" />
      <circle cx="52.2" cy="48.5" r="2.3" fill="#ef4444" />
      <circle cx="56.5" cy="50" r="2.3" fill="#f97316" />
      <circle cx="44" cy="60" r="2.2" fill="#22c55e" />

      <ChessPedestal isWhite={false} rank="royal" accentColor="#eab308" idPrefix={id} />
    </svg>
  );
}

function ScarletWitchQueen({ className }) {
  const id = usePieceId('swq');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_cape`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#991b1b" />
          <stop offset="100%" stopColor="#2a0408" />
        </linearGradient>
        <radialGradient id={`${id}_hex`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fecaca" />
          <stop offset="50%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#991b1b" />
        </radialGradient>
      </defs>

      {/* Flowing Dark Scarlet Cape (Queen silhouette) */}
      <path d="M32 37 Q17 55 20 76 L80 76 Q83 55 68 37 Z" fill={`url(#${id}_cape)`} stroke="#e4e4e7" strokeWidth="1.4" strokeLinejoin="round" />

      {/* Iconic 5-Peak Scarlet Chaos Crown */}
      <path
        d="M36 25 L31 11 L41 18 L50 6 L59 18 L69 11 L64 25 L55 21 L50 28 L45 21 Z"
        fill="#dc2626"
        stroke="#fca5a5"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Shadowed Visage & Glowing Chaos Eyes */}
      <path d="M38 24 Q38 38 50 40 Q62 38 62 24 Z" fill="#18181b" stroke="#7f1d1d" strokeWidth="1.2" />
      <circle cx="45" cy="29" r="1.7" fill="#ef4444" />
      <circle cx="55" cy="29" r="1.7" fill="#ef4444" />

      {/* Crimson Corset Tunic */}
      <path d="M38 40 L62 40 L66 76 L34 76 Z" fill="#450a0a" stroke="#f87171" strokeWidth="1.2" />
      <path d="M43 44 L50 53 L57 44" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" />

      {/* Twin Swirling Chaos Hex Orbs */}
      <circle cx="32" cy="54" r="6" fill={`url(#${id}_hex)`} />
      <circle cx="68" cy="54" r="6" fill={`url(#${id}_hex)`} />
      <path d="M32 46 A8 8 0 0 1 39 58" stroke="#fca5a5" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M68 46 A8 8 0 0 0 61 58" stroke="#fca5a5" strokeWidth="1.2" strokeLinecap="round" />

      <ChessPedestal isWhite={false} rank="royal" accentColor="#ef4444" idPrefix={id} />
    </svg>
  );
}

function HydraCitadelRook({ className }) {
  const id = usePieceId('hcr');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_iron`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#27272a" />
          <stop offset="50%" stopColor="#3f3f46" />
          <stop offset="100%" stopColor="#18181b" />
        </linearGradient>
      </defs>

      {/* Dark Crenellated Hydra Fortress Tower */}
      <path
        d="M27 11 L36 11 L36 17 L44 17 L44 11 L56 11 L56 17 L64 17 L64 11 L73 11 L73 25 L68 29 L68 76 L32 76 L32 29 L27 25 Z"
        fill={`url(#${id}_iron)`}
        stroke="#e4e4e7"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="27" y="22" width="46" height="4" fill="#991b1b" stroke="#e4e4e7" strokeWidth="1" />

      {/* Glowing Blue Tesseract Cube in Upper Keep */}
      <rect x="43" y="29" width="14" height="14" rx="2" fill="#0ea5e9" stroke="#bae6fd" strokeWidth="1.4" />
      <rect x="46.5" y="32.5" width="7" height="7" fill="#e0f2fe" />

      {/* Crimson Hydra Skull & Tentacles Crest */}
      <circle cx="50" cy="54" r="8" fill="#dc2626" stroke="#18181b" strokeWidth="1.2" />
      <circle cx="47.5" cy="53" r="1.4" fill="#09090b" />
      <circle cx="52.5" cy="53" r="1.4" fill="#09090b" />
      <path d="M44 60 Q36 66 37 72" stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M47 61 Q44 68 45 73" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M53 61 Q56 68 55 73" stroke="#dc2626" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M56 60 Q64 66 63 72" stroke="#dc2626" strokeWidth="2.4" strokeLinecap="round" />

      <ChessPedestal isWhite={false} rank="minor" accentColor="#dc2626" idPrefix={id} />
    </svg>
  );
}

function LokiBishop({ className }) {
  const id = usePieceId('lkb');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_gold`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#a16207" />
        </linearGradient>
        <linearGradient id={`${id}_cloak`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#064e3b" />
          <stop offset="50%" stopColor="#059669" />
          <stop offset="100%" stopColor="#022c22" />
        </linearGradient>
      </defs>

      {/* Mind Gem Scepter Finial Orb at Peak */}
      <circle cx="50" cy="8.5" r="4" fill="#38bdf8" stroke="#fde047" strokeWidth="1.4" />

      {/* Soaring Curved Golden Horns (Iconic Loki Mitre Silhouette!) */}
      <path d="M42 29 Q33 17 37 7 Q42 15 47 26 Z" fill={`url(#${id}_gold)`} stroke="#18181b" strokeWidth="1.2" />
      <path d="M58 29 Q67 17 63 7 Q58 15 53 26 Z" fill={`url(#${id}_gold)`} stroke="#18181b" strokeWidth="1.2" />

      {/* Tall Sleek Bishop Spire Body */}
      <path d="M50 22 Q60 31 59 45 L66 76 L34 76 L41 45 Q40 31 50 22 Z" fill={`url(#${id}_cloak)`} stroke="#e4e4e7" strokeWidth="1.5" />
      {/* Gold Helm Plate & Glowing Eyes */}
      <path d="M43 26 L57 26 L55 37 L50 40 L45 37 Z" fill={`url(#${id}_gold)`} stroke="#422006" strokeWidth="1.1" />
      <circle cx="47.5" cy="31.5" r="1.2" fill="#38bdf8" />
      <circle cx="52.5" cy="31.5" r="1.2" fill="#38bdf8" />

      {/* Diagonal Scepter / Bishop Cleft */}
      <line x1="40" y1="68" x2="60" y2="43" stroke={`url(#${id}_gold)`} strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="50" cy="55.5" r="3" fill="#38bdf8" stroke="#fde047" strokeWidth="1.1" />

      <ChessPedestal isWhite={false} rank="minor" accentColor="#10b981" idPrefix={id} />
    </svg>
  );
}

function VenomKnight({ className }) {
  const id = usePieceId('vnk');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Unmistakable Left-Facing Chess Knight Symbiote Profile */}
      <path
        d="M66 76 L67 52 Q70 28 57 17 L48 11 L43 18 Q30 22 20 33 L29 36 L22 44 L36 42 Q40 42 44 40 L44 45 Q33 56 31 76 Z"
        fill="#09090b"
        stroke="#e4e4e7"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Jagged Symbiote White Eye */}
      <path d="M35 24 L46 21 L43 28 L35 28 Z" fill="#ffffff" />
      {/* Razor Fangs in Open Left-Facing Jaw */}
      <polygon points="24,35 27,39 29,35" fill="#ffffff" />
      <polygon points="30,36 33,40 35,36" fill="#ffffff" />
      <polygon points="25,43 28,39 30,42" fill="#ffffff" />
      {/* Whipping Crimson Tongue */}
      <path d="M27 39 Q17 42 16 49 Q22 45 27 42 Z" fill="#ef4444" stroke="#7f1d1d" strokeWidth="0.8" />
      {/* White Spider Chest Crest */}
      <path d="M50 53 L56 61 L50 70 L44 61 Z" fill="#ffffff" />
      <path d="M44 58 L37 52 M44 63 L36 67 M56 58 L63 52 M56 63 L64 67" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />

      <ChessPedestal isWhite={false} rank="minor" accentColor="#ef4444" idPrefix={id} />
    </svg>
  );
}

function HydraPawn({ className }) {
  const id = usePieceId('hyp');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Compact Pawn Torso */}
      <path
        d="M39 48 Q35 61 29 77 L71 77 Q65 61 61 48 Z"
        fill="#14532d"
        stroke="#e4e4e7"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Crimson Hydra Crest on Chest */}
      <circle cx="50" cy="58" r="5" fill="#dc2626" />
      <path d="M46 62 L42 69 M50 63 L50 70 M54 62 L58 69" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />

      {/* Neck Collar */}
      <rect x="37" y="44" width="26" height="4.5" rx="2.2" fill="#3f3f46" stroke="#e4e4e7" strokeWidth="1.2" />

      {/* Compact Spherical Trooper Dome Helmet */}
      <circle cx="50" cy="34" r="11.5" fill="#18181b" stroke="#e4e4e7" strokeWidth="1.5" />
      {/* Glowing Crimson Twin Goggles */}
      <circle cx="45.5" cy="34.5" r="3" fill="#ef4444" stroke="#fca5a5" strokeWidth="0.8" />
      <circle cx="54.5" cy="34.5" r="3" fill="#ef4444" stroke="#fca5a5" strokeWidth="0.8" />

      <ChessPedestal isWhite={false} rank="pawn" accentColor="#dc2626" idPrefix={id} />
    </svg>
  );
}

export function MarvelAvengersChessPiece({ type, isWhite, className }) {
  if (isWhite) {
    switch (type) {
      case 'k': return <IronManKing className={className} />;
      case 'q': return <ThorQueen className={className} />;
      case 'r': return <CaptainAmericaRook className={className} />;
      case 'b': return <DoctorStrangeBishop className={className} />;
      case 'n': return <BlackPantherKnight className={className} />;
      case 'p':
      default:  return <ShieldPawn className={className} />;
    }
  } else {
    switch (type) {
      case 'k': return <ThanosKing className={className} />;
      case 'q': return <ScarletWitchQueen className={className} />;
      case 'r': return <HydraCitadelRook className={className} />;
      case 'b': return <LokiBishop className={className} />;
      case 'n': return <VenomKnight className={className} />;
      case 'p':
      default:  return <HydraPawn className={className} />;
    }
  }
}

