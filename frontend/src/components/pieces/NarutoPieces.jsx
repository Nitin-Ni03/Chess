import React from 'react';
import { ChessPedestal, usePieceId } from './pieceShared';

// ─────────────────────────────────────────────────────────────────────────────
// WHITE: KONOHA / HIDDEN LEAF ALLIANCE
// ─────────────────────────────────────────────────────────────────────────────

function NarutoKing({ className }) {
  const id = usePieceId('nrk');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_sage`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="55%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#c2410c" />
        </linearGradient>
        <radialGradient id={`${id}_rasen`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </radialGradient>
      </defs>

      {/* Hokage Flame / Kurama Crown Finial */}
      <path d="M50 3 L54 9 L50 14 L46 9 Z" fill="#f97316" stroke="#431407" strokeWidth="1.2" />
      <path d="M43 9 L50 5 L57 9" stroke="#fde047" strokeWidth="1.8" strokeLinecap="round" fill="none" />

      {/* Golden Six-Paths Hokage Cloak & Pauldrons */}
      <path d="M22 50 Q25 40 37 39 L63 39 Q75 40 78 50 L72 76 L28 76 Z" fill={`url(#${id}_sage)`} stroke="#431407" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M37 40 L63 40 L65 76 L35 76 Z" fill="#18181b" stroke="#f97316" strokeWidth="1.2" />

      {/* 6 Magatama Necklace Beads */}
      <circle cx="40" cy="43" r="1.9" fill="#fde047" />
      <circle cx="44" cy="46" r="1.9" fill="#fde047" />
      <circle cx="50" cy="47.5" r="2.2" fill="#fde047" />
      <circle cx="56" cy="46" r="1.9" fill="#fde047" />
      <circle cx="60" cy="43" r="1.9" fill="#fde047" />

      {/* Glowing Cyan Rasengan Sphere at Core */}
      <circle cx="50" cy="60" r="9" fill={`url(#${id}_rasen)`} stroke="#bae6fd" strokeWidth="1.2" />
      <ellipse cx="50" cy="60" rx="8" ry="3" stroke="#ffffff" strokeWidth="0.9" opacity="0.7" transform="rotate(-25 50 60)" />

      {/* Spiky Golden Hair, Visage & Konoha Headband */}
      <path d="M35 23 L31 15 L40 18 L44 10 L50 16 L56 10 L60 18 L69 15 L65 23 Z" fill="#facc15" stroke="#713f12" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M39 23 Q39 38 50 40 Q61 38 61 23 Z" fill="#fed7aa" stroke="#7c2d12" strokeWidth="1.2" />
      {/* Headband */}
      <rect x="38" y="21" width="24" height="5" rx="1.5" fill="#1e293b" />
      <rect x="43" y="21.5" width="14" height="4" rx="1" fill="#e2e8f0" stroke="#475569" strokeWidth="0.7" />
      {/* Sage Eyes & Whisker Marks */}
      <circle cx="45.5" cy="29" r="1.3" fill="#f59e0b" />
      <circle cx="54.5" cy="29" r="1.3" fill="#f59e0b" />
      <path d="M40 31.5 L43.5 32 M40 33.5 L43.5 33.5 M60 31.5 L56.5 32 M60 33.5 L56.5 33.5" stroke="#9a3412" strokeWidth="0.9" strokeLinecap="round" />

      <ChessPedestal isWhite={true} rank="royal" accentColor="#f97316" idPrefix={id} />
    </svg>
  );
}

