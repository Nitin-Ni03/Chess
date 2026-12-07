import React from 'react';
import { ChessPedestal, usePieceId } from './pieceShared';

// ─────────────────────────────────────────────────────────────────────────────
// WHITE: X-MEN
// ─────────────────────────────────────────────────────────────────────────────

function ProfessorXKing({ className }) {
  const id = usePieceId('pxk');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_metal`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="45%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
        <linearGradient id={`${id}_suit`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e40af" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
      </defs>

      {/* Psychic Telepathy Halo Arcs */}
      <path d="M26 24 A28 28 0 0 1 74 24" stroke="#38bdf8" strokeWidth="1.4" strokeDasharray="3 2" opacity="0.85" />
      <path d="M32 19 A22 22 0 0 1 68 19" stroke="#facc15" strokeWidth="1.2" opacity="0.7" />

      {/* King Sovereign X-Cross Finial */}
      <path d="M50 3 L54 9 L50 14 L46 9 Z" fill="#facc15" stroke="#422006" strokeWidth="1.2" />
      <rect x="44" y="7" width="12" height="3" rx="1.2" fill="#facc15" stroke="#422006" strokeWidth="1" />

      {/* Xavier Suit & Gold Shoulder Epaulettes */}
      <path d="M24 50 Q26 40 37 39 L63 39 Q74 40 76 50 L70 76 L30 76 Z" fill={`url(#${id}_suit)`} stroke="#1e293b" strokeWidth="1.7" />
      <path d="M24 50 Q28 42 38 41 L35 53 L26 55 Z" fill="#facc15" stroke="#713f12" strokeWidth="1.2" />
      <path d="M76 50 Q72 42 62 41 L65 53 L74 55 Z" fill="#facc15" stroke="#713f12" strokeWidth="1.2" />

      {/* Gold X-Men Medallion on Chest */}
      <circle cx="50" cy="56" r="10.5" fill="#facc15" stroke="#713f12" strokeWidth="1.4" />
      <circle cx="50" cy="56" r="8" fill="#1e3a8a" />
      <path d="M44.5 50.5 L55.5 61.5 M55.5 50.5 L44.5 61.5" stroke="#facc15" strokeWidth="2.6" strokeLinecap="round" />

      {/* Sculpted Cerebro Cybernetic Crowned Helm */}
      <path d="M37 25 Q37 14 50 14 Q63 14 63 25 L60 37 Q55 41 50 41 Q45 41 40 37 Z" fill="#fde68a" stroke="#475569" strokeWidth="1.5" />
      <path d="M35 26 Q37 13 50 13 Q63 13 65 26 L61 28 Q50 22 39 28 Z" fill={`url(#${id}_metal)`} stroke="#334155" strokeWidth="1.3" />
      {/* Glowing Cyan Cerebro Temple Nodes */}
      <circle cx="37" cy="26" r="2.6" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="0.9" />
      <circle cx="63" cy="26" r="2.6" fill="#38bdf8" stroke="#0c4a6e" strokeWidth="0.9" />
      <circle cx="45.5" cy="29.5" r="1.2" fill="#0284c7" />
      <circle cx="54.5" cy="29.5" r="1.2" fill="#0284c7" />

      <ChessPedestal isWhite={true} rank="royal" accentColor="#facc15" idPrefix={id} />
    </svg>
  );
}

