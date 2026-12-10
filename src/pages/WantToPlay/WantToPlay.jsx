import GameCard from '../../components/GameCard/GameCard'
import { useLibrary } from '../../context/LibraryContext'
import { gamesArray } from '../../data/Games'

export default function WantToPlay() {
    const { wishlist } = useLibrary()
    const { setWishlist } = useLibrary()

    const wishlistedGames = gamesArray.filter(game => wishlist.includes(game.id))

    return (
        <section className='wishlist-page'>
            <h1>Хочу пройти</h1>
            {wishlistedGames.length === 0 ? (
                <p>Пока пусто. Добавьте игры на странице игры.</p>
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