import React, { useState } from 'react';
import { FoodRecipe } from './types';
import { X, Plus, Minus, Check, Zap, Heart, Sparkles, Tv, Award } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface FoodDetailModalProps {
  recipe: FoodRecipe | null;
  onClose: () => void;
  onAddToPlanner: (recipe: FoodRecipe, quantity: number) => void;
  isPlanned?: boolean;
}

export const FoodDetailModal: React.FC<FoodDetailModalProps> = ({
  recipe,
  onClose,
  onAddToPlanner,
  isPlanned = false
}) => {
  const [quantity, setQuantity] = useState(1);
  const { getItemName, getCategoryName } = useLanguage();

  if (!recipe) return null;

  const handleAdd = () => {
    onAddToPlanner(recipe, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md animate-fadeIn">
      <div
        className="bg-[#182228] border border-white/20 rounded-3xl w-full max-w-xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1c2930] via-[#1a2d36] to-[#1c2930] p-6 border-b border-white/10 flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#13181b] border border-white/20 flex items-center justify-center text-4xl shadow-inner">
              {recipe.iconEmoji || '🍲'}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="bg-amber-500/20 text-amber-300 border border-amber-400/40 text-[10px] font-black px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {getCategoryName(recipe.utensil)}
                </span>
                <span className="text-xs text-[#c4b5a0]">{recipe.sellPrice > 0 ? `${recipe.sellPrice.toLocaleString()}g` : 'Custom Dish'}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">{getItemName(recipe.name, recipe.name)}</h2>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 flex items-center justify-center text-[#c4b5a0] hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 overflow-y-auto flex-1 custom-scrollbar">
          {/* Energy & Vital Recovery */}
          <div className="grid grid-cols-2 gap-3 bg-[#13181b]/80 p-4 rounded-2xl border border-white/10 text-center">
            <div className="space-y-1">
              <span className="text-[11px] text-[#c4b5a0] flex items-center justify-center gap-1">
                <Zap className="w-4 h-4 text-cyan-400" /> Stamina Restored
              </span>
              <span className="text-lg font-black text-cyan-300">+{recipe.stamina}</span>
            </div>
            <div className="space-y-1 border-l border-white/10">
              <span className="text-[11px] text-[#c4b5a0] flex items-center justify-center gap-1">
                <Heart className="w-4 h-4 text-rose-400" /> Health Restored
              </span>
              <span className="text-lg font-black text-rose-300">+{recipe.health}</span>
            </div>
          </div>

          {/* Description */}
          {recipe.description && (
            <p className="text-xs text-neutral-300 bg-[#13181b] p-3.5 rounded-2xl border border-white/5 leading-relaxed">
              {recipe.description}
            </p>
          )}

          {/* Active Buffs */}
          {recipe.buffs && recipe.buffs.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold text-[#c4b5a0] uppercase tracking-wider block flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-purple-400" /> Active Culinary Buffs
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {recipe.buffs.map((buff, i) => (
                  <div key={i} className="bg-purple-950/40 border border-purple-500/30 p-3 rounded-xl flex items-center justify-between">
                    <span className="text-xs font-bold text-white">+{buff.type} (Lv.{buff.level})</span>
                    <span className="text-[10px] text-purple-300">{buff.duration > 0 ? `${buff.duration}s duration` : 'Instant'}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Required Ingredients */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#c4b5a0] uppercase tracking-wider block">
              Required Cooking Ingredients
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {recipe.ingredients.map((ing, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-xl bg-[#13181b] border border-white/10"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{ing.iconEmoji || '🥕'}</span>
                    <span className="text-xs font-bold text-white">
                      {getItemName(ing.name, ing.name)}
                    </span>
                  </div>
                  <span className="text-xs font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/20">
                    {ing.amount * quantity}x
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Unlock Info */}
          <div className="bg-[#13181b]/60 p-3.5 rounded-2xl border border-white/5 flex items-center gap-3">
            {recipe.unlock.source === 'TV Show' ? (
              <Tv className="w-5 h-5 text-cyan-400 flex-shrink-0" />
            ) : (
              <Award className="w-5 h-5 text-amber-400 flex-shrink-0" />
            )}
            <div>
              <span className="text-[10px] font-bold text-[#c4b5a0] uppercase tracking-wider block">
                How to Learn Recipe
              </span>
              <span className="text-xs text-white font-medium">{recipe.unlock.description}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-[#13181b] border-t border-white/10 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 bg-[#182228] p-1 rounded-xl border border-white/10">
            <button
              onClick={() => setQuantity(q => Math.max(1, q - 1))}
              className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center text-white"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-8 text-center text-xs font-black text-white">{quantity}</span>
            <button
              onClick={() => setQuantity(q => q + 1)}
              className="w-7 h-7 rounded-lg bg-white/5 hover:bg-white/15 flex items-center justify-center text-white"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <button
            onClick={handleAdd}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-2xl text-xs font-bold transition-all shadow-md ${
              isPlanned
                ? 'bg-amber-500 text-black shadow-amber-500/30'
                : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-black shadow-lg shadow-amber-500/20'
            }`}
          >
            {isPlanned ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            <span>{isPlanned ? 'Update Shopping Plan' : `Add ${quantity}x to Plan`}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
