import React from 'react';
import { Wine, Beer, CupSoda, Droplet, Sparkles, Check, GlassWater } from 'lucide-react';
import type { DrinkSelection } from '../types/plan';

interface DrinkSelectorProps {
  drinkSelection: DrinkSelection;
  onChangeDrink: (drinkSelection: DrinkSelection) => void;
}

interface DrinkOption {
  type: string;
  name: string;
  emoji: string;
  icon?: React.ElementType;
  needsDetail: boolean;
  isMandatoryDetail: boolean;
  label: string;
  placeholder: string;
}

const DRINK_OPTIONS: DrinkOption[] = [
  {
    type: 'Gaseosa',
    name: 'Gaseosa',
    emoji: '🥤',
    icon: CupSoda,
    needsDetail: true,
    isMandatoryDetail: true,
    label: '¿Qué gaseosa?',
    placeholder: 'Ej.: Coca-Cola, Sprite, Pepsi…',
  },
  {
    type: 'Cerveza',
    name: 'Cerveza',
    emoji: '🍺',
    icon: Beer,
    needsDetail: true,
    isMandatoryDetail: false,
    label: '¿Cuál cerveza? (opcional)',
    placeholder: 'Ej.: Patagonia, Heineken, Quilmes…',
  },
  {
    type: 'Vino',
    name: 'Vino',
    emoji: '🍷',
    icon: Wine,
    needsDetail: true,
    isMandatoryDetail: false,
    label: '¿Qué vino? (opcional)',
    placeholder: 'Ej.: Malbec, tinto dulce…',
  },
  {
    type: 'Agua',
    name: 'Agua',
    emoji: '💧',
    icon: Droplet,
    needsDetail: false,
    isMandatoryDetail: false,
    label: '',
    placeholder: '',
  },
  {
    type: 'Jugo',
    name: 'Jugo',
    emoji: '🧃',
    icon: GlassWater,
    needsDetail: false,
    isMandatoryDetail: false,
    label: '',
    placeholder: '',
  },
  {
    type: 'Otra',
    name: 'Otra',
    emoji: '🍹',
    icon: Sparkles,
    needsDetail: true,
    isMandatoryDetail: true,
    label: 'Especificá la bebida',
    placeholder: 'Ej.: limonada, fernet, té frío…',
  },
];

export const DrinkSelector: React.FC<DrinkSelectorProps> = ({
  drinkSelection,
  onChangeDrink,
}) => {
  const selectedOptionConfig = DRINK_OPTIONS.find(
    (opt) => opt.type === drinkSelection.type
  );

  const handleSelectDrink = (type: string) => {
    // If switching drink type, clear detail unless it's the same
    onChangeDrink({
      type,
      detail: drinkSelection.type === type ? drinkSelection.detail : '',
    });
  };

  const handleDetailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChangeDrink({
      ...drinkSelection,
      detail: e.target.value,
    });
  };

  return (
    <div className="glass-panel rounded-3xl p-5 sm:p-7 border border-rose-500/20 space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
            <Wine className="w-5 h-5 text-rose-400" />
            <span>2. Bebida (elegí una principal)</span>
          </h3>
          <p className="text-xs text-slate-400">
            ¿Con qué brindamos durante la cita?
          </p>
        </div>

        {drinkSelection.type && (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-950/70 border border-rose-500/30 text-rose-300">
            {drinkSelection.type}
          </span>
        )}
      </div>

      {/* Drink Options Grid */}
      <fieldset className="space-y-3">
        <legend className="sr-only">Opciones de bebida</legend>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {DRINK_OPTIONS.map(({ type, name, emoji }) => {
            const isSelected = drinkSelection.type === type;

            return (
              <button
                key={type}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleSelectDrink(type)}
                className={`p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-br from-rose-600/90 to-purple-700/80 text-white shadow-lg shadow-rose-600/30 ring-2 ring-rose-400 scale-[1.02]'
                    : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                <span className="text-3xl" aria-hidden="true">
                  {emoji}
                </span>
                <div className="flex items-center gap-1.5 text-center">
                  <span className="text-sm font-semibold">{name}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                </div>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Conditional Detail Input */}
      {selectedOptionConfig && selectedOptionConfig.needsDetail && (
        <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/40 space-y-2 animate-fadeIn">
          <label
            htmlFor="drinkDetailInput"
            className="block text-xs font-semibold text-rose-300 uppercase tracking-wider flex items-center justify-between"
          >
            <span>{selectedOptionConfig.label}</span>
            {selectedOptionConfig.isMandatoryDetail && (
              <span className="text-rose-400 text-xs normal-case font-medium">Obligatorio</span>
            )}
          </label>
          <input
            id="drinkDetailInput"
            type="text"
            value={drinkSelection.detail}
            onChange={handleDetailChange}
            placeholder={selectedOptionConfig.placeholder}
            required={selectedOptionConfig.isMandatoryDetail}
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-rose-500/40 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>
      )}
    </div>
  );
};
