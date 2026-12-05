import React from 'react'
import Navebar from '../components/Navebar'
import Heder from '../components/Heder'

const Home = () => {
    return (
        <div className='flex flex-col items-center justify-center min-h-screen  bg-linear-to-br  from-purple-800 to-blue-200'>
            <Navebar/> 
            <Heder/>
        </div>
    )
}

export default Home