function StormQueen({ className }) {
  const id = usePieceId('stq');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_hair`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id={`${id}_cape`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e293b" />
          <stop offset="100%" stopColor="#0f172a" />
        </linearGradient>
      </defs>

      {/* Flowing Tempest Cape (Queen Silhouette) */}
      <path d="M31 38 Q15 54 19 76 L81 76 Q85 54 69 38 Z" fill={`url(#${id}_cape)`} stroke="#facc15" strokeWidth="1.6" strokeLinejoin="round" />

      {/* Queen 5-Peak Golden Lightning Coronet */}
      <path d="M36 22 L30 11 L41 16 L50 6 L59 16 L70 11 L64 22 Z" fill="#facc15" stroke="#713f12" strokeWidth="1.3" strokeLinejoin="round" />
      <circle cx="50" cy="6" r="2.1" fill="#38bdf8" />
      <circle cx="30" cy="11" r="1.8" fill="#38bdf8" />
      <circle cx="70" cy="11" r="1.8" fill="#38bdf8" />

      {/* Flowing Silver-White Mane & Visage */}
      <path d="M34 21 Q27 33 31 44 L69 44 Q73 33 66 21 Z" fill={`url(#${id}_hair)`} stroke="#475569" strokeWidth="1.3" />
      <path d="M40 22 Q40 37 50 39 Q60 37 60 22 Z" fill="#92400e" stroke="#451a03" strokeWidth="1.1" />
      {/* Glowing Lightning-White Eyes */}
      <ellipse cx="45.5" cy="28" rx="2.2" ry="1.3" fill="#ffffff" />
      <ellipse cx="54.5" cy="28" rx="2.2" ry="1.3" fill="#ffffff" />

      {/* White/Gold Storm Tunic & Lightning Bolts */}
      <path d="M37 40 L63 40 L66 76 L34 76 Z" fill="#f8fafc" stroke="#334155" strokeWidth="1.4" />
      <polygon points="50,43 56,52 51,52 55,63 45,51 50,51" fill="#facc15" stroke="#b45309" strokeWidth="0.9" />
      <path d="M24 51 L33 46 L29 55 L35 58" stroke="#38bdf8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M76 51 L67 46 L71 55 L65 58" stroke="#38bdf8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />

      <ChessPedestal isWhite={true} rank="royal" accentColor="#38bdf8" idPrefix={id} />
    </svg>
  );
}

function WolverineRook({ className }) {
  const id = usePieceId('wvr');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_claw`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#94a3b8" />
          <stop offset="50%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#64748b" />
        </linearGradient>
      </defs>

      {/* 3 Towering Adamantium Claws Forming Flat Rook Battlements! */}
      <path d="M32 23 L30 9 L36 10 L38 23 Z" fill={`url(#${id}_claw)`} stroke="#1e293b" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M47 23 L47 8 L53 8 L53 23 Z" fill={`url(#${id}_claw)`} stroke="#1e293b" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M62 23 L64 10 L70 9 L68 23 Z" fill={`url(#${id}_claw)`} stroke="#1e293b" strokeWidth="1.4" strokeLinejoin="round" />

      {/* Solid Yellow-Gold & Cobalt X-Fortress Keep */}
      <path d="M28 22 L72 22 L72 28 L68 31 L68 76 L32 76 L32 31 L28 28 Z" fill="#facc15" stroke="#1e293b" strokeWidth="1.8" strokeLinejoin="round" />
      <rect x="28" y="22" width="44" height="5" fill="#1e3a8a" stroke="#1e293b" strokeWidth="1.2" />

      {/* Wolverine Iconic Flared Black-and-Yellow Mask */}
      <path d="M36 44 L29 31 L42 37 L58 37 L71 31 L64 44 L59 54 L41 54 Z" fill="#0f172a" stroke="#1e293b" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M41 44 L59 44 L56 54 L44 54 Z" fill="#fde68a" />
      <polygon points="41,42 47,44 43,46" fill="#ffffff" />
      <polygon points="59,42 53,44 57,46" fill="#ffffff" />

      {/* Classic X-Belt & Tiger Stripes */}
      <path d="M33 58 L41 61 L33 65 Z" fill="#0f172a" />
      <path d="M67 58 L59 61 L67 65 Z" fill="#0f172a" />
      <rect x="32" y="68" width="36" height="5" fill="#dc2626" stroke="#1e293b" strokeWidth="1.1" />
      <circle cx="50" cy="70.5" r="4" fill="#facc15" stroke="#1e293b" strokeWidth="1.2" />
      <path d="M48 68.5 L52 72.5 M52 68.5 L48 72.5" stroke="#1e293b" strokeWidth="1.4" strokeLinecap="round" />

      <ChessPedestal isWhite={true} rank="minor" accentColor="#facc15" idPrefix={id} />
    </svg>
  );
}

