import React from "react";
const DeleteButton = ({onDelete, className=''})=>{
    return(
        <button onClick={onDelete} className={`px-6 py-3 bg-white text-red-600 border-2 border-red-300 rounded-xl font-medium hover:bg-red-50 hover:border-red-500 hover:text-red-700 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 ${className}`}>Удалить</button>
    )
}
export default DeleteButton