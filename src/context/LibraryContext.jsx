import { createContext, useContext } from "react";
import useLocalStorage from '../hooks/useLocalStorage'

const LibraryContext = createContext(null)

export function LibraryProvider({ children }) {
    const [played, setPlayed] = useLocalStorage('played', [])
    const [wishlist, setWishlist] = useLocalStorage('wishlist', [])

    return (
        <LibraryContext.Provider value={{ played, setPlayed, wishlist, setWishlist }}>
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
