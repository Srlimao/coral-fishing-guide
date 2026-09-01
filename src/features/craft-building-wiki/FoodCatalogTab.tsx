import React from 'react';
import { FoodRecipe } from './types';
import { FoodCard } from './FoodCard';
import { Utensils } from 'lucide-react';
import { useLanguage } from '../../i18n/LanguageContext';

interface FoodCatalogTabProps {
  recipes: FoodRecipe[];
  onSelectRecipe: (recipe: FoodRecipe) => void;
  onAddToPlanner: (recipe: FoodRecipe) => void;
  plannedFoodIds: Set<string>;
}

export const FoodCatalogTab: React.FC<FoodCatalogTabProps> = ({
  recipes,
  onSelectRecipe,
  onAddToPlanner,
  plannedFoodIds
}) => {
  const { t } = useLanguage();

  if (recipes.length === 0) {
    return (
      <div className="bg-[#182228] border border-white/10 rounded-3xl p-12 text-center max-w-md mx-auto my-8 space-y-3">
        <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mx-auto text-[#c4b5a0]">
          <Utensils className="w-7 h-7" />
        </div>
        <h3 className="text-base font-bold text-white">No Food Recipes Found</h3>
        <p className="text-xs text-[#c4b5a0] leading-relaxed">
          Try changing your search query or selecting a different cooking utensil category above.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <span className="text-xs font-bold text-[#c4b5a0]">
          {t('wiki_showing_count', 'Showing')} <strong className="text-white">{recipes.length}</strong> Food Recipes
        </span>
        <span className="text-xs text-[#c4b5a0] flex items-center gap-1">
          <Utensils className="w-3.5 h-3.5 text-amber-400" /> Filter by Cooking Utensil
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {recipes.map(recipe => (
          <FoodCard
            key={recipe.id || recipe.key}
            recipe={recipe}
            onSelect={onSelectRecipe}
            onAddToPlanner={onAddToPlanner}
            isPlanned={plannedFoodIds.has(recipe.id)}
          />
        ))}
      </div>
    </div>
  );
};
