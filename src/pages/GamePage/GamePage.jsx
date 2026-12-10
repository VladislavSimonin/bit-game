import { useParams, Link } from 'react-router-dom'
import { gamesArray } from '../../data/Games'
import './GamePage.css'
import { useLibrary } from '../../context/LibraryContext'

export default function GamePage() {
    const { played, wishlist, togglePlayed, toggleWishlist } = useLibrary()
    const { id } = useParams()
    const game = gamesArray.find(item => item.id === parseInt(id, 10))
    if (!game) {
        return (
            <section className='game-page'>
                <p>Игра не найдена.</p>
                <Link to='/'>На главную</Link>
            </section>
        )
    }

    const isPlayed = played.includes(game.id)
    const isWishlisted = wishlist.includes(game.id)

    return (
        <section className='game-page'>
            <img
                className="game-page__cover"
                src={game.image}
                alt={game.title}
            />
            <h1>{game.title}</h1>
            <p>{game.genre}</p>
            <p>{game.year}</p>
            <p>{game.description}</p>

            <div className='game-page__actions'>
                <button onClick={() => togglePlayed(game.id)}>
                    {isPlayed ? 'Пройдено' : 'Отметить пройденной'}
                </button>

                <button onClick={() => toggleWishlist(game.id)}>
                    {isWishlisted ? 'В списке желаемого' : 'Хочу пройти'}
                </button>
            </div>
        </section>
    )

}


