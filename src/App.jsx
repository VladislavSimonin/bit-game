import './App.css'
import { Routes, Route, HashRouter } from 'react-router-dom'
import Layout from './components/Layout/Layout.jsx'
import MainPage from './pages/MainPage/MainPage.jsx'
import AboutProject from './pages/AboutProject/AboutProject.jsx'
import AlreadyPlayed from './pages/AlreadyPlayed/AlreadyPlayed.jsx'
import WantToPlay from './pages/WantToPlay/WantToPlay.jsx'
import GamePage from './pages/GamePage/GamePage.jsx'
import { LibraryProvider } from './context/LibraryContext.jsx'


export default function App() {

  return (
    <div className='app-container'>
      <HashRouter>
        <LibraryProvider>
        <Routes>
          {/* Страницы с Header и Footer */}
          <Route element={<Layout />}>
              <Route path='/' element={<MainPage />} />
              <Route path='/GamePage/:id' element={<GamePage />} />
              <Route path='/AboutProject' element={<AboutProject />} />
              <Route path='/AlreadyPlayed' element={<AlreadyPlayed />} />
              <Route path='/WantToPlay' element={<WantToPlay />} />
              <Route path='/MainPage' element={<MainPage />} />
          </Route>
        </Routes>
        </LibraryProvider>
        </HashRouter>
    </div>
  )
}