function SakuraQueen({ className }) {
  const id = usePieceId('skq');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Swirling Cherry Blossom & Crimson Haori (Queen silhouette) */}
      <path d="M32 37 Q17 54 20 76 L80 76 Q83 54 68 37 Z" fill="#be123c" stroke="#1e293b" strokeWidth="1.7" strokeLinejoin="round" />
      <path d="M38 40 L62 40 L65 76 L35 76 Z" fill="#fdf2f8" stroke="#9f1239" strokeWidth="1.3" />

      {/* 5-Point Sakura Blossom Coronet */}
      <path d="M36 22 L31 11 L41 17 L50 6 L59 17 L69 11 L64 22 Z" fill="#f472b6" stroke="#831843" strokeWidth="1.2" strokeLinejoin="round" />
      <circle cx="50" cy="6" r="2.2" fill="#a855f7" stroke="#ffffff" strokeWidth="0.8" />

      {/* Pink Hair & Byakugo Diamond Forehead Seal */}
      <path d="M35 21 Q29 33 34 42 L66 42 Q71 33 65 21 Z" fill="#f9a8d4" stroke="#9d174d" strokeWidth="1.2" />
      <path d="M40 22 Q40 37 50 39 Q60 37 60 22 Z" fill="#fed7aa" stroke="#7c2d12" strokeWidth="1.1" />
      {/* Byakugo Seal */}
      <polygon points="50,22.5 52,25 50,27.5 48,25" fill="#7c3aed" />
      <circle cx="45.5" cy="29.5" r="1.3" fill="#16a34a" />
      <circle cx="54.5" cy="29.5" r="1.3" fill="#16a34a" />

      {/* Cherry Blossom Petals & Healing Seal on Tunic */}
      <circle cx="50" cy="56" r="8" fill="#fce7f3" stroke="#be123c" strokeWidth="1.3" />
      <circle cx="50" cy="52" r="2.4" fill="#f472b6" />
      <circle cx="53.8" cy="54.8" r="2.4" fill="#f472b6" />
      <circle cx="52.4" cy="59.2" r="2.4" fill="#f472b6" />
      <circle cx="47.6" cy="59.2" r="2.4" fill="#f472b6" />
      <circle cx="46.2" cy="54.8" r="2.4" fill="#f472b6" />
      <circle cx="50" cy="56" r="1.6" fill="#facc15" />

      <ChessPedestal isWhite={true} rank="royal" accentColor="#ec4899" idPrefix={id} />
    </svg>
  );
}

function KakashiRook({ className }) {
  const id = usePieceId('kkr');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Crenellated Konoha Jonin Watchtower */}
      <path
        d="M27 11 L36 11 L36 17 L44 17 L44 11 L56 11 L56 17 L64 17 L64 11 L73 11 L73 25 L68 29 L68 76 L32 76 L32 29 L27 25 Z"
        fill="#15803d"
        stroke="#052e16"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Silver-Spiked Battlement Rim */}
      <rect x="27" y="21" width="46" height="5" fill="#e2e8f0" stroke="#1e293b" strokeWidth="1.2" />

      {/* Kakashi Tilted Leaf Headband & Mask Plate */}
      <rect x="34" y="31" width="32" height="15" rx="3" fill="#1e293b" stroke="#94a3b8" strokeWidth="1.1" />
      {/* Tilted Forehead Band Covering Right Eye */}
      <path d="M34 32 L66 36 L66 41 L34 37 Z" fill="#94a3b8" stroke="#1e293b" strokeWidth="1" />
      {/* Visible Left Sharingan Eye */}
      <circle cx="43" cy="40" r="3" fill="#ef4444" stroke="#18181b" strokeWidth="0.9" />
      <circle cx="43" cy="40" r="1.2" fill="#09090b" />

      {/* Crackling Chidori Lightning & Uzumaki Spiral Crest */}
      <circle cx="50" cy="60" r="9.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="1.4" />
      <path d="M44 57 L50 53 L48 60 L56 58 L50 67 L52 60 Z" fill="#7dd3fc" />
      <path d="M33 55 L39 59 L35 64" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M67 55 L61 59 L65 64" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />

      <ChessPedestal isWhite={true} rank="minor" accentColor="#22c55e" idPrefix={id} />
    </svg>
  );
}

