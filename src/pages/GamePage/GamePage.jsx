import { useParams, Link } from 'react-router-dom'
import { gamesArray } from '../../data/Games'
import './GamePage.css'

export default function GamePage() {

    const { id } = useParams()
    const game = gamesArray.find(item => item.id === parseInt(id, 10))
    console.log(`${import.meta.env.BASE_URL}${game.image}`)
    if (!game) {
        return (
            <section className='game-page'>
                <p>Игра не найдена.</p>
                <Link to='/'>На главную</Link>
            </section>
        )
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
        </section>
    )
    
}


