import { render, screen} from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import CreateMovieForm from './CreateMovieForm';
import { watchStatuses, genres, structures } from '../../utils/constants';

describe('CreateMovieForm',()=>{
    const baseFormData = {
        title: '',
        watchStatus: watchStatuses[0].value,
        genre: genres[0],
        structure: structures[0],
        rating: '',
        description: '' 
    }

    

    it('Рендерит все поля формы',()=>{
        const mockOnChange = vi.fn()
        render(<CreateMovieForm formData={baseFormData} onChange={mockOnChange}/>)
          expect(screen.getByPlaceholderText(/Введите название фильма/i)).toBeInTheDocument()
          expect(screen.getByText(/состояние просмотра/i)).toBeInTheDocument()
          expect(screen.getByText(/жанр/i)).toBeInTheDocument()
          expect(screen.getByText(/структура/i)).toBeInTheDocument()
          expect(screen.getByPlaceholderText(/Доступно только для "Просмотрено"/i)).toBeInTheDocument()
          expect(screen.getByPlaceholderText(/Краткое описание фильма/i)).toBeInTheDocument()
    })

    it('Отключает рейтинг когда у состояния просмотра статус не "просмотрено"',()=>{
        const mockOnChange = vi.fn()
        const data = {...baseFormData, watchStatus: 'in_progress'}
        render(<CreateMovieForm formData={data} onChange={mockOnChange}/>)
        const ratingInput = screen.getByPlaceholderText(/Доступно только для "Просмотрено"/i)
        expect(ratingInput).toBeDisabled()
    })

    it('Включает рейтинг, когда состояние просмотра "просмотрено"',()=>{
        const mockOnChange = vi.fn()
         const data = { ...baseFormData, watchStatus: 'watched' }
         render(<CreateMovieForm formData={data} onChange={mockOnChange} />)
          const ratingInput = screen.getByLabelText(/рейтинг/i)
          expect(ratingInput).not.toBeDisabled()
    })

     it('рендерит все опции в выбранных полях', () => {
        const mockOnChange = vi.fn()
        render(<CreateMovieForm formData={baseFormData} onChange={mockOnChange} />)
        watchStatuses.forEach(status => {
        expect(screen.getByText(status.label)).toBeInTheDocument()
        })
        genres.forEach(genre => {
        expect(screen.getByText(genre)).toBeInTheDocument()
        })
        structures.forEach(structure => {
        expect(screen.getByText(structure)).toBeInTheDocument()
        })
  })
})