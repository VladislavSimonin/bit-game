import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout.jsx'
import MainPage from './pages/MainPage/MainPage.jsx'
import AboutProject from './pages/AboutProject/AboutProject.jsx'
import AlreadyPlayed from './pages/AlreadyPlayed/AlreadyPlayed.jsx'
import WantToPlay from './pages/WantToPlay/WantToPlay.jsx'
import GamePage from './pages/GamePage/GamePage.jsx'
import GameCard from './components/GameCard/GameCard.jsx'
import useLocalStorage from './hooks/useLocalStorage.js'


export default function App() {
  const [played, setPlayed] = useLocalStorage('played', [])
  const [wishlist, setWishlist] = useLocalStorage('wishlist', [])

  return (
    <div className='app-container'>
    <BrowserRouter basename='/bit-game'>
        <Routes>
          {/* Страницы с Header и Footer */}
          <Route element={<Layout />}>
              <Route path='/' element={<MainPage />} />
              <Route path='/GamePage/:id' element={
                <GamePage played={played} setPlayed={setPlayed} 
                wishlist={wishlist} setWishlist={setWishlist} />} />

              <Route path='/AboutProject' element={<AboutProject />} />
              <Route path='/AlreadyPlayed' element={<AlreadyPlayed played={played}/>} />
              <Route path='/WantToPlay' element={<WantToPlay wishlist={wishlist}/>} />
              <Route path='/MainPage' element={<MainPage />} />
          </Route>
        </Routes>
    </BrowserRouter>
    </div>
  )
}


