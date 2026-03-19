import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import SaveButton from "./SaveButton";

describe('SaveButton',()=>{
    it('Рендерит кнопку с текстом',()=>{
        render(<SaveButton onClick={vi.fn()}/>)
        expect (screen.getByText('Сохранить')).toBeInTheDocument()
        expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('вызывает onClick когда нажата и не выключена',()=>{
        const handleClick = vi.fn()
        render(<SaveButton onClick={handleClick}/>)
        fireEvent.click(screen.getByRole('button'))
        expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('Не вызывает onClick, когда отключена',()=>{
        const handleClick = vi.fn()
        render(<SaveButton onClick={handleClick} disabled={true}/>)
        fireEvent.click(screen.getByRole('button'))
        expect(handleClick).not.toHaveBeenCalled()
    })

    it('показывает спиннер и текст во время загрузки',()=>{
        render(<SaveButton onClick={vi.fn()} loading={true}/>)
        expect(screen.getByText('Сохранение...')).toBeInTheDocument()
        expect(screen.queryByText('Сохранить')).not.toBeInTheDocument()
        expect(screen.getByRole('button')).toBeDisabled()
    })

    it('Примеянет корректное имя класса',()=>{
        render(<SaveButton onClick={vi.fn()} className="custom-class"/>)
        expect(screen.getByRole('button')).toHaveClass('custom-class')
    })

    it('применяет корректные стили, когда отключена',()=>{
        render(<SaveButton onClick={vi.fn()} disabled={true}/>)
        const button = screen.getByRole('button')
        expect(button).toHaveClass('bg-gray-300')
        expect(button).toHaveClass('cursor-not-allowed')
    })
})