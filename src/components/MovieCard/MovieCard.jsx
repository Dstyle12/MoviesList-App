import React from "react";
import { useNavigate } from "react-router-dom";
import { statusLabels } from "../../utils/constants";
const MovieCard = ({movie, onTogglePin, onDelete}) =>{
    const navigate = useNavigate()

    const handleCardClick = () =>{
        navigate(`/movie/${movie.id}`)
    }

    const handlePinClick = (e) =>{
        e.stopPropagation()
        onTogglePin(movie.id, !movie.pinned)
    }

    const handleDeleteClick = (e) =>{
        e.stopPropagation()
        if(window.confirm('Вы уверены, что хотите удалить этот фильм?')) onDelete(movie.id)
    }

    return (
        <div onClick={handleCardClick} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg border border-white/50 p-5 hover:shadow-xl transition-all duration-300 cursor-pointer">
            <div className="absolute top-3 right-3 flex gap-2">
                <button onClick={handlePinClick} className="p-1.5 rounded-full hover:bg-gray-100 transition-colors" title={movie.pinned ? 'Открепить' : 'Закрепить'}>
                    <svg
                        className={`w-5 h-5 ${movie.pinned ? 'text-primary-600 fill-primary-600' : 'text-gray-400'}`}
                        fill="currentColor"
                        viewBox="0 0 24 24"
                        stroke="none"
                    >
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                    </svg>
                </button>
                <button onClick={handleDeleteClick} className="p-1.5 rounded-full hover:bg-red-50 transition-colors" title="Удалить">
                    <svg className="w-5 h-5 text-gray-400 hover:text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                </button>
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{movie.title}</h3>
            <div className="space-y-2 text-gray-600">
                <div className="space-y-2 text-gray-600">
                    <span className="text-sm font-medium bg-primary-100 text-primary-800 px-2 py-1 rounded-full">{movie.genre}</span>
                    <span className="text-sm font-medium bg-accent-100 text-accent-800 px-2 py-1 rounded-full">{movie.structure}</span>
                </div>
                <div className="flex items-center gap-2">
                    <span className="text-sm">Статус:</span>
                    <span className={`text-sm font-medium px-2 py-1 rounded-full ${
                        movie.watchStatus === 'watched' 
                        ? 'bg-green-100 text-green-800' 
                        : movie.watchStatus === 'in_progress'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-gray-100 text-gray-800'}`}>
                        {statusLabels[movie.watchStatus]}
                    </span>
                </div>
                {movie.rating && (
                    <div className="flex items-center gap-1">
                        <span className="text-sm">Рейтинг:</span>
                        <div className="flex items-center">
                            <span className="text-yellow-500 mr-1">★</span>
                            <span className="font-semibold">{movie.rating}</span>
                            <span className="text-gray-400 text-xs ml-1">/10</span>
                        </div>
                    </div>
                )}
                {movie.description && (
                    <p className="text-sm text-gray-500 line-clamp-2 mt-2">
                        {movie.description}
                    </p>
                )}
            </div>
        </div>
    )
}
export default MovieCard