import { useParams, Link } from 'react-router-dom'
import { gamesArray } from '../../data/Games'
import './GamePage.css'
import { useLibrary } from '../../context/LibraryContext'

export default function GamePage() {
    const { played } = useLibrary()
    const { setPlayed } = useLibrary()
    const { wishlist } = useLibrary()
    const { setWishlist } = useLibrary()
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

    const togglePlayed = () => {
        if (isPlayed) {
            setPlayed(played.filter(id => id !== game.id))
        } else {
            setPlayed([...played, game.id])
        }
    }

    const toggleWishlist = () => {
        if (isWishlisted) {
            setWishlist(wishlist.filter(id => id !== game.id))
        } else {
            setWishlist([...wishlist, game.id])
        }
    }

    return (
        <section className='game-page'>
            <img
                className="game-card__cover"
                src={game.image}
                alt={game.title}
            />
            <h1>{game.title}</h1>
            <p>{game.genre}</p>
            <p>{game.year}</p>
            <p>{game.description}</p>

            <div className='game-page__actions'>
                <button onClick={togglePlayed}>
                    {isPlayed ? 'Пройдено' : 'Отметить пройденной'}
                </button>

                <button onClick={toggleWishlist}>
                    {isWishlisted ? 'В списке желаемого' : 'Хочу пройти'}
                </button>
            </div>
        </section>
    )

}


