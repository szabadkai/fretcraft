import React, { useState } from 'react';
import { Volume2, Sparkles } from 'lucide-react';
import { ChordShape, ChordVoicing, GuitarType } from '../types';
import { guitarAudio } from '../audio/guitarAudio';

interface ChordDiagramProps {
  chord: ChordVoicing;
  guitar: GuitarType;
  preferEasy: boolean;
  compact?: boolean;
}

export const ChordDiagram: React.FC<ChordDiagramProps> = ({
  chord,
  guitar,
  preferEasy,
  compact = false,
}) => {
  const [localOverride, setLocalOverride] = useState<'default' | 'easy' | 'full'>('default');
  const [justPlayed, setJustPlayed] = useState(false);

  const hasEasy = Boolean(chord.easierAlternative);
  const showingEasy =
    hasEasy && (localOverride === 'easy' || (localOverride === 'default' && preferEasy));
  const shape: ChordShape = showingEasy && chord.easierAlternative ? chord.easierAlternative : chord;

  const numericFrets = shape.frets.filter((f): f is number => typeof f === 'number' && f > 0);
  const minFret = numericFrets.length > 0 ? Math.min(...numericFrets) : 1;
  const maxFret = numericFrets.length > 0 ? Math.max(...numericFrets) : 4;
  const baseFret = shape.baseFret ?? (maxFret > 4 ? minFret : 1);
  const numFrets = 4;

  const width = compact ? 116 : 140;
  const height = compact ? 130 : 152;
  const leftPad = 24;
  const rightPad = 16;
  const topPad = 28;
  const bottomPad = 18;
  const gridW = width - leftPad - rightPad;
  const gridH = height - topPad - bottomPad;
  const strGap = gridW / 5;
  const fretGap = gridH / numFrets;

  const accent = guitar === 'strat' ? '#E89D3C' : '#D96B52';

  const handlePlay = () => {
    guitarAudio.strumChord(shape.frets, guitar);
    setJustPlayed(true);
    window.setTimeout(() => setJustPlayed(false), 380);
  };

  return (
    <div
      className={`group relative flex flex-col rounded-xl border transition-all ${
        justPlayed
          ? 'border-[#E89D3C] bg-[#241F18] shadow-[0_0_24px_-6px_rgba(232,157,60,0.45)]'
          : 'border-[#2E2923] bg-[#191613] hover:border-[#453D34]'
      } ${compact ? 'p-2.5' : 'p-3.5'}`}
    >
      {/* Header row */}
      <div className="mb-1 flex items-center justify-between gap-1">
        <div className="min-w-0">
          <div className="truncate font-mono text-sm font-bold text-[#F7F1E7]">{shape.name}</div>
          {chord.isBarre && (
            <span
              className={`inline-flex items-center gap-1 text-[10px] font-medium ${
                showingEasy ? 'text-[#4CAF7A]' : 'text-[#E89D3C]'
              }`}
            >
              {showingEasy ? 'No-Barre Step-Up' : 'Full Barre'}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handlePlay}
          title={`Strum ${shape.name} (${guitar === 'strat' ? 'Strat' : 'Nylon'})`}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#342E27] bg-[#221E1A] text-[#C8BEB0] transition hover:border-[#E89D3C] hover:text-[#E89D3C]"
        >
          <Volume2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* SVG Fretboard Box */}
      <button
        type="button"
        onClick={handlePlay}
        className="mx-auto block cursor-pointer focus:outline-none"
        title="Click to hear chord strummed"
      >
        <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
          {/* Base fret indicator */}
          {baseFret > 1 ? (
            <text
              x={leftPad - 7}
              y={topPad + fretGap * 0.65}
              textAnchor="end"
              fontSize="10"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
              fill="#B9AEA0"
            >
              {baseFret}fr
            </text>
          ) : (
            /* Nut */
            <rect
              x={leftPad - 1}
              y={topPad - 3}
              width={gridW + 2}
              height={4}
              rx={1.5}
              fill="#E7DFD1"
            />
          )}

          {/* Horizontal Fret wires */}
          {Array.from({ length: numFrets + 1 }).map((_, idx) => {
            const y = topPad + idx * fretGap;
            return (
              <line
                key={`fret-${idx}`}
                x1={leftPad}
                y1={y}
                x2={leftPad + gridW}
                y2={y}
                stroke={idx === 0 ? '#786D60' : '#3E3730'}
                strokeWidth={idx === 0 && baseFret > 1 ? 1.6 : 1}
              />
            );
          })}

          {/* Vertical Strings (thickness tapers from low E to high e) */}
          {Array.from({ length: 6 }).map((_, sIdx) => {
            const x = leftPad + sIdx * strGap;
            const sw = 1.9 - sIdx * 0.22;
            return (
              <line
                key={`str-${sIdx}`}
                x1={x}
                y1={topPad}
                x2={x}
                y2={topPad + gridH}
                stroke="#7A7064"
                strokeWidth={sw}
              />
            );
          })}

          {/* Barre pill if present */}
          {shape.barre && shape.barre.fret >= baseFret && shape.barre.fret < baseFret + numFrets && (
            <rect
              x={leftPad + shape.barre.fromString * strGap - 6}
              y={topPad + (shape.barre.fret - baseFret + 0.5) * fretGap - 6.5}
              width={(shape.barre.toString - shape.barre.fromString) * strGap + 12}
              height={13}
              rx={6.5}
              fill={accent}
              fillOpacity={0.92}
            />
          )}

          {/* Open / Muted indicators + Fretted Dots */}
          {shape.frets.map((fret, sIdx) => {
            const x = leftPad + sIdx * strGap;
            if (fret === 'x') {
              return (
                <text
                  key={`top-${sIdx}`}
                  x={x}
                  y={topPad - 9}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                  fill="#8C7E70"
                >
                  ×
                </text>
              );
            }
            if (fret === 0) {
              return (
                <circle
                  key={`top-${sIdx}`}
                  cx={x}
                  cy={topPad - 12}
                  r={4}
                  fill="none"
                  stroke="#D9CFC1"
                  strokeWidth={1.5}
                />
              );
            }
            const relFret = fret - baseFret + 1;
            if (relFret < 1 || relFret > numFrets) return null;
            const cy = topPad + (relFret - 0.5) * fretGap;
            const finger = shape.fingers?.[sIdx];
            const isThumb = finger === 'T';

            return (
              <g key={`dot-${sIdx}`}>
                <circle
                  cx={x}
                  cy={cy}
                  r={compact ? 6.5 : 7.5}
                  fill={isThumb ? '#4CAF7A' : accent}
                  stroke="#171411"
                  strokeWidth={1}
                />
                {finger && (
                  <text
                    x={x}
                    y={cy + 3.2}
                    textAnchor="middle"
                    fontSize={compact ? '8.5' : '9.5'}
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                    fill="#12100E"
                  >
                    {finger}
                  </text>
                )}
              </g>
            );
          })}

          {/* String names along bottom */}
          {['E', 'A', 'D', 'G', 'B', 'e'].map((label, sIdx) => (
            <text
              key={`lbl-${sIdx}`}
              x={leftPad + sIdx * strGap}
              y={height - 3}
              textAnchor="middle"
              fontSize="9"
              fontFamily="JetBrains Mono, monospace"
              fill="#6C6258"
            >
              {label}
            </text>
          ))}
        </svg>
      </button>

      {/* Easier alternative toggle for barre chords */}
      {hasEasy && (
        <button
          type="button"
          onClick={() =>
            setLocalOverride(showingEasy ? 'full' : 'easy')
          }
          className="mt-1.5 flex items-center justify-center gap-1 rounded-md border border-[#363029] bg-[#211D19] px-2 py-1 text-[10.5px] font-medium text-[#D6CBBC] transition hover:border-[#E89D3C]/70 hover:text-[#FFE1B3]"
        >
          <Sparkles className="h-3 w-3 text-[#E89D3C]" />
          {showingEasy ? 'Show Full Barre' : 'Try Easy Step-Up'}
        </button>
      )}

      {/* Tip */}
      {!compact && shape.tip && (
        <p className="mt-2 text-[11px] leading-snug text-[#A79C8E]">{shape.tip}</p>
      )}
    </div>
  );
};
