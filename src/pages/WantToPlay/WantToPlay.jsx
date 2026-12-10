import GameCard from '../../components/GameCard/GameCard'
import { gamesArray } from '../../data/Games'

export default function WantToPlay({ wishlist = [] }) {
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