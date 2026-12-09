import { Link } from "react-router-dom"
import "./GameCard.css"

export default function GameCard({ game }) {
    return (
        <Link to={`/GamePage/${game.id}"`} className="game-card">
            <img 
                className="game-card__cover"
                src={game.image}
                alt={game.title}
            />
            
        </Link>
    )
}