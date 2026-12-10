import { createContext, useContext } from "react";
import useLocalStorage from '../hooks/useLocalStorage'

const LibraryContext = createContext(null)

export function LibraryProvider({ children }) {
    const [played, setPlayed] = useLocalStorage('played', [])
    const [wishlist, setWishlist] = useLocalStorage('wishlist', [])

    const togglePlayed = (gameId) => {
        setPlayed(prev => 
            prev.includes(gameId)
            ? prev.filter(id => id !== gameId) 
            : [...prev, gameId]
        )
    }

    const toggleWishlist = (gameId) => {
        setWishlist(prev =Wishlist> 
            prev.includes(gameId)
            ? prev.filter(id => id !== gameId) 
            : [...prev, gameId]
        )
    }

    return (
        <LibraryContext.Provider value={{ 
            played, 
            setPlayed, 
            wishlist, 
            setWishlist,
            togglePlayed,
            toggleWishlist }}>
            {children}
        </LibraryContext.Provider>
    )
}

export function useLibrary() {
    const context = useContext(LibraryContext)
    if (!context) {
        throw new Error('useLibrary должен вызываться внутри LibraryProvider')
    }
    return context
}
