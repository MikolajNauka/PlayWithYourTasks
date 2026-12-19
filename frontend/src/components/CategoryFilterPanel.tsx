import React from 'react';
import { Tag } from 'lucide-react';
import { Task } from '../lib/types';

interface CategoryFilterPanelProps {
  tasks: Task[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

export function getCategoryCounts(tasks: Task[]): Array<{ category: string; count: number }> {
  const counts = new Map<string, number>();

  for (const task of tasks) {
    const normalized = task.category?.trim();
    if (!normalized) continue;
    counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
  }

  return Array.from(counts.entries())
    .sort(([a], [b]) => a.localeCompare(b, 'pl'))
    .map(([category, count]) => ({ category, count }));
}

export const CategoryFilterPanel: React.FC<CategoryFilterPanelProps> = ({
  tasks,
  selectedCategory,
  onSelectCategory,
}) => {
  const categories = getCategoryCounts(tasks);

  return (
    <div
      data-testid="category-filter-panel"
      className="flex flex-wrap items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-2.5 py-1.5 shadow-sm"
    >
      <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 px-1">
        <Tag className="w-3.5 h-3.5 text-indigo-500" />
        Filtrowanie Po Kategorii
      </span>

      {categories.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          {categories.map(({ category, count }) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                data-testid={`filter-category-${category}`}
                aria-pressed={isSelected}
                onClick={() => onSelectCategory(isSelected ? null : category)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white font-bold shadow-sm'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span>{category}</span>
                <span
                  data-testid={`filter-category-count-${category}`}
                  className={`text-[11px] font-bold px-1.5 py-0.5 rounded-full leading-none ${
                    isSelected
                      ? 'bg-indigo-500 text-white'
                      : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
