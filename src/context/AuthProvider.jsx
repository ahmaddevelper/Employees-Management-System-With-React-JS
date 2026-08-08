import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorage, setLocalStorage } from '../utils/LocalStorage'
export const DataContext = createContext()
const AuthProvider = ({ children }) => {
    setLocalStorage()
    const [UserDate, setUserDate] = useState()
    useEffect(() => {
        const { employees} = getLocalStorage()
        setUserDate(employees)
        
    }, [])
    




    return (
        <div>
            <DataContext.Provider value={[UserDate,setUserDate]}>
                {children}
            </DataContext.Provider>
        </div>
    )
}

export default AuthProvider