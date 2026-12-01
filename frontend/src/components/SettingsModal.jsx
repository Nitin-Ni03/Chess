import React from 'react';
import { Settings, Volume2, VolumeX, Eye, Layers, Zap, X, RotateCcw, Palette, Clock, Crown } from 'lucide-react';
import { ChessPiece } from './ChessPieces';

export function SettingsModal({
  isOpen,
  onClose,
  settings,
  onUpdateSetting,
  onResetSettings,
}) {
  if (!isOpen) return null;

  const themes = [
    // ── Classic board themes ──────────────────────────────────────────────────
    { id: 'wood',            name: 'Classic Wood',       light: '#e3c193', dark: '#8b4a24',  tag: null },
    { id: 'marble',          name: 'Marble',             light: '#e2e8f0', dark: '#64748b',  tag: null },
    { id: 'gold',            name: 'Royal Gold',         light: '#fae8b2', dark: '#b8860b',  tag: null },
    { id: 'darkmodern',      name: 'Dark Modern',        light: '#32374a', dark: '#1a1c24',  tag: null },
    { id: 'cyberpunk',       name: 'Cyberpunk',          light: '#06b6d4', dark: '#d946ef',  tag: null },
    { id: 'neon',            name: 'Neon Emerald',       light: '#a7f3d0', dark: '#059669',  tag: null },
    // ── Marvel character & cosmic boards ──────────────────────────────────────
    { id: 'marvel-avengers', name: 'Avengers',           light: '#f3e4c3', dark: '#1d356e',  tag: 'MARVEL' },
    { id: 'marvel-xmen',     name: 'X-Men',              light: '#ebe6c8', dark: '#3f2272',  tag: 'MARVEL' },
    { id: 'infinity',        name: 'Infinity Stone',     light: '#e7dffb', dark: '#3b1c7a',  tag: 'MARVEL' },
    // ── Naruto character & shinobi boards ─────────────────────────────────────
    { id: 'naruto',          name: 'Konoha Scroll',      light: '#ede3c9', dark: '#6b1427',  tag: 'NARUTO' },
    { id: 'shinobi',         name: 'Shinobi Night',      light: '#b9cbe0', dark: '#1b2d47',  tag: 'NARUTO' },
  ];

  const pieceSets = [
    { id: 'auto',            name: 'Auto (Match Board)', desc: 'Switches pieces automatically with theme' },
    { id: 'marvel-avengers', name: 'Avengers vs Villains', desc: 'Iron Man, Thor, Cap, Black Panther vs Thanos' },
    { id: 'marvel-xmen',     name: 'X-Men vs Brotherhood', desc: 'Prof. X, Storm, Wolverine, Beast vs Magneto' },
    { id: 'naruto',          name: 'Konoha vs Akatsuki', desc: 'Naruto, Sakura, Kakashi, Sasuke vs Pain' },
    { id: 'classic',         name: 'Classic Staunton', desc: 'Standard FIDE tournament silhouettes' },
  ];

  const difficulties = [
    { id: 'easy', label: 'Easy (Casual)', desc: 'Fast play, occasional inaccuracies' },
    { id: 'medium', label: 'Medium (Positional)', desc: 'Minimax depth 2 with piece values' },
    { id: 'hard', label: 'Hard (Grandmaster)', desc: 'Alpha-Beta pruning depth 3-4 with PST' },
  ];

  const timeControls = [
    { id: '1+0', label: '1 min (Bullet)' },
    { id: '3+0', label: '3 min (Blitz)' },
    { id: '5+0', label: '5 min (Blitz)' },
    { id: '10+0', label: '10 min (Rapid)' },
    { id: 'unlimited', label: 'Unlimited' },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-md p-4 animate-in fade-in duration-200">
      <div className="glass-panel w-full max-w-lg rounded-2xl border border-white/10 shadow-2xl p-6 relative max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-neutral-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300 font-bold">
            <Settings className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-bold font-serif text-amber-100">Game Settings</h2>
            <p className="text-xs text-neutral-400">Customize board appearance, sounds, and difficulty</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Board Themes */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-3 flex items-center gap-1.5">
              <Palette className="w-3.5 h-3.5 text-amber-400" />
              Board Theme
            </label>

            {/* Classic board themes */}
            <p className="text-[10px] text-neutral-500 uppercase tracking-wider mb-1.5">Classic Boards</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-4">
              {themes.filter(t => !t.tag).map((t) => (
                <button
                  key={t.id}
                  onClick={() => onUpdateSetting('theme', t.id)}
                  className={`p-2.5 rounded-xl border flex items-center gap-2.5 text-left transition-all ${
                    settings.theme === t.id
                      ? 'border-amber-400 bg-amber-500/10 ring-1 ring-amber-400'
                      : 'border-neutral-800 bg-neutral-900/60 hover:border-neutral-700'
                  }`}
                >
                  <div className="w-6 h-6 rounded-md overflow-hidden flex border border-black/30 shadow-sm flex-shrink-0">
                    <div className="w-1/2 h-full" style={{ backgroundColor: t.light }} />
                    <div className="w-1/2 h-full" style={{ backgroundColor: t.dark }} />
                  </div>
                  <span className="text-xs font-medium text-neutral-200 truncate">{t.name}</span>
                </button>
              ))}
            </div>

            {/* Marvel character themes */}
            <p className="text-[10px] text-red-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <span>🦸</span> Marvel Character Themes
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 mb-4">
              {themes.filter(t => t.tag && t.tag.includes('MARVEL')).map((t) => (
                <button
                  key={t.id}
                  onClick={() => onUpdateSetting('theme', t.id)}
                  className={`p-2.5 rounded-xl border flex items-center gap-2 text-left transition-all relative overflow-hidden ${
                    settings.theme === t.id
                      ? 'border-red-500 bg-red-500/10 ring-1 ring-red-500'
                      : 'border-neutral-800 bg-neutral-900/60 hover:border-red-900'
                  }`}
                >
                  <div className="w-6 h-6 rounded-md overflow-hidden flex border border-black/30 shadow-sm flex-shrink-0">
                    <div className="w-1/2 h-full" style={{ backgroundColor: t.light }} />
                    <div className="w-1/2 h-full" style={{ backgroundColor: t.dark }} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-neutral-200 truncate">{t.name}</div>
                    <div className="text-[9px] text-red-400 font-semibold">{t.tag}</div>
                  </div>
                </button>
              ))}
            </div>

            {/* Naruto character themes */}
            <p className="text-[10px] text-orange-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
              <span>🍃</span> Naruto Character Themes
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {themes.filter(t => t.tag && t.tag.includes('NARUTO')).map((t) => (
                <button
                  key={t.id}
                  onClick={() => onUpdateSetting('theme', t.id)}
                  className={`p-2.5 rounded-xl border flex items-center gap-2 text-left transition-all relative overflow-hidden ${
                    settings.theme === t.id
                      ? 'border-orange-500 bg-orange-500/10 ring-1 ring-orange-500'
                      : 'border-neutral-800 bg-neutral-900/60 hover:border-orange-900'
                  }`}
                >
                  <div className="w-6 h-6 rounded-md overflow-hidden flex border border-black/30 shadow-sm flex-shrink-0">
                    <div className="w-1/2 h-full" style={{ backgroundColor: t.light }} />
                    <div className="w-1/2 h-full" style={{ backgroundColor: t.dark }} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium text-neutral-200 truncate">{t.name}</div>
                    <div className="text-[9px] text-orange-400 font-semibold">{t.tag}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Sculpted Character Piece Set Selector */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-3 flex items-center gap-1.5">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              Chess Piece Sculpt Style
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {pieceSets.map((ps) => {
                const previewTheme = ps.id === 'auto' ? settings.theme : ps.id;
                const previewSet = ps.id === 'auto' ? 'auto' : ps.id;
                const isSelected = (settings.pieceSet || 'auto') === ps.id;
                return (
                  <button
                    key={ps.id}
                    onClick={() => onUpdateSetting('pieceSet', ps.id)}
                    className={`p-2.5 rounded-xl border flex items-center gap-2.5 text-left transition-all ${
                      isSelected
                        ? 'border-amber-400 bg-amber-500/10 ring-1 ring-amber-400'
                        : 'border-neutral-800 bg-neutral-900/60 hover:border-neutral-700'
                    }`}
                  >
                    <div className="flex items-center -space-x-1.5 flex-shrink-0 bg-neutral-950/70 px-1.5 py-1 rounded-lg border border-white/10">
                      <div className="w-6 h-6">
                        <ChessPiece piece={{ type: 'k', color: 'w' }} theme={previewTheme} pieceSet={previewSet} />
                      </div>
                      <div className="w-6 h-6">
                        <ChessPiece piece={{ type: 'n', color: 'b' }} theme={previewTheme} pieceSet={previewSet} />
                      </div>
                      <div className="w-5 h-5 self-end">
                        <ChessPiece piece={{ type: 'p', color: 'w' }} theme={previewTheme} pieceSet={previewSet} />
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-neutral-200 truncate">{ps.name}</div>
                      <div className="text-[10px] text-neutral-400 truncate">{ps.desc}</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3D Board & Visual Effects */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-3 flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              Board Perspective & Visuals
            </label>
            <div className="space-y-2">
              <label className="flex items-center justify-between p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 cursor-pointer">
                <div>
                  <div className="text-xs font-medium text-neutral-200">Realistic 3D Perspective Tilt</div>
                  <div className="text-[11px] text-neutral-400">Render dynamic angled depth and shadows</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.is3d}
                  onChange={(e) => onUpdateSetting('is3d', e.target.checked)}
                  className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 cursor-pointer">
                <div>
                  <div className="text-xs font-medium text-neutral-200">Threat Detection Highlights</div>
                  <div className="text-[11px] text-neutral-400">Warn about undefended or attacked pieces</div>
                </div>
                <input
                  type="checkbox"
                  checked={settings.threatDetection}
                  onChange={(e) => onUpdateSetting('threatDetection', e.target.checked)}
                  className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
                />
              </label>
            </div>
          </div>

          {/* AI Difficulty */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-3 flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              Computer AI Difficulty
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {difficulties.map((d) => (
                <button
                  key={d.id}
                  onClick={() => onUpdateSetting('difficulty', d.id)}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    settings.difficulty === d.id
                      ? 'border-amber-400 bg-amber-500/15 ring-1 ring-amber-400'
                      : 'border-neutral-800 bg-neutral-900/60 hover:border-neutral-700'
                  }`}
                >
                  <div className="text-xs font-bold text-neutral-200">{d.label}</div>
                  <div className="text-[10px] text-neutral-400 mt-0.5 leading-tight">{d.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Default Time Control */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-3 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              Default Game Clock
            </label>
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
              {timeControls.map((tc) => (
                <button
                  key={tc.id}
                  onClick={() => onUpdateSetting('timeControl', tc.id)}
                  className={`py-2 px-1 text-center rounded-xl border text-xs font-medium transition-all ${
                    settings.timeControl === tc.id
                      ? 'border-amber-400 bg-amber-500/15 text-amber-300'
                      : 'border-neutral-800 bg-neutral-900/60 text-neutral-300 hover:border-neutral-700'
                  }`}
                >
                  {tc.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sound & Audio */}
          <div>
            <label className="text-xs font-semibold uppercase tracking-wider text-neutral-300 mb-3 flex items-center gap-1.5">
              {settings.soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-amber-400" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-neutral-500" />
              )}
              Audio & Acoustics
            </label>
            <div className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800 space-y-3">
              <label className="flex items-center justify-between cursor-pointer">
                <span className="text-xs font-medium text-neutral-200">Sound Effects</span>
                <input
                  type="checkbox"
                  checked={settings.soundEnabled}
                  onChange={(e) => onUpdateSetting('soundEnabled', e.target.checked)}
                  className="w-4 h-4 accent-amber-500 rounded cursor-pointer"
                />
              </label>

              {settings.soundEnabled && (
                <div className="flex items-center gap-3 pt-1">
                  <span className="text-xs text-neutral-400 w-16">Volume</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={settings.soundVolume}
                    onChange={(e) => onUpdateSetting('soundVolume', parseFloat(e.target.value))}
                    className="flex-1 accent-amber-500"
                  />
                  <span className="text-xs font-mono text-neutral-400 w-8 text-right">
                    {Math.round(settings.soundVolume * 100)}%
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="pt-6 mt-6 border-t border-white/10 flex items-center justify-between">
          <button
            onClick={onResetSettings}
            className="text-xs text-neutral-500 hover:text-amber-400 flex items-center gap-1.5 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset to Defaults
          </button>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs shadow-md transition-colors"
          >
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
}
