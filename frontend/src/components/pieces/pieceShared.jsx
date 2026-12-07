import React, { useId } from 'react';

/**
 * Generates a browser-safe deterministic SVG ID prefix per component instance.
 */
export function usePieceId(prefix = 'p') {
  const raw = useId();
  return `${prefix}_${raw.replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

/**
 * Resolves the effective piece set from the active board theme and explicit pieceSet preference.
 */
export function resolvePieceTheme(boardTheme = 'wood', pieceSet = 'auto') {
  if (pieceSet && pieceSet !== 'auto') {
    return pieceSet;
  }
  switch (boardTheme) {
    case 'marvel-avengers':
    case 'infinity':
      return 'marvel-avengers';
    case 'marvel-xmen':
      return 'marvel-xmen';
    case 'naruto':
    case 'shinobi':
      return 'naruto';
    default:
      return 'classic';
  }
}

/**
 * Sculpted 3D chess pedestal base with strong White vs Black visual polarity
 * and rank-specific width/tiering so every piece sits like a true collector chess figurine.
 */
export function ChessPedestal({ isWhite, rank = 'minor', accentColor, idPrefix }) {
  // Proportions: Pawn is compact, Rook/Knight/Bishop are medium, Queen/King are broad royal pedestals
  const dims =
    rank === 'pawn'
      ? { topW: 36, midW: 44, botW: 52, yTop: 77 }
      : rank === 'royal'
      ? { topW: 52, midW: 62, botW: 70, yTop: 76 }
      : { topW: 44, midW: 54, botW: 62, yTop: 76 };

  const xTopL = 50 - dims.topW / 2;
  const xTopR = 50 + dims.topW / 2;
  const xMidL = 50 - dims.midW / 2;
  const xMidR = 50 + dims.midW / 2;
  const xBotL = 50 - dims.botW / 2;
  const xBotR = 50 + dims.botW / 2;

  const gradId = `${idPrefix}_ped_g`;
  const rimId = `${idPrefix}_ped_r`;

  const lightStops = ['#ffffff', '#e5e7eb', '#9ca3af'];
  const darkStops = ['#3f3f46', '#18181b', '#09090b'];
  const stops = isWhite ? lightStops : darkStops;
  const stroke = isWhite ? '#27272a' : '#e4e4e7';
  const accent = accentColor || (isWhite ? '#f59e0b' : '#ef4444');

  return (
    <g>
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={stops[1]} />
          <stop offset="32%" stopColor={stops[0]} />
          <stop offset="70%" stopColor={stops[1]} />
          <stop offset="100%" stopColor={stops[2]} />
        </linearGradient>
        <linearGradient id={rimId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={accent} stopOpacity="0.65" />
          <stop offset="40%" stopColor="#ffffff" stopOpacity="0.85" />
          <stop offset="100%" stopColor={accent} stopOpacity="0.7" />
        </linearGradient>
      </defs>

      {/* Ground cast shadow */}
      <ellipse cx="50" cy="94" rx={dims.botW / 2 + 2} ry="3.2" fill="rgba(0,0,0,0.45)" />

      {/* Lower plinth tier */}
      <path
        d={`M ${xMidL} ${dims.yTop + 7} L ${xMidR} ${dims.yTop + 7} Q ${xBotR + 2} ${dims.yTop + 11} ${xBotR} 92 L ${xBotL} 92 Q ${xBotL - 2} ${dims.yTop + 11} ${xMidL} ${dims.yTop + 7} Z`}
        fill={`url(#${gradId})`}
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* Upper molded collar */}
      <path
        d={`M ${xTopL} ${dims.yTop} L ${xTopR} ${dims.yTop} Q ${xMidR + 2} ${dims.yTop + 4} ${xMidR} ${dims.yTop + 7} L ${xMidL} ${dims.yTop + 7} Q ${xMidL - 2} ${dims.yTop + 4} ${xTopL} ${dims.yTop} Z`}
        fill={`url(#${gradId})`}
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />

      {/* Metallic accent ring */}
      <line
        x1={xMidL + 2}
        y1={dims.yTop + 7}
        x2={xMidR - 2}
        y2={dims.yTop + 7}
        stroke={`url(#${rimId})`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Royal extra trim line for King & Queen */}
      {rank === 'royal' && (
        <line
          x1={xBotL + 4}
          y1="90"
          x2={xBotR - 4}
          y2="90"
          stroke={accent}
          strokeWidth="1.4"
          strokeOpacity="0.85"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

