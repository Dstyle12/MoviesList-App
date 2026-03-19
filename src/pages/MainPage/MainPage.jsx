import React, { useState, useEffect } from "react";
import Header from "../../components/Header/Header";
import { useNavigate } from "react-router-dom";
import FilterDropdown from "../../components/FilterDropdown/FilterDropdown";
import MovieCard from "../../components/MovieCard/MovieCard";
import { getMovies, updateMovie, deleteMovie } from "../../services/movieService";

const MainPage = () => {
  const [movies,setMovies] = useState([])

  const [filteredMovies, setFilteredMovies] = useState([])

  const [isFilterOpen, setIsFilterOpen] = useState(false)

  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)

  const [activeDateSort, setActiveDateSort] = useState('none') 

  const [activeRatingSort,setActiveRatingSort] = useState('none')

  const [activeWatchStatusFilter, setActiveWatchStatusFilter] = useState('none')

  const [activeSelectedGenres, setActiveSelectedGenres] = useState([])

  const [activeSelectedStructures, setActiveSelectedStructures] = useState([])

  useEffect(()=>{
    const fetchMovies = async () =>{
      try{
        const data = await getMovies()
        setMovies(data)
      }
      catch(error){
         console.error('Ошибка загрузки фильмов:', error)
      }
      finally{
        setLoading(false)
      }
    }
    fetchMovies()
  },[])

  console.log('All movies watchStatus:', movies.map(m => m.watchStatus))

  useEffect(()=>{
    let result = [...movies]
    if(activeWatchStatusFilter !== 'none') result = result.filter(m=>m.watchStatus===activeWatchStatusFilter)
    if(activeSelectedGenres.length>0) result = result.filter(m => activeSelectedGenres.includes(m.genre))
    if(activeSelectedStructures.length>0) result = result.filter(m=>activeSelectedStructures.includes(m.structure))
      result.sort((a,b)=>{
        if (a.pinned && !b.pinned) return -1
        if (!a.pinned && b.pinned) return 1
        if(activeDateSort!=='none') {
           const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0)
           const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0)
           return activeDateSort === 'newest' ? dateB - dateA : dateA - dateB
        }
        else if(activeRatingSort !== 'none'){
            const ratingA = a.rating ?? (activeRatingSort === 'highest' ? -Infinity : Infinity)
            const ratingB = b.rating ?? (activeRatingSort === 'highest' ? -Infinity : Infinity)
            return activeRatingSort === 'highest' ? ratingB - ratingA : ratingA - ratingB
        }
        else{
            const dateA = a.createdAt ? new Date(a.createdAt) : new Date(0)
            const dateB = b.createdAt ? new Date(b.createdAt) : new Date(0)
            return dateB - dateA;
        }
      })
    setFilteredMovies(result)
  },[movies, activeDateSort, activeRatingSort, activeWatchStatusFilter, activeSelectedGenres, activeSelectedStructures])

  useEffect(() => {
    console.log('activeDateSort:', activeDateSort);
    console.log('activeRatingSort:', activeRatingSort);
  }, [activeDateSort, activeRatingSort]);

  const handleFilterClick = () => {
    setIsFilterOpen(!isFilterOpen);
  }

  const handleCreateClick = () => navigate('/create')

  const handleCloseFilter = () => {
    setIsFilterOpen(false);
  }

  const handleApplyFilters = (filters) =>{
    console.log('Applying filters:', filters);
    setActiveDateSort(filters.dateSort)
    setActiveRatingSort(filters.ratingSort)
    setActiveWatchStatusFilter(filters.watchStatusFilter)
    setActiveSelectedGenres(filters.selectedGenres)
    setActiveSelectedStructures(filters.selectedStructures)
  }

  const handleClearFilters = () => {
    setActiveDateSort('none')
    setActiveRatingSort('none')
    setActiveWatchStatusFilter('none')
    setActiveSelectedGenres([])
    setActiveSelectedStructures([])
  }

  const handleTogglePin = async (id,pinned) =>{
    try{
      await updateMovie(id, {pinned})
      const updated = await getMovies()
      setMovies(updated)
    }
    catch(error){
      console.error('Ошибка при закреплении:', error)
    }
  }

  const handleDeleteMovie = async (id) =>{
    try{
      await deleteMovie(id)
      const updated = await getMovies()
      setMovies(updated)
    }
    catch(error){
      console.error('Ошибка при удалении:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 md:p-6 lg:p-8">
      <Header
        onFilterClick={handleFilterClick}
        onCreateClick={handleCreateClick}
        isFilterOpen={isFilterOpen}
      />
      <FilterDropdown
        isOpen={isFilterOpen}
        onClose={handleCloseFilter}
        dateSort={activeDateSort}
        ratingSort={activeRatingSort}
        watchStatusFilter={activeWatchStatusFilter}
        selectedGenres={activeSelectedGenres}
        selectedStructures={activeSelectedStructures}
        onApplyFilters={handleApplyFilters}
        onClearFilters={handleClearFilters}  
      />
       <div className="mt-8">
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : filteredMovies.length === 0 ? (
          <div className="flex flex-col items-center justify-center">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl p-8 md:p-12 text-center border border-white/50 max-w-2xl w-full">
              <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-primary-100 to-accent-100 rounded-full flex items-center justify-center">
                <svg className="w-12 h-12 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
                </svg>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3">Фильмы не добавлены</h3>
              <p className="text-gray-600 text-base md:text-lg mb-8">
                {movies.length === 0 
                  ? "Нажмите кнопку «Создать», чтобы добавить первый фильм"
                  : "Нет фильмов, соответствующих выбранным фильтрам"}
              </p>
              <button
                onClick={handleCreateClick}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-accent-600 text-white font-medium rounded-xl shadow-lg shadow-primary-500/30 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer"
              >
                Создать фильм
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMovies.map(movie => (
              <MovieCard key={movie.id} movie={movie} onTogglePin={handleTogglePin} onDelete={handleDeleteMovie}/>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default MainPage;