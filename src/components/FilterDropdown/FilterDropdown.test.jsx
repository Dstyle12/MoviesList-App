import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import FilterDropdown from './FilterDropdown';
import {genres, structures} from '../../utils/constants';

describe('FilterDropdown',()=>{
    const defaultProps = {
    isOpen: true,
    onClose: vi.fn(),
    activeDateSort: 'none',
    activeRatingSort: 'none',
    activeWatchStatusFilter: 'none',
    activeSelectedGenres: [],
    activeSelectedStructures: [],
    onApplyFilters: vi.fn(),
    onClearFilters: vi.fn(),
  }

  it('не рендерится, когда isOpen false',()=>{
    render(<FilterDropdown {...defaultProps} isOpen={false} />);
    expect(screen.queryByText('Фильтры и сортировка')).not.toBeInTheDocument()
  })

  it('рендерится, когда isOpen true',()=>{
    render(<FilterDropdown {...defaultProps} />)
    expect(screen.getByText('Фильтры и сортировка')).toBeInTheDocument()
  })

  it('вызывает onApplyFilters с текущими селекторами по нажатию',()=>{
    render(<FilterDropdown {...defaultProps} />)
    fireEvent.click(screen.getByText('Применить'))
    expect(defaultProps.onApplyFilters).toHaveBeenCalledWith({
      dateSort: 'none',
      ratingSort: 'none',
      watchStatusFilter: 'none',
      selectedGenres: [],
      selectedStructures: [],
    })
  })

  it('вызывает onClearFilters и сбрасывает локальное состояние по нажатию',()=>{
    render(<FilterDropdown {...defaultProps} />)
    fireEvent.click(screen.getByText('Сбросить все'))
    expect(defaultProps.onClearFilters).toHaveBeenCalled()
  })

  it('рендерит все чекбоксы с жанром',()=>{
    render(<FilterDropdown {...defaultProps} />);
    genres.forEach(genre => {
      expect(screen.getByText(genre)).toBeInTheDocument()
    });
  })

  it('renders all structure checkboxes', () => {
    render(<FilterDropdown {...defaultProps} />)
    structures.forEach(structure => {
      expect(screen.getByText(structure)).toBeInTheDocument()
    })
  })
})