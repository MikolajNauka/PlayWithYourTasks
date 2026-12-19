import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { CategoryFilterPanel, getCategoryCounts } from '../components/CategoryFilterPanel';
import { Task } from '../lib/types';

function makeTask(id: number, category: string, isCompleted = false): Task {
  return {
    id,
    title: `Zadanie ${id}`,
    description: '',
    priority: 'medium',
    category,
    is_completed: isCompleted,
    xp_reward: 50,
    created_at: new Date().toISOString(),
    completed_at: null,
  };
}

describe('CategoryFilterPanel Component (Testy jednostkowe frontend)', () => {
  it('nie renderuje żadnych przycisków, gdy nie ma żadnych zadań', () => {
    render(
      <CategoryFilterPanel
        tasks={[]}
        selectedCategory={null}
        onSelectCategory={vi.fn()}
      />
    );

    const panel = screen.getByTestId('category-filter-panel');
    expect(panel).toHaveTextContent('Filtrowanie Po Kategorii');
    expect(panel.querySelectorAll('button')).toHaveLength(0);
  });

  it('wyświetla przyciski kategorii wraz z liczbą zadań i aktualizuje licznik dla powtarzającej się kategorii', () => {
    const tasks = [
      makeTask(1, 'Studia'),
      makeTask(2, 'Praca'),
      makeTask(3, 'Studia', true),
      makeTask(4, 'Studia'),
    ];

    render(
      <CategoryFilterPanel
        tasks={tasks}
        selectedCategory={null}
        onSelectCategory={vi.fn()}
      />
    );

    const studiaBtn = screen.getByTestId('filter-category-Studia');
    expect(studiaBtn).toHaveTextContent('Studia');
    expect(screen.getByTestId('filter-category-count-Studia')).toHaveTextContent('3');

    const pracaBtn = screen.getByTestId('filter-category-Praca');
    expect(pracaBtn).toHaveTextContent('Praca');
    expect(screen.getByTestId('filter-category-count-Praca')).toHaveTextContent('1');
  });

  it('wywołuje onSelectCategory z nazwą kategorii po kliknięciu oraz null przy odkliknięciu aktywnej kategorii', () => {
    const onSelectCategory = vi.fn();
    const tasks = [makeTask(1, 'Studia'), makeTask(2, 'Praca')];

    const { rerender } = render(
      <CategoryFilterPanel
        tasks={tasks}
        selectedCategory={null}
        onSelectCategory={onSelectCategory}
      />
    );

    fireEvent.click(screen.getByTestId('filter-category-Studia'));
    expect(onSelectCategory).toHaveBeenLastCalledWith('Studia');

    rerender(
      <CategoryFilterPanel
        tasks={tasks}
        selectedCategory="Studia"
        onSelectCategory={onSelectCategory}
      />
    );

    const activeBtn = screen.getByTestId('filter-category-Studia');
    expect(activeBtn).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(activeBtn);
    expect(onSelectCategory).toHaveBeenLastCalledWith(null);
  });

  it('zlicza kategorie poprawnie po przycięciu białych znaków i pomija puste wartości', () => {
    const tasks = [
      makeTask(1, '  Dom  '),
      makeTask(2, 'Dom'),
      makeTask(3, '   '),
    ];

    expect(getCategoryCounts(tasks)).toEqual([{ category: 'Dom', count: 2 }]);
  });
});