function JiraiyaBishop({ className }) {
  const id = usePieceId('jrb');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Top Sage Chakra Finial Orb */}
      <circle cx="50" cy="8.5" r="4.2" fill="#ef4444" stroke="#fde047" strokeWidth="1.4" />

      {/* Tall Pointed Sage Mitre Spire */}
      <path
        d="M50 13 Q63 24 62 42 L67 76 L33 76 L38 42 Q37 24 50 13 Z"
        fill="#b91c1c"
        stroke="#1e293b"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* White Mane & Horned "Oil" Headband */}
      <path d="M41 24 L59 24 L61 39 L50 42 L39 39 Z" fill="#f8fafc" stroke="#475569" strokeWidth="1.2" />
      <path d="M43 22 L40 16 L47 20 L53 20 L60 16 L57 22 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="1.1" />
      <rect x="46" y="19" width="8" height="5" rx="1" fill="#e2e8f0" stroke="#1e293b" strokeWidth="0.9" />
      {/* Kabuki Red Streaks */}
      <line x1="43" y1="30" x2="43" y2="37" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
      <line x1="57" y1="30" x2="57" y2="37" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />

      {/* Giant Summoning Scroll Strapped Diagonally (Bishop Mitre Sash!) */}
      <path d="M36 67 L61 42 L66 47 L41 72 Z" fill="#991b1b" stroke="#fde047" strokeWidth="1.3" />
      <circle cx="63.5" cy="44.5" r="3" fill="#fde047" stroke="#78350f" strokeWidth="1" />
      <circle cx="38.5" cy="69.5" r="3" fill="#fde047" stroke="#78350f" strokeWidth="1" />

      <ChessPedestal isWhite={true} rank="minor" accentColor="#ef4444" idPrefix={id} />
    </svg>
  );
}

function SasukeKnight({ className }) {
  const id = usePieceId('ssn');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={`${id}_sus`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="55%" stopColor="#6d28d9" />
          <stop offset="100%" stopColor="#3b0764" />
        </linearGradient>
      </defs>

      {/* Unmistakable Left-Facing Chess Knight Silhouette (Tengu Susanoo Armored Profile) */}
      <path
        d="M66 76 L67 51 Q70 28 57 17 L59 9 L49 16 L43 9 L41 18 Q29 23 20 33 L25 40 L37 41 Q41 41 44 39 L44 45 Q33 56 31 76 Z"
        fill={`url(#${id}_sus)`}
        stroke="#e9d5ff"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Tengu Nose Crest & Swept Susanoo Ribs */}
      <path d="M29 33 L18 35 L25 40" fill="#7c3aed" stroke="#e9d5ff" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M46 21 Q58 29 58 47" stroke="#ddd6fe" strokeWidth="1.4" strokeLinecap="round" />

      {/* Crimson Sharingan Eye */}
      <circle cx="36" cy="29" r="3" fill="#ef4444" stroke="#ffffff" strokeWidth="0.8" />
      <circle cx="36" cy="29" r="1.2" fill="#09090b" />

      {/* Purple Rope Waist Cord & Uchiha Fan Crest */}
      <path d="M35 55 Q50 61 66 55 L67 61 Q50 67 34 61 Z" fill="#581c87" stroke="#d8b4fe" strokeWidth="1.2" />
      <circle cx="50" cy="68" r="4.5" fill="#dc2626" stroke="#ffffff" strokeWidth="1" />
      <path d="M46 69 A4.5 4.5 0 0 0 54 69 Z" fill="#ffffff" />

      <ChessPedestal isWhite={true} rank="minor" accentColor="#a855f7" idPrefix={id} />
    </svg>
  );
}

function KonohaPawn({ className }) {
  const id = usePieceId('knp');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Compact Pawn Torso */}
      <path d="M39 48 Q35 61 29 77 L71 77 Q65 61 61 48 Z" fill="#15803d" stroke="#052e16" strokeWidth="1.7" strokeLinejoin="round" />
      {/* Crossed Kunai Crest */}
      <path d="M43 55 L57 67 M57 55 L43 67" stroke="#e2e8f0" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="43" cy="67" r="1.8" stroke="#e2e8f0" strokeWidth="1.2" />
      <circle cx="57" cy="67" r="1.8" stroke="#e2e8f0" strokeWidth="1.2" />

      {/* Collar */}
      <rect x="37" y="44" width="26" height="4.5" rx="2.2" fill="#cbd5e1" stroke="#1e293b" strokeWidth="1.2" />

      {/* Spherical Shinobi Dome Head with Konoha Steel Headband */}
      <circle cx="50" cy="34" r="11.5" fill="#f1f5f9" stroke="#1e293b" strokeWidth="1.7" />
      <rect x="39" y="29" width="22" height="7" rx="2" fill="#1e293b" />
      <rect x="42.5" y="30" width="15" height="5" rx="1" fill="#e2e8f0" />
      {/* Leaf Swirl Symbol */}
      <path d="M48 33 Q50 30.5 52 32.5 Q51.5 34.5 49 34 Q48 32 50 32" stroke="#15803d" strokeWidth="1.1" strokeLinecap="round" fill="none" />

      <ChessPedestal isWhite={true} rank="pawn" accentColor="#4ade80" idPrefix={id} />
    </svg>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// BLACK: AKATSUKI
