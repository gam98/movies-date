import React from 'react';
import {
  Pizza,
  UtensilsCrossed,
  Popcorn,
  IceCream,
  Fish,
  PlusCircle,
  Check,
  FileText,
} from 'lucide-react';
import type { FoodSelection } from '../types/plan';

interface FoodSelectorProps {
  foodSelection: FoodSelection;
  onChangeFood: (foodSelection: FoodSelection) => void;
}

interface FoodOption {
  id: string;
  name: string;
  emoji: string;
  icon?: React.ElementType;
}

const FOOD_OPTIONS: FoodOption[] = [
  { id: 'Pizza', name: 'Pizza', emoji: '🍕', icon: Pizza },
  { id: 'Hamburguesas', name: 'Hamburguesas', emoji: '🍔' },
  { id: 'Empanadas', name: 'Empanadas', emoji: '🥟' },
  { id: 'Pochoclos', name: 'Pochoclos', emoji: '🍿', icon: Popcorn },
  { id: 'Papas fritas', name: 'Papas fritas', emoji: '🍟' },
  { id: 'Sushi', name: 'Sushi', emoji: '🍣', icon: Fish },
  { id: 'Helado', name: 'Helado', emoji: '🍨', icon: IceCream },
  { id: 'Otra opción', name: 'Otra opción', emoji: '✨', icon: PlusCircle },
];

export const FoodSelector: React.FC<FoodSelectorProps> = ({
  foodSelection,
  onChangeFood,
}) => {
  const isOtherSelected = foodSelection.selected.includes('Otra opción');

  const toggleFood = (foodId: string) => {
    const isSelected = foodSelection.selected.includes(foodId);
    let updated: string[];

    if (isSelected) {
      updated = foodSelection.selected.filter((item) => item !== foodId);
    } else {
      updated = [...foodSelection.selected, foodId];
    }

    onChangeFood({
      ...foodSelection,
      selected: updated,
      // If unselected "Otra opción", clear text
      otherFood: updated.includes('Otra opción') ? foodSelection.otherFood : '',
    });
  };

  const handleOtherFoodChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChangeFood({
      ...foodSelection,
      otherFood: e.target.value,
    });
  };

  const handleNotesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChangeFood({
      ...foodSelection,
      notes: e.target.value,
    });
  };

  return (
    <div className="glass-panel rounded-3xl p-5 sm:p-7 border border-rose-500/20 space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div>
          <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
            <UtensilsCrossed className="w-5 h-5 text-rose-400" />
            <span>1. Comida (podés elegir más de una)</span>
          </h3>
          <p className="text-xs text-slate-400">
            Elegí las opciones que te tienten para ver la peli
          </p>
        </div>

        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-rose-950/70 border border-rose-500/30 text-rose-300">
          {foodSelection.selected.length} {foodSelection.selected.length === 1 ? 'elegida' : 'elegidas'}
        </span>
      </div>

      {/* Food Chips Grid */}
      <fieldset className="space-y-3">
        <legend className="sr-only">Opciones de comida</legend>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {FOOD_OPTIONS.map(({ id, name, emoji }) => {
            const isSelected = foodSelection.selected.includes(id);

            return (
              <button
                key={id}
                type="button"
                role="checkbox"
                aria-checked={isSelected}
                onClick={() => toggleFood(id)}
                className={`p-3.5 sm:p-4 rounded-2xl flex flex-col items-center justify-center gap-2 transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-br from-rose-600/90 to-rose-700/80 text-white shadow-lg shadow-rose-600/30 ring-2 ring-rose-400 scale-[1.02]'
                    : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 hover:border-slate-700'
                }`}
              >
                <span className="text-2xl sm:text-3xl" aria-hidden="true">
                  {emoji}
                </span>
                <div className="flex items-center gap-1.5 text-center">
                  <span className="text-xs sm:text-sm font-semibold">{name}</span>
                  {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                </div>
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* Input for "Otra opción" */}
      {isOtherSelected && (
        <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/40 space-y-2 animate-fadeIn">
          <label
            htmlFor="otherFoodInput"
            className="block text-xs font-semibold text-rose-300 uppercase tracking-wider"
          >
            ¿Qué otra comida te gustaría? <span className="text-rose-400">*</span>
          </label>
          <input
            id="otherFoodInput"
            type="text"
            value={foodSelection.otherFood}
            onChange={handleOtherFoodChange}
            placeholder="Ej.: tacos, milanesas, picada…"
            required
            className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-rose-500/40 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>
      )}

      {/* Clarifications / Notes Input */}
      <div className="space-y-2">
        <label
          htmlFor="foodNotesInput"
          className="block text-xs font-semibold text-slate-300 uppercase tracking-wider flex items-center gap-1.5"
        >
          <FileText className="w-3.5 h-3.5 text-rose-400" />
          <span>¿Alguna aclaración para la comida? (opcional)</span>
        </label>
        <input
          id="foodNotesInput"
          type="text"
          value={foodSelection.notes}
          onChange={handleNotesChange}
          placeholder="Ej.: sin cebolla, con extra queso…"
          className="w-full px-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-rose-400"
        />
      </div>
    </div>
  );
};
