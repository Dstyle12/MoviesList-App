import { describe, it, expect } from "vitest";
import { watchStatuses, structures, genres, statusLabels } from "./constants";

describe('constants',()=>{
    it('Должны быть корректные статусы',()=>{
        expect(watchStatuses).toEqual([
            { value: 'not_started', label: 'Не начато' },
            { value: 'in_progress', label: 'В процессе' },
            { value: 'watched', label: 'Просмотрено' }
        ])
    })

    it('Должно быть 16 жанров',()=>{
        expect(genres).toHaveLength(16)
    })

    it('Должно быть 3 структуры',()=>{
        expect(structures).toHaveLength(3)
    })

    it('Должны быть корректные статус-лейблы',()=>{
        expect(statusLabels).toEqual({
            not_started: 'Не начато',
            in_progress: 'В процессе',
            watched: 'Просмотрено'
        })
    })
})