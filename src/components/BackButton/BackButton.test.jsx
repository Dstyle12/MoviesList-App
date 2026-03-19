import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import BackButton from './BackButton';

const mockNavigate = vi.fn()
vi.mock('react-router-dom',async()=>{
    const actual = await vi.importActual('react-router-dom')
    return {
        ...actual,
        useNavigate: ()=> mockNavigate
    }
})

describe('BackButton',()=>{
    it('Рендерит кнопку с текстом',()=>{
        render (
            <MemoryRouter>
                <BackButton/>
            </MemoryRouter>
        )
        expect(screen.getByText('Назад')).toBeInTheDocument()
        expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('Вызывает проп onClick при нажатии',()=>{
        const handleClick = vi.fn()
        render(
            <MemoryRouter>
                <BackButton onClick={handleClick}/>
            </MemoryRouter>
        )
        fireEvent.click(screen.getByRole('button'))
        expect(handleClick).toHaveBeenCalledTimes(1)
        expect(mockNavigate).not.toHaveBeenCalled()
    })

    it('Совершает навигацию назад по нажатию',()=>{
        render(
            <MemoryRouter>
                <BackButton/>
            </MemoryRouter>
        )
        fireEvent.click(screen.getByRole('button'))
        expect(mockNavigate).toHaveBeenCalledWith(-1)
    })

    it('Применяет корректное имя класса',()=>{
        render(
            <MemoryRouter>
                <BackButton className='custom-class'/>
            </MemoryRouter>
        )
        expect(screen.getByRole('button')).toHaveClass('custom-class')
    })
})