function CyclopsBishop({ className }) {
  const id = usePieceId('cyb');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Glowing Ruby-Quartz Top Bishop Finial Orb */}
      <circle cx="50" cy="8.5" r="4.2" fill="#ef4444" stroke="#facc15" strokeWidth="1.4" />
      <circle cx="48.8" cy="7.3" r="1.3" fill="#fecaca" />

      {/* Sleek Pointed Blue-Gold Mitre Spire */}
      <path
        d="M50 13 Q62 24 61 42 L66 76 L34 76 L39 42 Q38 24 50 13 Z"
        fill="#1d4ed8"
        stroke="#1e293b"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Diagonal Gold Bishop Sash */}
      <path d="M38 66 L61 43 L62 49 L39 72 Z" fill="#facc15" stroke="#713f12" strokeWidth="0.9" />

      {/* Cyclops Ruby-Quartz Visor & Optic Beam Slit */}
      <rect x="37" y="27" width="26" height="8" rx="3" fill="#facc15" stroke="#422006" strokeWidth="1.3" />
      <rect x="39" y="29" width="22" height="4" rx="1.5" fill="#ef4444" />
      <line x1="41" y1="31" x2="59" y2="31" stroke="#fecaca" strokeWidth="1.2" strokeLinecap="round" />

      {/* Gold X-Chest Badge */}
      <circle cx="50" cy="54" r="6" fill="#facc15" stroke="#1e293b" strokeWidth="1.2" />
      <path d="M47 51 L53 57 M53 51 L47 57" stroke="#dc2626" strokeWidth="1.8" strokeLinecap="round" />

      <ChessPedestal isWhite={true} rank="minor" accentColor="#ef4444" idPrefix={id} />
    </svg>
  );
}

function BeastKnight({ className }) {
  const id = usePieceId('bsn');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_fur`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="60%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>

      {/* Unmistakable Left-Facing Chess Knight Silhouette (Beast's Sweeping Mane & Profile) */}
      <path
        d="M67 76 L68 50 Q70 28 57 16 L60 9 L50 15 L44 9 L41 18 Q29 22 21 33 L24 41 L36 42 Q40 42 44 39 L44 44 Q33 55 31 76 Z"
        fill={`url(#${id}_fur)`}
        stroke="#0f172a"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Swept Fur Tuft Details */}
      <path d="M51 17 Q62 27 61 46" stroke="#93c5fd" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M47 22 Q56 32 55 48" stroke="#60a5fa" strokeWidth="1.2" strokeLinecap="round" />

      {/* Fierce Intelligent Eye & Fanged Grin */}
      <path d="M32 28 L39 26.5 L37.5 30 Z" fill="#fef08a" stroke="#1e293b" strokeWidth="0.6" />
      <path d="M25 36 L34 36 L31 39 Z" fill="#ffffff" />

      {/* Golden X-Collar Band on Knight Neck */}
      <path d="M36 56 L66 56 L67 62 L35 62 Z" fill="#facc15" stroke="#713f12" strokeWidth="1.2" />
      <circle cx="50" cy="59" r="3.5" fill="#1e3a8a" stroke="#facc15" strokeWidth="1" />

      <ChessPedestal isWhite={true} rank="minor" accentColor="#3b82f6" idPrefix={id} />
    </svg>
  );
}

