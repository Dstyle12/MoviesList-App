import './App.css'
import MainPage from './pages/MainPage/MainPage'
import CreateMoviePage from './pages/CreateMoviePage/CreateMoviePage'
import MovieDetailPage from './pages/MovieDetailPage/MovieDetailPage'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <Routes>
          <Route path='/' element={<MainPage/>}></Route>
          <Route path='/create' element={<CreateMoviePage/>}></Route>
          <Route path='/movie/:id' element={<MovieDetailPage/>}></Route>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
