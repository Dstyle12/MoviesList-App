import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { MemoryRouter} from 'react-router-dom';
import CreateMoviePage from './CreateMoviePage';
import * as movieService from '../../services/movieService';
import {  genres, structures } from '../../utils/constants';

vi.mock('../../services/movieService')

const mockNavigate = vi.fn()
vi.mock('react-router-dom',async()=>{
    const actual = await vi.importActual('react-router-dom')
    return {
        ...actual,
        useNavigate: ()=>mockNavigate
    }
})

describe('CreateMoviePage',()=>{
    beforeEach(()=>{
        vi.clearAllMocks()
    })
    it('рендерит формы и кнопки',()=>{
        render(
            <MemoryRouter>
                <CreateMoviePage/>
            </MemoryRouter>
        )
         expect(screen.getByText('Добавить фильм')).toBeInTheDocument()
        expect(screen.getByPlaceholderText(/Введите название фильма/i)).toBeInTheDocument()
        expect(screen.getByText(/состояние просмотра/i)).toBeInTheDocument()
        expect(screen.getByText(/жанр/i)).toBeInTheDocument()
        expect(screen.getByText(/структура/i)).toBeInTheDocument()
        expect(screen.getByPlaceholderText(/Доступно только для "Просмотрено"/i)).toBeInTheDocument()
        expect(screen.getByPlaceholderText(/Краткое описание/i)).toBeInTheDocument()
        expect(screen.getByText('Назад')).toBeInTheDocument()
        expect(screen.getByText('Сохранить')).toBeInTheDocument()
    })
    it('отключает save button, когда форма не заполнена',()=>{
            render(
        <MemoryRouter>
            <CreateMoviePage />
        </MemoryRouter>
        )
        const saveButton = screen.getByText('Сохранить')
        expect(saveButton).toBeDisabled()
    })
    it('включает кнопку сохранения когда форма заполнена',async()=>{
        const user = userEvent.setup({ delay: 0 })
        render(
        <MemoryRouter>
            <CreateMoviePage />
        </MemoryRouter>
        )
        const titleInput = screen.getByPlaceholderText(/Введите название фильма/i)
        await user.type(titleInput, 'New Movie')
        const statusSelect = screen.getByRole('combobox', { name: /состояние просмотра/i })
        await user.selectOptions(statusSelect, 'watched')
        const ratingInput = screen.getByPlaceholderText('0.0 - 10.0')
        await user.type(ratingInput, '8.5')
        const saveButton = screen.getByText('Сохранить')
        expect(saveButton).not.toBeDisabled()
    })
    it('вызывает addMovie и успешно проводит маршрутизацию',async()=>{
        const user = userEvent.setup({ delay: 0 })
        const mockAddMovie = vi.mocked(movieService.addMovie)
        mockAddMovie.mockResolvedValueOnce({ id: '123' })
        render(
        <MemoryRouter>
            <CreateMoviePage />
        </MemoryRouter>
        )
        const titleInput = screen.getByPlaceholderText(/Введите название фильма/i)
        await user.type(titleInput, 'New Movie')
        const statusSelect = screen.getByRole('combobox', { name: /состояние просмотра/i })
        await user.selectOptions(statusSelect, 'watched')
        const ratingInput = screen.getByPlaceholderText('0.0 - 10.0')
        await user.type(ratingInput, '8.5')
        const saveButton = screen.getByText('Сохранить')
        await user.click(saveButton)
        expect(mockAddMovie).toHaveBeenCalledWith({
            title: 'New Movie',
            watchStatus: 'watched',
            genre: genres[0],
            structure: structures[0],
            rating: 8.5,
            description: '',
        });
        await waitFor(() => {
        expect(mockNavigate).toHaveBeenCalledWith('/')
        });
    })
    it('возвращается назад по нажатию на back button',async()=>{
        const user = userEvent.setup()
        render(
        <MemoryRouter>
            <CreateMoviePage />
        </MemoryRouter>
        )
        const backButton = screen.getByText('Назад')
        await user.click(backButton)
        expect(mockNavigate).toHaveBeenCalledWith('/')
    })
})