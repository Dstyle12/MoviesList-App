import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Header from './Header';

describe('Header',()=>{
    const defaultProps = {
        onFilterClick: vi.fn(),
        onCreateClick: vi.fn(),
        isFilterOpen: false
    }

    it('рендерит заголовок и кнопки',()=>{
        render(<Header {...defaultProps}/>)
        expect(screen.getByText('Мой список фильмов')).toBeInTheDocument()
        expect(screen.getByText('Создать')).toBeInTheDocument()
        expect(screen.getByText('Фильтрация')).toBeInTheDocument()
    })

    it('вызывает onCreateClick по нажатию на create button',()=>{
        render(<Header {...defaultProps}/>)
        fireEvent.click(screen.getByText('Создать'))
        expect(defaultProps.onCreateClick).toHaveBeenCalledTimes(1)
    })

    it('вызывает onFilterClick по нажатию на кнопку фильтрации',()=>{
        render(<Header {...defaultProps} />);
        fireEvent.click(screen.getByText('Фильтрация'))
        expect(defaultProps.onFilterClick).toHaveBeenCalledTimes(1)
    })

    it('применяет разные стили, когда фильтр работает',()=>{
        render(<Header {...defaultProps} isFilterOpen={true} />)
        const filterButton = screen.getByText('Фильтрация').closest('button')
        expect(filterButton).toHaveClass('bg-primary-600')
    })
})