// ─────────────────────────────────────────────────────────────────────────────

function PainKing({ className }) {
  const id = usePieceId('pnk');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Chibaku Tensei Dark Orb & Rinnegan Halo Finial */}
      <circle cx="50" cy="8" r="4.5" fill="#18181b" stroke="#c084fc" strokeWidth="1.5" />
      <circle cx="50" cy="8" r="2" fill="#a855f7" />

      {/* Towering Upturned Akatsuki High-Collar Cloak */}
      <path d="M23 50 Q26 39 36 36 L34 27 L66 27 L64 36 Q74 39 77 50 L72 76 L28 76 Z" fill="#09090b" stroke="#ef4444" strokeWidth="1.6" strokeLinejoin="round" />
      {/* Akatsuki Blood-Red Cloud Emblem */}
      <path d="M40 59 Q43 52 50 54 Q55 50 60 56 Q62 63 55 64 L43 64 Q38 63 40 59 Z" fill="#dc2626" stroke="#fca5a5" strokeWidth="0.9" />

      {/* Spiky Orange Hair & Pain Visage */}
      <path d="M36 22 L32 14 L41 17 L45 11 L50 16 L55 11 L59 17 L68 14 L64 22 Z" fill="#ea580c" stroke="#431407" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M39 22 Q39 37 50 39 Q61 37 61 22 Z" fill="#e2e8f0" stroke="#18181b" strokeWidth="1.2" />
      {/* Slashed Headband */}
      <rect x="39" y="21" width="22" height="4.5" fill="#334155" />
      <line x1="44" y1="23.2" x2="56" y2="23.2" stroke="#cbd5e1" strokeWidth="1.1" />
      {/* Rippled Violet Rinnegan Eyes & Black Piercings */}
      <circle cx="45" cy="29" r="2.6" fill="#c084fc" stroke="#3b0764" strokeWidth="0.8" />
      <circle cx="45" cy="29" r="1.1" stroke="#3b0764" strokeWidth="0.6" />
      <circle cx="55" cy="29" r="2.6" fill="#c084fc" stroke="#3b0764" strokeWidth="0.8" />
      <circle cx="55" cy="29" r="1.1" stroke="#3b0764" strokeWidth="0.6" />
      <line x1="48" y1="33" x2="48" y2="36" stroke="#18181b" strokeWidth="1.2" />
      <line x1="52" y1="33" x2="52" y2="36" stroke="#18181b" strokeWidth="1.2" />

      <ChessPedestal isWhite={false} rank="royal" accentColor="#a855f7" idPrefix={id} />
    </svg>
  );
}

function KonanQueen({ className }) {
  const id = usePieceId('knq');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Soaring White Origami Paper Angel Wings (Unmistakable Queen Width & Majesty!) */}
      <path d="M40 45 L14 26 L21 44 L13 54 L27 60 L22 72 L40 68 Z" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M60 45 L86 26 L79 44 L87 54 L73 60 L78 72 L60 68 Z" fill="#f8fafc" stroke="#334155" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Origami Coronet */}
      <path d="M36 22 L31 11 L41 17 L50 6 L59 17 L69 11 L64 22 Z" fill="#cbd5e1" stroke="#334155" strokeWidth="1.3" strokeLinejoin="round" />

      {/* Blue-Violet Hair, Paper Rose & Akatsuki Cloak */}
      <path d="M37 22 Q34 34 38 41 L62 41 Q66 34 63 22 Z" fill="#4f46e5" stroke="#1e1b4b" strokeWidth="1.2" />
      <circle cx="62" cy="21" r="4.5" fill="#e0e7ff" stroke="#4338ca" strokeWidth="1.1" />
      <path d="M41 23 Q41 37 50 39 Q59 37 59 23 Z" fill="#f1f5f9" stroke="#334155" strokeWidth="1.1" />
      <circle cx="46" cy="29" r="1.4" fill="#f59e0b" />
      <circle cx="54" cy="29" r="1.4" fill="#f59e0b" />

      <path d="M36 40 L64 40 L67 76 L33 76 Z" fill="#09090b" stroke="#ef4444" strokeWidth="1.5" />
      <path d="M42 56 Q46 51 51 53 Q56 50 59 55 Q60 61 54 62 L44 62 Q40 60 42 56 Z" fill="#dc2626" stroke="#fca5a5" strokeWidth="0.8" />

      <ChessPedestal isWhite={false} rank="royal" accentColor="#f43f5e" idPrefix={id} />
    </svg>
  );
}