function XMenPawn({ className }) {
  const id = usePieceId('xmp');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Compact Pawn Torso */}
      <path d="M39 48 Q35 61 29 77 L71 77 Q65 61 61 48 Z" fill="#1d4ed8" stroke="#1e293b" strokeWidth="1.7" strokeLinejoin="round" />
      {/* Gold X-Vest Stripe */}
      <path d="M43 52 L57 52 L55 70 L45 70 Z" fill="#facc15" stroke="#713f12" strokeWidth="1.1" />
      <circle cx="50" cy="60" r="5" fill="#1e3a8a" stroke="#facc15" strokeWidth="1.2" />
      <path d="M47.5 57.5 L52.5 62.5 M52.5 57.5 L47.5 62.5" stroke="#facc15" strokeWidth="1.7" strokeLinecap="round" />

      {/* Collar */}
      <rect x="37" y="44" width="26" height="4.5" rx="2.2" fill="#facc15" stroke="#1e293b" strokeWidth="1.2" />

      {/* Spherical Cadet Helm */}
      <circle cx="50" cy="34" r="11.5" fill="#1d4ed8" stroke="#1e293b" strokeWidth="1.7" />
      <path d="M41 32 Q50 36 59 32 L58 37 Q50 39 42 37 Z" fill="#facc15" stroke="#713f12" strokeWidth="0.9" />

      <ChessPedestal isWhite={true} rank="pawn" accentColor="#facc15" idPrefix={id} />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// BLACK: BROTHERHOOD OF MUTANTS
// ─────────────────────────────────────────────────────────────────────────────

function MagnetoKing({ className }) {
  const id = usePieceId('mgk');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_helm`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
        <linearGradient id={`${id}_cape`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7e22ce" />
          <stop offset="100%" stopColor="#2e1065" />
        </linearGradient>
      </defs>

      {/* Orbiting Floating Steel Shards */}
      <polygon points="18,32 23,28 21,36" fill="#cbd5e1" stroke="#334155" strokeWidth="0.8" />
      <polygon points="82,32 77,28 79,36" fill="#cbd5e1" stroke="#334155" strokeWidth="0.8" />

      {/* Sovereign Magneto Crown Finial */}
      <path d="M50 3 L54 9 L50 14 L46 9 Z" fill="#c084fc" stroke="#e4e4e7" strokeWidth="1.1" />
      <rect x="44" y="7" width="12" height="3" rx="1.2" fill="#c084fc" stroke="#e4e4e7" strokeWidth="1" />

      {/* Royal Purple Cape & Crimson Breastplate */}
      <path d="M22 49 Q25 40 37 39 L63 39 Q75 40 78 49 L73 76 L27 76 Z" fill={`url(#${id}_cape)`} stroke="#e4e4e7" strokeWidth="1.5" />
      <path d="M35 42 L65 42 L62 74 L38 74 Z" fill={`url(#${id}_helm)`} stroke="#18181b" strokeWidth="1.4" />
      <path d="M40 44 L50 54 L60 44" stroke="#c084fc" strokeWidth="2.4" strokeLinecap="round" fill="none" />

      {/* Iconic Horned Magneto Helmet */}
      <path
        d="M36 25 Q37 13 50 13 Q63 13 64 25 L61 38 L55 38 L54 27 L46 27 L45 38 L39 38 Z"
        fill={`url(#${id}_helm)`}
        stroke="#e4e4e7"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M46 27 L54 27 L54 37 L46 37 Z" fill="#18181b" />
      <circle cx="47.5" cy="30.5" r="1.3" fill="#ffffff" />
      <circle cx="52.5" cy="30.5" r="1.3" fill="#ffffff" />

      <ChessPedestal isWhite={false} rank="royal" accentColor="#a855f7" idPrefix={id} />
    </svg>
  );
}

