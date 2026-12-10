import { Link } from 'react-router-dom'
import GameCard from '../../components/GameCard/GameCard'
import { gamesArray } from '../../data/Games'
import { useLibrary } from '../../context/LibraryContext'

export default function AlreadyPlayed() {
    const { played } = useLibrary()
    const { usePlayed } = useLibrary()
    const playedGames = gamesArray.filter(game => played.includes(game.id))
    return (
        <section className='played-page'>
            <h1>Пройденные игры</h1>
            {playedGames.length === 0 ? (
                <>
                    <p>Пока пусто. Добавьте игры на странице игры.</p>
                    <Link to='/'>В каталог</Link>
                </>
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

