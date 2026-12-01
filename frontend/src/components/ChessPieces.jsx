import React from 'react';
import { ClassicChessPiece } from './pieces/ClassicPieces';
import { MarvelAvengersChessPiece } from './pieces/MarvelAvengersPieces';
import { MarvelXMenChessPiece } from './pieces/MarvelXMenPieces';
import { NarutoChessPiece } from './pieces/NarutoPieces';
import { resolvePieceTheme } from './pieces/pieceShared';

export { resolvePieceTheme };

/**
 * Master theme-aware chess piece renderer.
 * Supports board theme + optional explicit pieceSet override.
 */
export function ChessPiece({ piece, className = 'w-full h-full', theme = 'classic', pieceSet = 'auto' }) {
  if (!piece) return null;

  const isWhite = piece.color === 'w';
  const type = piece.type;
  const effectiveTheme = resolvePieceTheme(theme, pieceSet);

  switch (effectiveTheme) {
    case 'marvel-avengers':
      return <MarvelAvengersChessPiece type={type} isWhite={isWhite} className={className} />;
    case 'marvel-xmen':
      return <MarvelXMenChessPiece type={type} isWhite={isWhite} className={className} />;
    case 'naruto':
      return <NarutoChessPiece type={type} isWhite={isWhite} className={className} />;
    case 'classic':
    default:
      return <ClassicChessPiece type={type} isWhite={isWhite} className={className} />;
  }
}
