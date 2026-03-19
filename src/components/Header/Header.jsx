import React from "react";

const Header = ({ onFilterClick, onCreateClick, isFilterOpen }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
      <button
        className="btn-primary w-full sm:w-auto order-1 sm:order-none flex items-center justify-center gap-2 cursor-pointer"
        onClick={onCreateClick}
      >
         Создать
      </button>
      <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-accent-500 order-2 sm:order-none">
        Мой список фильмов
      </h1>
      <button
        className={`w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 order-3 sm:order-none cursor-pointer
          ${
            isFilterOpen
              ? 'bg-primary-600 text-white shadow-lg shadow-primary-500/50 ring-2 ring-primary-400'
              : 'bg-white text-gray-700 border-2 border-primary-300 hover:bg-primary-50 hover:border-primary-500 hover:text-primary-700'
          }`}
        onClick={onFilterClick}
      >
        <span className="hidden sm:inline">Фильтрация</span>
        <span className="sm:hidden">Фильтры</span>
      </button>
    </div>
  );
};

export default Header;