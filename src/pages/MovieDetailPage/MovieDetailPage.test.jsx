import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import MovieDetailPage from './MovieDetailPage';
import * as movieService from '../../services/movieService';
import { genres, structures } from '../../utils/constants';

vi.mock('../../services/movieService')

const mockNavigate = vi.fn()
const mockParams = {id:'123'}
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    useParams: () => mockParams,
  }
})
const mockMovie = {
  id: '123',
  title: 'Inception',
  watchStatus: 'watched',
  genre: genres[0],
  structure: structures[0],
  rating: 8.5,
  description: 'Great movie',
  pinned: false,
}

describe('MovieDetailPage',()=>{
    beforeEach(() => {
        vi.clearAllMocks()
        vi.mocked(movieService.getMovieById).mockResolvedValue(mockMovie)
  })

  it('отображает данные фильма после загрузки',async()=>{
    render(
      <MemoryRouter>
        <MovieDetailPage />
      </MemoryRouter>
    )
    await waitFor(() => {
       expect(screen.getByText('Редактировать фильм')).toBeInTheDocument()
      const titleInput = screen.getByPlaceholderText(/Введите название фильма/i)
      expect(titleInput).toHaveValue('Inception')
      expect(screen.getByTestId('watchStatus')).toHaveValue('watched')
      const genreSelect = screen.getByRole('combobox', { name: /жанр/i })
      expect(genreSelect).toHaveValue(genres[0])
      const structureSelect = screen.getByRole('combobox', { name: /структура/i })
      expect(structureSelect).toHaveValue(structures[0])
      const ratingInput = screen.getByDisplayValue('8.5')
      expect(ratingInput).toBeInTheDocument()
      const descTextarea = screen.getByPlaceholderText(/Краткое описание фильма/i)
      expect(descTextarea).toHaveValue('Great movie')
    })
  })

  it('вызывает updateMovie и совершает навигацию при сохранении',async()=>{
    const user = userEvent.setup()
    const mockUpdateMovie = vi.mocked(movieService.updateMovie)
    mockUpdateMovie.mockResolvedValueOnce({})
    render(
      <MemoryRouter>
        <MovieDetailPage />
      </MemoryRouter>
    )
    await screen.findByDisplayValue('8.5');
    const titleInput = screen.getByPlaceholderText(/Введите название фильма/i);
    await user.clear(titleInput)
    await user.type(titleInput, 'Updated Title')
    const saveButton = screen.getByText('Сохранить')
    await user.click(saveButton)
    expect(mockUpdateMovie).toHaveBeenCalledWith('123', {
      title: 'Updated Title',
      watchStatus: 'watched',
      genre: genres[0],
      structure: structures[0],
      rating: 8.5,
      description: 'Great movie',
      pinned: false,
    })
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/')
    })
  })

  it('вызывает deleteMovie и совершает навигацию при удалении',async()=>{
     const user = userEvent.setup()
    const mockDeleteMovie = vi.mocked(movieService.deleteMovie)
    mockDeleteMovie.mockResolvedValueOnce('123')
    vi.spyOn(window, 'confirm').mockImplementation(() => true)
    render(
      <MemoryRouter>
        <MovieDetailPage />
      </MemoryRouter>
    )
    await screen.findByDisplayValue('8.5');
    const deleteButton = screen.getByText('Удалить')
    await user.click(deleteButton)
    expect(mockDeleteMovie).toHaveBeenCalledWith('123')
    await waitFor(() => {
      expect(mockNavigate).toHaveBeenCalledWith('/')
    })
  })

  it('совершает навигацию по нажатию backButton',async()=>{
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <MovieDetailPage />
      </MemoryRouter>
    )
    await screen.findByDisplayValue('8.5');
    const backButton = screen.getByText('Назад')
    await user.click(backButton)
    expect(mockNavigate).toHaveBeenCalledWith('/')
  })

  it('отключает поле рейтинга, когда watchStatus не "watched"',async()=>{
    const movieNotWatched = { ...mockMovie, watchStatus: 'in_progress', rating: null }
    vi.mocked(movieService.getMovieById).mockResolvedValueOnce(movieNotWatched)
    render(
      <MemoryRouter>
        <MovieDetailPage />
      </MemoryRouter>
    )
    const ratingInput = await screen.findByPlaceholderText(/Доступно только для "Просмотрено"/i);
    expect(ratingInput).toBeDisabled()
  })
  })
