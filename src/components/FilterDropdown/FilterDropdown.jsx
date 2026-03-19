import React, { useRef, useEffect, useState } from "react";
import { genres, structures } from "../../utils/constants";
const FilterDropdown = ({ isOpen, onClose, activeDateSort, activeRatingSort,  activeWatchStatusFilter,  activeSelectedGenres,  activeSelectedStructures,  onApplyFilters, onClearFilters}) => {
  
  const dropdownRef = useRef(null)

  const [localDateSort, setLocalDateSort] = useState(activeDateSort ?? 'none')
  const [localRatingSort, setLocalRatingSort] = useState(activeRatingSort ?? 'none')
  const [localWatchStatusFilter, setLocalWatchStatusFilter] = useState(activeWatchStatusFilter ?? 'none')
  const [localSelectedGenres, setLocalSelectedGenres] = useState(activeSelectedGenres ?? [])
  const [localSelectedStructures, setLocalSelectedStructures] = useState(activeSelectedStructures ?? [])

  useEffect(()=>{
    const handleClickOutside = (event) =>{
      if(dropdownRef.current && !dropdownRef.current.contains(event.target)) onClose()
    }
    if(isOpen) document.addEventListener('mousedown', handleClickOutside)
    return ()=>{
       document.removeEventListener('mousedown', handleClickOutside)
  }
  },[isOpen,onClose])
  

    const handleGenreToggle = (genre) =>{
      setLocalSelectedGenres(prev => prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre])
    }

   const handleStructureToggle = (structure) => {
  console.log('Toggling structure:', structure);
  setLocalSelectedStructures(prev => {
    const newValue = prev.includes(structure) ? prev.filter(s => s !== structure) : [...prev, structure];
    console.log('New localSelectedStructures:', newValue);
    return newValue;
  });
};

    const handleApply = () => {
    onApplyFilters({
      dateSort: localDateSort,
      ratingSort: localRatingSort,
      watchStatusFilter: localWatchStatusFilter,
      selectedGenres: localSelectedGenres,
      selectedStructures: localSelectedStructures,
    })
    onClose()
  };

  const handleClear = () => {
    setLocalDateSort('none')
    setLocalRatingSort('none')
    setLocalWatchStatusFilter('none')
    setLocalSelectedGenres([])
    setLocalSelectedStructures([])
    onClearFilters()
    onClose()
  };

  useEffect(() => {
  console.log('localRatingSort changed:', localRatingSort);
}, [localRatingSort])

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-40 md:relative md:inset-auto">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm md:hidden cursor-pointer"
        onClick={onClose}
      />

      <div
        ref={dropdownRef}
        className="fixed bottom-0 left-0 right-0 md:absolute md:bottom-auto md:left-auto md:right-0 md:top-full md:mt-3 md:rounded-2xl md:shadow-2xl bg-gradient-to-b from-white to-gray-50 border-t md:border border-gray-200 p-5 md:p-6 z-50 md:max-h-[85vh] md:overflow-y-auto md:w-96 animate-slide-up md:animate-fade-in"
      >
        <div className="flex justify-between items-center mb-5 md:mb-6">
          <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-primary-600 to-accent-500 bg-clip-text text-transparent">
            Фильтры и сортировка
          </h3>
          <button
            className="md:hidden w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 cursor-pointer"
            onClick={onClose}
          >
          </button>
        </div>
        <div className="space-y-5 md:space-y-6 max-h-[60vh] overflow-y-auto pr-2">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="dateSortSelect">
              📅 Сортировка по дате
            </label>
            <select value={localDateSort} onChange={(e)=>{
              const value = e.target.value
              setLocalDateSort(value)
              if(value !== 'none') setLocalRatingSort('none')
            }
            } className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm md:text-base focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/70 backdrop-blur-sm transition-all cursor-pointer">
              <option value="none">Без сортировки</option>
              <option value="newest">Сначала новые</option>
              <option value="oldest">Сначала старые</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2" htmlFor="ratingSortSelect">
              ⭐ Сортировка по рейтингу
            </label>
            <select aria-label="Сортировка по рейтингу" value={localRatingSort} onChange={(e) => {
              const value = e.target.value
              setLocalRatingSort(value)
              if(value !== 'none') setLocalDateSort('none')
            }} className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm md:text-base focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/70 backdrop-blur-sm transition-all cursor-pointer">
              <option value="none">Без сортировки</option>
              <option value="highest">Сначала высокие</option>
              <option value="lowest">Сначала низкие</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              👁️ Состояние просмотра
            </label>
            <select aria-label="Состояние просмотра" value={localWatchStatusFilter} onChange={(e)=> setLocalWatchStatusFilter(e.target.value)} className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl text-sm md:text-base focus:outline-none focus:border-primary-500 focus:ring-2 focus:ring-primary-200 bg-white/70 backdrop-blur-sm transition-all cursor-pointer">
              <option value="none">Все</option>
              <option value="watched">Просмотрено</option>
              <option value="in_progress">В процессе</option>
              <option value="not_started">Не начато</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              🎬 Жанры
            </label>
            <div className="max-h-40 overflow-y-auto border-2 border-gray-200 rounded-xl p-3 bg-white/70">
              <div className="grid grid-cols-2 gap-3">
                {genres.map((genre) => (
                  <label key={genre} className="flex items-center space-x-3 cursor-pointer hover:bg-primary-50 p-2 rounded-lg transition">
                    <input
                      type="checkbox"
                      checked={localSelectedGenres.includes(genre)}
                      onChange={()=>handleGenreToggle(genre)}
                      className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 transition cursor-pointer"
                    />
                    <span className="text-sm text-gray-700 cursor-pointer">{genre}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              📽️ Структура
            </label>
            <div className="flex flex-wrap gap-3">
              {structures.map((structure) => (
                <label key={structure} className="flex items-center space-x-2 cursor-pointer bg-white/70 border-2 border-gray-200 px-4 py-2 rounded-full hover:bg-primary-50 hover:border-primary-500 transition">
                  <input
                    type="checkbox"
                    checked={localSelectedStructures.includes(structure)}
                    onChange={()=>handleStructureToggle(structure)}
                    className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700 cursor-pointer">{structure}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
        <div className="flex justify-between pt-5 md:pt-6 border-t-2 border-gray-200 mt-5 md:mt-6">
          <button onClick={handleClear} className="px-5 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-xl transition-all cursor-pointer">
            Сбросить все
          </button>
          <button onClick={handleApply} className="px-6 py-2.5 text-sm font-medium text-white bg-gradient-to-r from-primary-600 to-accent-600 rounded-xl shadow-lg shadow-primary-500/30 hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
            Применить
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterDropdown;