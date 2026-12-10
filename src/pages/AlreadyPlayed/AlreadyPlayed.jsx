import { Link } from 'react-router-dom'
import GameCard from '../../components/GameCard/GameCard'
import { gamesArray } from '../../data/Games'
import { useLibrary } from '../../context/LibraryContext'

export default function AlreadyPlayed() {
    const { played } = useLibrary()
    const { usePlayed } = useLibrary()
    const playedGames = gamesArray.filter(game => played.includes(game.id))
    return (
        <section className='library-page library-page--played'>
            <div className='library-page__head'>
               <h1>Пройденные игры</h1> 
                <span className='library-page__count'>Игр в списке: {playedGames.length}</span>
            </div>
            
            {playedGames.length === 0 ? (
                <div className='library-empty'>
                    <p>Пока пусто.</p>
                    <Link to='/'>Перейти каталог</Link>
                </div>
                ) : (
                    <section className='games-grid'>
                        {playedGames.map(game => (
                            <GameCard key={game.id} game={game} />
                        ))}
                    </section>
            )}
        </section>
    )
}

