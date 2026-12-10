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
            <img className='game-page__backdrop' src={game.image} alt='' aria-hidden='true' />
            <div className='game-page__hero'>
                <img className='game-page__cover' src={game.image} alt={game.title} />

                <div className='game-page__info'>
                    <h1>{game.title}</h1>

                    <div className='game-page__meta'>
                        <span className='chip'>{game.genre}</span>
                        <span className='chip'>{game.year}</span>
                    </div>

                    <div className='game-page__actions'>
                        <button
                            className={`action-btn ${isPlayed ? 'action-btn--played' : ''}`}
                            onClick={() => togglePlayed(game.id)}>
                            {isPlayed ? 'Пройдено' : 'Отметить пройденной'}
                        </button>

                        <button
                            className={`action-btn ${isWishlisted ? 'action-btn--wishlist' : ''}`}
                            onClick={() => toggleWishlist(game.id)}>
                            {isWishlisted ? 'В списке желаемого' : 'Хочу пройти'}
                        </button>
                    </div>
                </div>
            </div>

            <div className='game-page__description'>
                <h2>Описание</h2>
                <p>{game.description}</p>
            </div>


        </section >
    )

}


