import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import MovieCard from './MovieCard';
import { statusLabels } from '../../utils/constants';

const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

const mockMovie = {
  id: '123',
  title: 'Inception',
  genre: 'Фантастика',
  structure: 'Фильм',
  watchStatus: 'watched',
  rating: 8.5,
  description: 'Great movie',
  pinned: false,
}

describe ('MovieCard',()=>{
    const defaultProps = {
        movie: mockMovie,
        onTogglePin: vi.fn(),
        onDelete: vi.fn()
    }

    beforeEach(()=>{
      mockNavigate.mockClear()
      defaultProps.onTogglePin.mockClear()
      defaultProps.onDelete.mockClear()
    })

    it('рендерит детали о фильме',()=>{
         render(
      <MemoryRouter>
        <MovieCard {...defaultProps} />
      </MemoryRouter>
    )
    expect(screen.getByText('Inception')).toBeInTheDocument()
    expect(screen.getByText('Фантастика')).toBeInTheDocument()
    expect(screen.getByText('Фильм')).toBeInTheDocument()
    expect(screen.getByText(statusLabels.watched)).toBeInTheDocument()
    expect(screen.getByText('8.5')).toBeInTheDocument()
    expect(screen.getByText('Great movie')).toBeInTheDocument()
    })

    it('не показывает рейтинг, если его нет',()=>{
        const movieWithoutRating = { ...mockMovie, rating: null };
        render(
        <MemoryRouter>
            <MovieCard {...defaultProps} movie={movieWithoutRating} />
        </MemoryRouter>
        )
        expect(screen.queryByText('8.5')).not.toBeInTheDocument()
    })

    it('показывает иконку закрепления',()=>{
        const pinnedMovie = { ...mockMovie, pinned: true }
        render(
        <MemoryRouter>
            <MovieCard {...defaultProps} movie={pinnedMovie} />
        </MemoryRouter>
        )
        const pinIcon = screen.getByTitle('Открепить').querySelector('svg')
        expect(pinIcon).toHaveClass('text-primary-600')
    })

    it('вызывает togglePin по нажатию на иконку',()=>{
        render(
      <MemoryRouter>
        <MovieCard {...defaultProps} />
      </MemoryRouter>
    );
    const pinButton = screen.getByTitle('Закрепить')
    fireEvent.click(pinButton)
    expect(defaultProps.onTogglePin).toHaveBeenCalledWith('123', true)
    })

    it('совершает навигацию на MovieDetailPage по нажатию',()=>{
    render(
      <MemoryRouter>
        <MovieCard {...defaultProps} />
      </MemoryRouter>
    );
    fireEvent.click(screen.getByText('Inception').closest('div'))
    expect(mockNavigate).toHaveBeenCalledWith('/movie/123')
    })


})