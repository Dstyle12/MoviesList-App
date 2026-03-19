import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import MainPage from './MainPage';
import * as movieService from '../../services/movieService';
import { genres,structures } from '../../utils/constants';

vi.mock('../../services/movieService')

const mockNavigate = vi.fn()
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

const mockMovies = [
  { id: '1', title: 'Movie 1', genre: genres[0], structure: structures[0], watchStatus: 'watched', rating: 8.5, pinned: false, createdAt: new Date() },
  { id: '2', title: 'Movie 2', genre: genres[1], structure: structures[1], watchStatus: 'in_progress', rating: null, pinned: true, createdAt: new Date() }
]

describe('MainPage',()=>{
    beforeEach(()=>{
        vi.clearAllMocks()
        vi.mocked(movieService.getMovies).mockResolvedValue(mockMovies)
    })
    it('отображает фильмы после загрузки',async()=>{
            render(
        <MemoryRouter>
            <MainPage />
        </MemoryRouter>
        )
        await waitFor(() => {
        expect(screen.getByText('Movie 1')).toBeInTheDocument()
        expect(screen.getByText('Movie 2')).toBeInTheDocument()
        })
    })
    it('показывает пустое состояние, когда фильмов нет',async()=>{
            vi.mocked(movieService.getMovies).mockResolvedValueOnce([])
        render(
        <MemoryRouter>
            <MainPage />
        </MemoryRouter>
        );
        await waitFor(() => {
        expect(screen.getByText('Фильмы не добавлены')).toBeInTheDocument()
        })
    })
    it('фильтрует фильмы по статусу',async()=>{
        const user = userEvent.setup();
        render(
        <MemoryRouter>
            <MainPage />
        </MemoryRouter>
        )
        await screen.findByText('Movie 1')
        const filterButton = screen.getByText('Фильтрация')
        await user.click(filterButton)
        const statusSelect = await screen.findByRole('combobox', { name: /состояние просмотра/i })
        await user.selectOptions(statusSelect, 'watched')
        const applyButton = screen.getByText('Применить')
        await user.click(applyButton)
        expect(screen.getByText('Movie 1')).toBeInTheDocument()
        expect(screen.queryByText('Movie 2')).not.toBeInTheDocument()
    })
    it('сортирует фильмы по рейтингу',async()=>{
         const user = userEvent.setup()
        const moviesForSortTest = mockMovies.map(m => ({ ...m, pinned: false }))
        vi.mocked(movieService.getMovies).mockResolvedValueOnce(moviesForSortTest)
        render(
        <MemoryRouter>
            <MainPage />
        </MemoryRouter>
        );
        await screen.findByText('Movie 1')
        const filterButton = screen.getByText('Фильтрация')
        await user.click(filterButton)
        const ratingSelect = await screen.findByRole('combobox', { name: /сортировка по рейтингу/i })
        await user.selectOptions(ratingSelect, 'highest')
        const applyButton = screen.getByText('Применить')
        await user.click(applyButton)
        const movieTitles = screen.getAllByText(/Movie/).map(el => el.textContent)
        expect(movieTitles[0]).toBe('Movie 1')
        expect(movieTitles[1]).toBe('Movie 2')
    })
    it('совершает навигацию на страницу создания по нажатию',async()=>{
        const user = userEvent.setup()
        render(
        <MemoryRouter>
            <MainPage />
        </MemoryRouter>
        )
        await screen.findByText('Movie 1')
        const createButton = screen.getByText('Создать')
        await user.click(createButton)
        expect(mockNavigate).toHaveBeenCalledWith('/create')
    })
    it('вызывает togglePin когда кнопка закрепления нажата',async()=>{
        const user = userEvent.setup()
        const mockUpdateMovie = vi.mocked(movieService.updateMovie)
        mockUpdateMovie.mockResolvedValueOnce({})
        vi.mocked(movieService.getMovies).mockResolvedValue(mockMovies)
        render(
            <MemoryRouter>
                <MainPage/>
            </MemoryRouter>
        )
        await screen.findByText('Movie 1')
        const pinButton = screen.getAllByTitle('Закрепить')[0]
        await user.click(pinButton)
        expect(mockUpdateMovie).toHaveBeenCalledWith('1', { pinned: true })
    })
    it('вызывает deleteMovie когда кнопка удаления нажата и пользователь подвтердил удаление',async()=>{
         const user = userEvent.setup()
        const mockDeleteMovie = vi.mocked(movieService.deleteMovie)
        mockDeleteMovie.mockResolvedValueOnce('1')
        vi.spyOn(window, 'confirm').mockImplementation(() => true)
        render(
            <MemoryRouter>
                <MainPage />
            </MemoryRouter>
        )
        await screen.findByText('Movie 1')
        const movieCard = screen.getByText('Movie 1').closest('div')
        const deleteButton = within(movieCard).getByTitle('Удалить')
        await user.click(deleteButton)
        await waitFor(() => {
            expect(mockDeleteMovie).toHaveBeenCalledWith('1')
        })
    })
    it('совершает навигацию на страницу просмотра фильма по нажатию',async()=>{
        const user = userEvent.setup()
        render(
            <MemoryRouter>
                <MainPage />
            </MemoryRouter>
        )
        await screen.findByText('Movie 1')
        const card = screen.getByText('Movie 1').closest('div')
        await user.click(card)
        expect(mockNavigate).toHaveBeenCalledWith('/movie/1')
    })
})