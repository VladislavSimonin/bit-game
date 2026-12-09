import '../MainPage/MainPage.css'
import { gamesArray } from '../../data/Games'
import GameCard from '../../components/GameCard/GameCard'

export default function MainPage() {
    return (
        <section className='games-grid'>
            {gamesArray.map(game => (
                <GameCard 
                    key={game.id}
                    game={game}/>
            ))}
            
        </section>
    )
}
