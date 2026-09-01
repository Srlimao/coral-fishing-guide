import React from 'react';
import { FoodRecipe } from './types';
import { Plus, Check, Zap, Heart, Sparkles } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface FoodCardProps {
  recipe: FoodRecipe;
  onSelect: (recipe: FoodRecipe) => void;
  onAddToPlanner: (recipe: FoodRecipe) => void;
  isPlanned?: boolean;
}

export const FoodCard: React.FC<FoodCardProps> = ({
  recipe,
  onSelect,
  onAddToPlanner,
  isPlanned = false
}) => {
  const { getItemName, getCategoryName } = useLanguage();

  return (
    <div
      data-food-id={recipe.id}
      onClick={() => onSelect(recipe)}
      className="group relative bg-[#182228]/90 hover:bg-[#1f2c34] border border-white/10 hover:border-amber-500/40 rounded-2xl p-4 flex flex-col justify-between transition-all duration-200 cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-0.5"
    >
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-[#13181b] border border-white/10 flex items-center justify-center text-2xl shadow-inner group-hover:scale-105 transition-transform flex-shrink-0">
              {recipe.iconEmoji || '🍲'}
            </div>
            <div>
              <div className="flex items-center gap-1.5 mb-1">
                <span className="bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider">
                  {getCategoryName(recipe.utensil)}
                </span>
                {recipe.buffs && recipe.buffs.length > 0 && (
                  <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[9px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                    <Sparkles className="w-2.5 h-2.5" /> Buff
                  </span>
                )}
              </div>
              <h3 className="font-bold text-white text-sm sm:text-base group-hover:text-amber-300 transition-colors leading-tight line-clamp-1">
                {getItemName(recipe.name, recipe.name)}
              </h3>
            </div>
          </div>
        </div>

        {/* Vital Stats Bar */}
        <div className="grid grid-cols-2 gap-2 bg-[#13181b]/70 p-2.5 rounded-xl border border-white/5 mb-3 text-center">
          <div className="flex items-center justify-center gap-1 text-xs">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-bold text-cyan-300">+{recipe.stamina}</span>
            <span className="text-[10px] text-[#c4b5a0]">Stamina</span>
          </div>
          <div className="flex items-center justify-center gap-1 text-xs border-l border-white/10">
            <Heart className="w-3.5 h-3.5 text-rose-400" />
            <span className="font-bold text-rose-300">+{recipe.health}</span>
            <span className="text-[10px] text-[#c4b5a0]">HP</span>
          </div>
        </div>

        {/* Description or Buffs */}
        {recipe.buffs && recipe.buffs.length > 0 ? (
          <div className="mb-3 flex flex-wrap gap-1">
            {recipe.buffs.map((buff, i) => (
              <span
                key={i}
                className="text-[10px] bg-purple-950/60 text-purple-200 border border-purple-500/30 px-2 py-0.5 rounded-lg font-medium"
              >
                +{buff.type} Lv.{buff.level} ({buff.duration > 0 ? `${buff.duration}s` : 'Instant'})
              </span>
            ))}
          </div>
        ) : (
          <p className="text-[11px] text-[#c4b5a0] line-clamp-2 mb-3 leading-relaxed">
            {recipe.description || 'Delicious home-cooked island cuisine.'}
          </p>
        )}

        {/* Ingredients preview */}
        <div className="space-y-1 mb-3">
          <span className="text-[10px] font-bold text-[#c4b5a0] uppercase tracking-wider block">
            Ingredients:
          </span>
          <div className="flex flex-wrap gap-1">
            {recipe.ingredients.slice(0, 3).map((ing, idx) => (
              <span
                key={idx}
                className="text-[10px] bg-[#13181b] text-neutral-300 px-2 py-0.5 rounded-md border border-white/5"
              >
                {ing.amount}x {getItemName(ing.name, ing.name)}
              </span>
            ))}
            {recipe.ingredients.length > 3 && (
              <span className="text-[10px] text-amber-400/80 px-1 py-0.5">
                +{recipe.ingredients.length - 3} more
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="pt-2.5 border-t border-white/10 flex items-center justify-between gap-2 mt-auto">
        <span className="text-xs font-bold text-amber-400">
          {recipe.sellPrice > 0 ? `${recipe.sellPrice.toLocaleString()}g` : 'Consumable'}
        </span>

        <button
          onClick={e => {
            e.stopPropagation();
            onAddToPlanner(recipe);
          }}
          className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
            isPlanned
              ? 'bg-amber-500 text-black shadow-md shadow-amber-500/20'
              : 'bg-white/10 hover:bg-amber-500 hover:text-black text-white border border-white/10'
          }`}
        >
          {isPlanned ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
          <span>{isPlanned ? 'Planned' : 'Plan'}</span>
        </button>
      </div>
    </div>
  );
};
