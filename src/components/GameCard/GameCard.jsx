import { Link } from "react-router-dom"
import "./GameCard.css"

export default function GameCard({ game }) {
    return (
        <Link to={"../../data/Games"[0]} className="game-card">
            <img 
                className="game-card__cover"
                src=""/>
        </Link>
    )
}