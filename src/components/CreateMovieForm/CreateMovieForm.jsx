import React from "react";
import { genres, watchStatuses, structures } from "../../utils/constants";

const CreateMovieForm = ({formData,onChange}) =>{
   

    const isRatingDisabled = formData.watchStatus !== 'watched'

    return (
        <form className="space-y-6" onSubmit={(e)=>e.preventDefault()}>
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="title">
                Название<span className="text-primary-600">*</span>
                </label>
                <input 
                    type="text" 
                    id="title" 
                    name="title" 
                    value={formData.title}
                    onChange={onChange}
                    required
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/70 transition-all"
                    placeholder="Введите название фильма"
                />
            </div>
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="watchStatus">
                Состояние просмотра<span className="text-primary-600">*</span>
                </label>
                <select 
                    id="watchStatus" 
                    name="watchStatus" 
                    value={formData.watchStatus}
                    onChange={onChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/70 transition-all cursor-pointer"
                >
                {watchStatuses.map(status=>(
                    <option key={status.value} value={status.value}>{status.label}</option>
                ))}
                </select>
            </div>
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="genre">
                Жанр<span className="text-primary-600">*</span>
                </label>
                <select 
                    id="genre" 
                    name="genre" 
                    value={formData.genre}
                    onChange={onChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/70 transition-all cursor-pointer"
                >
                {genres.map(genre=>(
                    <option key={genre} value={genre}>{genre}</option>
                ))}
                </select>
            </div>
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="structure">
                Структура<span className="text-primary-600">*</span>
                </label>
                <select 
                    id="structure" 
                    name="structure" 
                    value={formData.structure}
                    onChange={onChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/70 transition-all cursor-pointer"
                >
                {structures.map(structure=>(
                    <option key={structure} value={structure}>{structure}</option>
                ))}
                </select>
            </div>
            <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="rating">
                Рейтинг{formData.watchStatus === 'watched' && 
                <span className="text-primary-600">*</span>}
                </label>
                <input 
                    type="number"
                    id="rating" 
                    name="rating" 
                    value={formData.rating}
                    onChange={onChange}
                    disabled={isRatingDisabled}
                    min="1"
                    max="10"
                    step="0.1"
                    className={`w-full px-4 py-3 border-2 rounded-xl transition-all ${
                            isRatingDisabled
                            ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
                            : 'bg-white/70 border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200'
                            }`}
                    placeholder={isRatingDisabled ? 'Доступно только для "Просмотрено"' : '0.0 - 10.0'}
                />
            </div>
             <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="description">Описание(необязательно)</label>
                <textarea 
                    id="description" 
                    name="description" 
                    value={formData.description}
                    rows="4"
                    onChange={onChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/70 transition-all resize-none"
                    placeholder="Краткое описание фильма..."
                />
            </div>
        </form>
    )
}
export default CreateMovieForm