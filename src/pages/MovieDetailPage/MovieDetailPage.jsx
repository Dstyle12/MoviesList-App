import React, {useState, useEffect} from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getMovieById, updateMovie, deleteMovie } from '../../services/movieService'
import BackButton from '../../components/BackButton/BackButton'
import SaveButton from '../../components/SaveButton/SaveButton'
import DeleteButton from '../../components/DeleteButton/DeleteButton'
import { watchStatuses, genres, structures } from "../../utils/constants";

const MovieDetailPage = () =>{
    const {id} = useParams()
    const navigate = useNavigate()

    const [formData, setFormData] = useState({
        title: '',
        watchStatus: '',
        genre: '',
        structure: '',
        rating: '',
        description: '',
        pinned: false
    })

    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [error, setError] = useState('')

    useEffect(()=>{
        const fetchMovie = async() =>{
            console.log('Fetching movie with ID:', id)
            try {
                const data = await getMovieById(id)
                console.log('Received data:', data)
                if(data){
                    setFormData({
                        title: data.title || '',
                        watchStatus: data.watchStatus || '',
                        genre: data.genre || '',
                        structure: data.structure || '',
                        rating: data.rating?.toString() || '',
                        description: data.description || '',
                        pinned: data.pinned || false,
                    })
                }
                else{
                    setError('Фильм не найден')
                }
            }
            catch(error){
                setError('Ошибка загрузки фильма')
                console.error(error)
            }
            finally{
                setLoading(false)
            }
        }
        fetchMovie()
    },[id])

    const handleChange = (e) =>{
        const {name, value, type, checked} = e.target
        setFormData(prev=>({
            ...prev,
            [name]:type === 'checkbox' ? checked : value
        }))
    }

    const isRatingDisabled = formData.watchStatus !== 'watched'

    const isValid = () =>{
        if (!formData.title.trim()) return false
        if (!formData.watchStatus) return false
        if (!formData.genre) return false
        if (!formData.structure) return false
        if (formData.watchStatus === 'watched') {
        const rating = parseFloat(formData.rating)
        if (isNaN(rating) || rating < 1 || rating > 10) return false
        }
        return true
    }

    const handleSave = async () =>{
        if(!isValid()){
            setError('Пожалуйста, заполните все обязательные поля корректно.')
            return
        }
        setSaving(true)
        try{
            const updatedData = {
                ...formData,
                rating: formData.rating ? parseFloat(formData.rating) : null
            }
            await updateMovie(id, updatedData)
            navigate('/')
        }
        catch(error){
            setError('Ошибка при сохранении')
            console.error(error)
        }
        finally{
            setSaving(true)
        }
    }

    const handleDelete = async () =>{
        if(window.confirm('Вы уверены, что хотите удалить этот фильм?')){
            try{
                await deleteMovie(id)
                navigate('/')
            }
            catch(error){
                setError('Ошибка при удалении')
                console.error(error)
            }
        }
    }

    if(loading){
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        )
    }

    if(error){
        return (
            <div className="p-8 text-center">
                <p className="text-red-600">{error}</p>
                <button onClick={()=>navigate('/')} className="mt-4 btn-primary">На главную</button>
            </div>
        )
    }

    return (
        <div className="p-4 md:p-6 lg:p-8 max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500 mb-8 text-center">Редактировать фильм</h1>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 border border-white/50">
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl">{error}</div>
                )}
                <form className="space-y-6" onSubmit={(e)=>e.preventDefault()}>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="title">Название <span className="text-primary-600">*</span></label>
                        <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} required className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/70 transition-all" placeholder="Введите название фильма"></input>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="watchStatus">Состояние просмотра <span>*</span></label>
                        <select data-testid="watchStatus"  aria-label="Состояние просмотра" id="watchStatus" name="watchStatus" value={formData.watchStatus} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/70 transition-all cursor-pointer">
                            <option value="">Выберите статус</option>
                                {watchStatuses.map(status => (
                            <option key={status.value} value={status.value}>{status.label}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="genre">Жанр <span>*</span></label>
                        <select  aria-label="Жанр"  id="genre" name="genre" value={formData.genre} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/70 transition-all cursor-pointer">
                            <option value="">Выберите жанр</option>
                                {genres.map(genre => (
                            <option key={genre} value={genre}>{genre}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="structure">Структура <span>*</span></label>
                        <select aria-label="Структура" id="structure" name="structure" value={formData.structure} onChange={handleChange} className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/70 transition-all cursor-pointer">
                            <option value="">Выберите структуру</option>
                                {structures.map(structure => (
                            <option key={structure} value={structure}>{structure}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="rating">Рейтинг {formData.watchStatus === 'watched' && <span className="text-primary-600">*</span>} </label>
                        <input type="number" id="rating" name="rating" value={formData.rating} disabled={isRatingDisabled} onChange={handleChange} min="1" max="10" step="0.1" className={`w-full px-4 py-3 border-2 rounded-xl transition-all ${
                    isRatingDisabled
                    ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-white/70 border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200'
                }`} placeholder={isRatingDisabled ? 'Доступно только для "Просмотрено"' : '1.0 - 10.0'}></input>
                    </div>
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="description">Описание (необязательно)</label>
                        <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows="4" className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/70 transition-all resize-none" placeholder="Краткое описание фильма..."></textarea>
                    </div>
                    <div className="flex items-center gap-3">
                        <input type="checkbox" id="pinned" name="pinned" checked={formData.pinned} onChange={handleChange} className="w-5 h-5 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer"></input>
                        <label className="text-sm font-medium text-gray-700 cursor-pointer">Закрепить фильм (всегда показывать первым)</label>
                    </div>
                </form>
                <div className="flex justify-between gap-4 mt-8">
                    <BackButton onClick={()=>navigate('/')}></BackButton>
                    <SaveButton onClick={handleSave} disabled={!isValid() || saving} loading={saving}></SaveButton>
                    <DeleteButton onDelete={handleDelete}></DeleteButton>
                </div>
            </div>
        </div>
    )
}
export default MovieDetailPage