function KisameRook({ className }) {
  const id = usePieceId('ksr');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Crenellated Shark-Skin Akatsuki Fortress Tower */}
      <path
        d="M27 11 L36 11 L36 17 L44 17 L44 11 L56 11 L56 17 L64 17 L64 11 L73 11 L73 25 L68 29 L68 76 L32 76 L32 29 L27 25 Z"
        fill="#0f172a"
        stroke="#e4e4e7"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="27" y="22" width="46" height="4.5" fill="#1d4ed8" stroke="#e4e4e7" strokeWidth="1" />

      {/* Shark Gill Armor Slits */}
      <line x1="35" y1="36" x2="41" y2="39" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="35" y1="42" x2="41" y2="45" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="65" y1="36" x2="59" y2="39" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="65" y1="42" x2="59" y2="45" stroke="#38bdf8" strokeWidth="1.6" strokeLinecap="round" />

      {/* Bandaged Samehada Greatsword Vertically Centered */}
      <rect x="44" y="29" width="12" height="36" rx="4" fill="#f8fafc" stroke="#475569" strokeWidth="1.4" />
      <line x1="44" y1="37" x2="56" y2="42" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="44" y1="47" x2="56" y2="52" stroke="#94a3b8" strokeWidth="1.5" />
      <line x1="44" y1="57" x2="56" y2="62" stroke="#94a3b8" strokeWidth="1.5" />
      <rect x="48.5" y="65" width="3" height="8" fill="#7c3aed" />

      {/* Red Akatsuki Cloud Accent */}
      <path d="M36 69 Q39 65 44 67 Q47 64 50 68 Q51 73 45 73 L37 73 Z" fill="#dc2626" opacity="0.9" />

      <ChessPedestal isWhite={false} rank="minor" accentColor="#38bdf8" idPrefix={id} />
    </svg>
  );
}

function ItachiBishop({ className }) {
  const id = usePieceId('itb');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Glowing Crimson Mangekyo Sharingan Finial Orb at Peak */}
      <circle cx="50" cy="8.5" r="4.3" fill="#dc2626" stroke="#fca5a5" strokeWidth="1.3" />
      <circle cx="50" cy="8.5" r="1.4" fill="#09090b" />

      {/* Tall Sleek Akatsuki Mitre Spire */}
      <path
        d="M50 13 Q63 24 62 42 L67 76 L33 76 L38 42 Q37 24 50 13 Z"
        fill="#09090b"
        stroke="#ef4444"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Diagonal Crimson Sash */}
      <path d="M38 66 L61 43 L62 49 L39 72 Z" fill="#991b1b" />

      {/* Itachi Visage & Slashed Leaf Headband */}
      <path d="M40 24 L60 24 L57 38 L50 40 L43 38 Z" fill="#f1f5f9" stroke="#18181b" strokeWidth="1.1" />
      <rect x="40" y="23" width="20" height="4.5" fill="#334155" />
      <line x1="44" y1="25.2" x2="56" y2="25.2" stroke="#cbd5e1" strokeWidth="1.1" />
      {/* Crimson Mangekyo Eye */}
      <circle cx="46" cy="31.5" r="2" fill="#ef4444" />
      <circle cx="54" cy="31.5" r="2" fill="#ef4444" />

      {/* Murder of Crows Silhouettes + Red Cloud */}
      <path d="M42 54 Q46 50 50 53 Q54 50 58 54" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      <path d="M41 62 Q45 57 50 59 Q55 56 59 61 Q60 67 54 68 L44 68 Q39 66 41 62 Z" fill="#dc2626" stroke="#fca5a5" strokeWidth="0.8" />

      <ChessPedestal isWhite={false} rank="minor" accentColor="#dc2626" idPrefix={id} />
    </svg>
  );
}