function MystiqueQueen({ className }) {
  const id = usePieceId('myq');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Flowing Dark Cloak (Queen silhouette) */}
      <path d="M32 37 Q17 55 20 76 L80 76 Q83 55 68 37 Z" fill="#1e1b4b" stroke="#e4e4e7" strokeWidth="1.4" />

      {/* 5-Point Gold Skull Coronet */}
      <path d="M36 23 L30 11 L41 17 L50 6 L59 17 L70 11 L64 23 Z" fill="#e2e8f0" stroke="#475569" strokeWidth="1.3" strokeLinejoin="round" />
      <circle cx="50" cy="15" r="3" fill="#ffffff" stroke="#18181b" strokeWidth="1" />

      {/* Crimson Hair & Cobalt Visage */}
      <path d="M35 22 Q30 33 34 42 L66 42 Q70 33 65 22 Z" fill="#dc2626" stroke="#450a0a" strokeWidth="1.2" />
      <path d="M40 22 Q40 37 50 39 Q60 37 60 22 Z" fill="#2563eb" stroke="#1e3a8a" strokeWidth="1.1" />
      {/* Piercing Golden Eyes */}
      <ellipse cx="45.5" cy="28.5" rx="2.1" ry="1.2" fill="#facc15" />
      <ellipse cx="54.5" cy="28.5" rx="2.1" ry="1.2" fill="#facc15" />

      {/* White Shapeshifter Tunic & Skull Belt */}
      <path d="M37 40 L63 40 L66 76 L34 76 Z" fill="#1e3a8a" stroke="#e4e4e7" strokeWidth="1.3" />
      <circle cx="50" cy="56" r="6" fill="#f8fafc" stroke="#18181b" strokeWidth="1.2" />
      <circle cx="48" cy="55" r="1.2" fill="#18181b" />
      <circle cx="52" cy="55" r="1.2" fill="#18181b" />
      <line x1="36" y1="67" x2="64" y2="67" stroke="#facc15" strokeWidth="2.5" />

      <ChessPedestal isWhite={false} rank="royal" accentColor="#ec4899" idPrefix={id} />
    </svg>
  );
}

function SabretoothRook({ className }) {
  const id = usePieceId('sbr');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Feral Jagged Fortress Battlements */}
      <path
        d="M27 11 L36 11 L36 17 L44 17 L44 11 L56 11 L56 17 L64 17 L64 11 L73 11 L73 25 L68 29 L68 76 L32 76 L32 29 L27 25 Z"
        fill="#451a03"
        stroke="#e4e4e7"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="27" y="22" width="46" height="4.5" fill="#d97706" stroke="#18181b" strokeWidth="1.1" />
      {/* Fur Ruff Collar */}
      <path d="M32 32 L40 27 L45 34 L50 27 L55 34 L60 27 L68 32 L64 42 L36 42 Z" fill="#fde68a" stroke="#451a03" strokeWidth="1.2" />
      {/* Dual Saber Fangs & Claw Marks */}
      <polygon points="41,44 45,63 49,44" fill="#ffffff" stroke="#18181b" strokeWidth="1.1" />
      <polygon points="51,44 55,63 59,44" fill="#ffffff" stroke="#18181b" strokeWidth="1.1" />
      <path d="M37 68 L63 68" stroke="#ef4444" strokeWidth="2.2" strokeLinecap="round" />

      <ChessPedestal isWhite={false} rank="minor" accentColor="#d97706" idPrefix={id} />
    </svg>
  );
}

function PyroBishop({ className }) {
  const id = usePieceId('pyb');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Blazing Fire Orb Finial */}
      <circle cx="50" cy="8.5" r="4.2" fill="#f97316" stroke="#fde047" strokeWidth="1.4" />
      <circle cx="50" cy="8.5" r="2" fill="#fef08a" />

      {/* Sleek Pointed Crimson/Gold Mitre Spire */}
      <path
        d="M50 13 Q62 24 61 42 L66 76 L34 76 L39 42 Q38 24 50 13 Z"
        fill="#7f1d1d"
        stroke="#e4e4e7"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Diagonal Flame Sash */}
      <path d="M39 67 Q49 56 61 44 L62 50 Q51 62 40 72 Z" fill="#f97316" />
      {/* Pyro Mask & Glowing Flame Visor */}
      <path d="M40 24 L60 24 L57 38 L50 41 L43 38 Z" fill="#facc15" stroke="#451a03" strokeWidth="1.2" />
      <path d="M42 29 L48 31 L43 33 Z" fill="#ef4444" />
      <path d="M58 29 L52 31 L57 33 Z" fill="#ef4444" />
      {/* Blue-Orange Flame Crest */}
      <path d="M50 45 Q57 53 50 64 Q43 53 50 45 Z" fill="#38bdf8" stroke="#f97316" strokeWidth="1.4" />

      <ChessPedestal isWhite={false} rank="minor" accentColor="#f97316" idPrefix={id} />
    </svg>
  );
}

