import { Link } from 'react-router-dom'
import GameCard from '../../components/GameCard/GameCard'
import { useLibrary } from '../../context/LibraryContext'
import { gamesArray } from '../../data/Games'
import '../../styles/LibraryPage.css'

export default function WantToPlay() {
    const { wishlist } = useLibrary()


    const wishlistedGames = gamesArray.filter(game => wishlist.includes(game.id))

    return (
        <section className='library-page library-page--wishlist'>
            <div className='library-page__head'>
                <h1>Хочу пройти</h1>
                <span className='library-page__count'>Игр в списке: {wishlistedGames.length}</span>
            </div>
            {wishlistedGames.length === 0 ? (
                <div className='library-empty'>
                    <p>Пока пусто.</p>
                    <Link to='/'>Перейти каталог</Link>
                </div>
            ) : (
                <section className='games-grid'>
                    {wishlistedGames.map(game => (
                        <GameCard key={game.id} game={game}/>
                    ))}
                </section>
                )}
        </section>
    )
}