function OrochimaruKnight({ className }) {
  const id = usePieceId('orn');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Unmistakable Left-Facing Coiled White Serpent Chess Knight Profile */}
      <path
        d="M66 76 L67 50 Q69 27 56 17 L48 11 L43 17 Q29 20 19 31 L29 34 L21 41 L37 40 Q42 40 45 38 L45 44 Q33 55 31 76 Z"
        fill="#e2e8f0"
        stroke="#3b0764"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Serpent Scales & Violet Eye Marking */}
      <path d="M35 24 L45 22 L42 29 L35 28 Z" fill="#7c3aed" />
      <ellipse cx="38.5" cy="25.5" rx="2" ry="1.2" fill="#facc15" />
      {/* White Fangs & Forked Crimson Tongue */}
      <polygon points="24,33 27,37 29,33" fill="#ffffff" stroke="#18181b" strokeWidth="0.6" />
      <path d="M25 38 Q16 40 14 46 L18 43 L16 48" stroke="#ef4444" strokeWidth="1.5" strokeLinecap="round" fill="none" />

      {/* Signature Thick Purple Rope Belt Coiled Around Neck */}
      <path d="M34 54 Q50 61 67 54 L68 63 Q50 70 33 63 Z" fill="#6d28d9" stroke="#e9d5ff" strokeWidth="1.3" />
      <path d="M40 57 Q50 63 60 57" stroke="#c084fc" strokeWidth="1.3" fill="none" />

      <ChessPedestal isWhite={false} rank="minor" accentColor="#9333ea" idPrefix={id} />
    </svg>
  );
}

function AkatsukiPawn({ className }) {
  const id = usePieceId('akp');
  return (
    <svg viewBox="0 0 100 100" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Compact Black Cloak Torso with Red Akatsuki Cloud */}
      <path d="M39 48 Q35 61 29 77 L71 77 Q65 61 61 48 Z" fill="#09090b" stroke="#ef4444" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M42 58 Q46 53 51 55 Q56 52 59 57 Q60 63 54 64 L44 64 Q40 62 42 58 Z" fill="#dc2626" stroke="#fca5a5" strokeWidth="0.8" />

      {/* High Collar */}
      <rect x="37" y="44" width="26" height="4.5" rx="2.2" fill="#18181b" stroke="#ef4444" strokeWidth="1.1" />

      {/* Iconic Bamboo Conical Kasa Hat + Shadowed Head */}
      <circle cx="50" cy="36" r="8.5" fill="#18181b" stroke="#52525b" strokeWidth="1.2" />
      <path d="M31 35 L50 21 L69 35 Q50 39 31 35 Z" fill="#a16207" stroke="#fde047" strokeWidth="1.3" strokeLinejoin="round" />
      {/* Hanging White Straw Tassel & Red Eye Gleam */}
      <line x1="34" y1="36" x2="34" y2="43" stroke="#f8fafc" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="47" cy="39" r="1.1" fill="#ef4444" />
      <circle cx="53" cy="39" r="1.1" fill="#ef4444" />

      <ChessPedestal isWhite={false} rank="pawn" accentColor="#dc2626" idPrefix={id} />
    </svg>
  );
}

export function NarutoChessPiece({ type, isWhite, className }) {
  if (isWhite) {
    switch (type) {
      case 'k': return <NarutoKing className={className} />;
      case 'q': return <SakuraQueen className={className} />;
      case 'r': return <KakashiRook className={className} />;
      case 'b': return <JiraiyaBishop className={className} />;
      case 'n': return <SasukeKnight className={className} />;
      case 'p':
      default:  return <KonohaPawn className={className} />;
    }
  } else {
    switch (type) {
      case 'k': return <PainKing className={className} />;
      case 'q': return <KonanQueen className={className} />;
      case 'r': return <KisameRook className={className} />;
      case 'b': return <ItachiBishop className={className} />;
      case 'n': return <OrochimaruKnight className={className} />;
      case 'p':
      default:  return <AkatsukiPawn className={className} />;
    }
  }
}

