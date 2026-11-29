'use client';

import { TRACKSUIT_COLORS, TracksuitColor } from '@/lib/tracksuit-colors';

interface ColorSelectorProps {
  selected: TracksuitColor;
  onSelect: (color: TracksuitColor) => void;
}

export function ColorSelector({ selected, onSelect }: ColorSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-3">
        Color: <span className="font-bold text-gray-900">{selected.label}</span>
      </label>
      <div className="flex gap-3 flex-wrap">
        {TRACKSUIT_COLORS.map((color) => {
          const isSelected = color.key === selected.key;
          return (
            <button
              key={color.key}
              type="button"
              onClick={() => onSelect(color)}
              aria-label={color.label}
              aria-pressed={isSelected}
              title={color.label}
              className={`w-10 h-10 rounded-full border-2 transition-all ${
                isSelected ? 'border-black ring-2 ring-offset-2 ring-black' : 'border-gray-300 hover:border-gray-500'
              }`}
              style={{ backgroundColor: color.swatch }}
            />
          );
        })}
      </div>
    </div>
  );
}