function ToadKnight({ className }) {
  const id = usePieceId('tdn');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Unmistakable Left-Facing Leaping Chess Knight Profile */}
      <path
        d="M66 76 L67 52 Q69 30 57 18 L47 13 L42 19 Q30 23 21 33 L28 38 L37 39 Q41 40 44 38 L44 45 Q33 56 31 76 Z"
        fill="#15803d"
        stroke="#e4e4e7"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Amber Aviator Goggles */}
      <circle cx="38" cy="26" r="4.5" fill="#fbbf24" stroke="#18181b" strokeWidth="1.3" />
      <circle cx="38" cy="26" r="2" fill="#78350f" />
      {/* Whipping Crimson Tongue */}
      <path d="M25 36 Q15 39 14 47 Q20 42 28 39 Z" fill="#ec4899" stroke="#831843" strokeWidth="0.8" />
      {/* Ragged Plum Collar */}
      <path d="M35 55 L44 50 L51 57 L58 50 L67 55 L65 65 L35 65 Z" fill="#581c87" stroke="#e4e4e7" strokeWidth="1.2" />

      <ChessPedestal isWhite={false} rank="minor" accentColor="#22c55e" idPrefix={id} />
    </svg>
  );
}

function BrotherhoodPawn({ className }) {
  const id = usePieceId('bhp');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Compact Pawn Torso */}
      <path d="M39 48 Q35 61 29 77 L71 77 Q65 61 61 48 Z" fill="#4c1d95" stroke="#e4e4e7" strokeWidth="1.5" strokeLinejoin="round" />
      <circle cx="50" cy="60" r="6" fill="#be123c" stroke="#fda4af" strokeWidth="1.1" />
      <path d="M47 57 L53 63 M53 57 L47 63" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" />

      {/* Collar */}
      <rect x="37" y="44" width="26" height="4.5" rx="2.2" fill="#701a75" stroke="#e4e4e7" strokeWidth="1.2" />

      {/* Spherical Acolyte Helmet */}
      <circle cx="50" cy="34" r="11.5" fill="#2e1065" stroke="#e4e4e7" strokeWidth="1.5" />
      <path d="M41 33 Q50 36 59 33 L58 37 Q50 39 42 37 Z" fill="#ec4899" stroke="#f9a8d4" strokeWidth="0.8" />

      <ChessPedestal isWhite={false} rank="pawn" accentColor="#ec4899" idPrefix={id} />
    </svg>
  );
}

export function MarvelXMenChessPiece({ type, isWhite, className }) {
  if (isWhite) {
    switch (type) {
      case 'k': return <ProfessorXKing className={className} />;
      case 'q': return <StormQueen className={className} />;
      case 'r': return <WolverineRook className={className} />;
      case 'b': return <CyclopsBishop className={className} />;
      case 'n': return <BeastKnight className={className} />;
      case 'p':
      default:  return <XMenPawn className={className} />;
    }
  } else {
    switch (type) {
      case 'k': return <MagnetoKing className={className} />;
      case 'q': return <MystiqueQueen className={className} />;
      case 'r': return <SabretoothRook className={className} />;
      case 'b': return <PyroBishop className={className} />;
      case 'n': return <ToadKnight className={className} />;
      case 'p':
      default:  return <BrotherhoodPawn className={className} />;
    }
  }
}

