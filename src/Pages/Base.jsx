import React, { useContext, useEffect } from 'react'
import RestaurantFooter from '../Components/Restaurant/Footer'
import { Store } from '../Utils/Store'

function Base({ children }) {
    const { state } = useContext(Store);
    const { darkMode } = state;

    useEffect(() => {
        if (darkMode) {
            document.body.classList.add('dark');
            document.body.style.backgroundColor = '#111827';
            document.body.style.color = '#f3f4f6';
        } else {
            document.body.classList.remove('dark');
            document.body.style.backgroundColor = 'white';
            document.body.style.color = '#111827';
        }
    }, [darkMode]);

    return (
        <div className={darkMode ? 'dark' : ''}>
            {children}
            <RestaurantFooter />
        </div>
    )
}

export default Base
