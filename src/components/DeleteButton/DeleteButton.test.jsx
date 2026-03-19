import { screen, render, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import DeleteButton from './DeleteButton'

describe('DeleteButton',()=>{
    it('рендерит кнопку с текстом',()=>{
        render(<DeleteButton onDelete={vi.fn()}/>)
        expect(screen.getByText('Удалить')).toBeInTheDocument()
        expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('вызывает onDelete по нажатию',()=>{
        const handleDelete = vi.fn()
        render (<DeleteButton onDelete={handleDelete}/>)
        fireEvent.click(screen.getByRole('button'))
        expect(handleDelete).toHaveBeenCalledTimes(1)
    })

    it('применяет корректное имя класса',()=>{
        render(<DeleteButton onDelete={vi.fn()} className="custom-class"/>)
        expect(screen.getByRole('button')).toHaveClass('custom-class')
    })
})