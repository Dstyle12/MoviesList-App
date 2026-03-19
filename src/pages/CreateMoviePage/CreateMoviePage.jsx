import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addMovie } from "../../services/movieService";
import CreateMovieForm from "../../components/CreateMovieForm/CreateMovieForm";
import BackButton from "../../components/BackButton/BackButton";
import SaveButton from "../../components/SaveButton/SaveButton";
import { watchStatuses, genres, structures } from "../../utils/constants";
const CreateMoviePage = () =>{
    const navigate = useNavigate()
    const [formData, setFormData] = useState({
        title: '',
        watchStatus: watchStatuses[0].value,
        genre: genres[0],
        structure: structures[0],
        rating: '',
        description: ''
    })
    const [isSaving, setIsSaving] = useState(false)
    const [error,setError] = useState('')
    const handleChange = (e) =>{
        const {name, value} =e.target
        console.log(`🔄 Изменение ${name}:`, value)
        setFormData(prev=>({ ...prev, [name]: value }))
        setError('')
    }
    const isVaild = () =>{
         console.log('📊 Текущий formData:', formData)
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
    const handleSave = async() =>{
        if(!isVaild) {
            setError('Пожалуйста, заполните все обязательные поля корректно')
            return
        }
        setIsSaving(true)
        try{
            const movieData =  {
                ...formData,
                rating: formData.rating ? parseFloat(formData.rating) : null
            }
            await addMovie(movieData)
            navigate('/')
        }
        catch(error){
            setError('Ошибка при сохранении. Попробуйте позже.')
            console.error(error)
        }
        finally{
            setIsSaving(true)
        } 
    }

    return (
       <div className="p-4 md:p-6 lg:p-8 max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500 mb-8 text-center">Добавить фильм</h1>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-8 border border-white/50">
                {error && (
                    <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl">{error}</div>
                )}
                <CreateMovieForm formData={formData} onChange={handleChange}></CreateMovieForm>
                <div className="flex justify-between gap-4 mt-8">
                    <BackButton onClick={()=>navigate('/')}></BackButton>
                    <SaveButton onClick={handleSave} disabled={!isVaild() || isSaving} loading={isSaving}></SaveButton>
                </div>
            </div>
       </div>
    )
}
export default CreateMoviePage