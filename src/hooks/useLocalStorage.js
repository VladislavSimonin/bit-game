import { useState, useEffect } from "react"

export default function useLocalStorage(key, initialValue) {
    const [value, setValue] = useState(() => {
        try {
            const saved = localStorage.getItem(key)
            if (saved) {
                return JSON.parse(saved)
            }
            return initialValue
        } catch {
            return initialValue
        }
    
})


useEffect(() => {
    localStorage.setItem(key, JSON.stringify(value))
}, [key, value])

return [value, setValue]
}


