import React from "react";
import { useNavigate } from "react-router-dom";

const BackButton = ({onClick,className = ''}) =>{
    const navigate = useNavigate()

    const handleClick = () =>{
        if(onClick) onClick()
        else navigate(-1)
    }

    return (
        <button 
            onClick={handleClick}
            className={`flex-1 px-6 py-3 bg-white text-gray-700 border-2 border-primary-300 rounded-xl font-medium hover:bg-primary-50 hover:border-primary-500 hover:text-primary-700 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 ${className}`}
        >Назад</button>
    )
}
export default BackButton