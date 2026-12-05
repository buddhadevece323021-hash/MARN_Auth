import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import App from '../App'
import { AppContext } from '../context/Appcontext'

const Heder = () => {
  // Get user data from Context API
  const { userData } = useContext(AppContext);

  // Extract first name from full name
  //Example: "Buddhadev Das" => "Buddhadev"
  const nameParts = userData?.name?.split(" ") || [];
  const firstName = nameParts[0] || '';

  return (
    <div className='flex flex-col items-center mt-20 px-4 text-center text-gray-800'>

      {/* User Profile Image */}
      <img src={assets.header_img} alt="" className='w-36 h-36 rounded-full mb-6' />

      {/* Greeting Message */}
      <h1 className='flex items-center gap-2 text-xl sm:text-3xl font-medium mb-2'>Hey {userData ? firstName : 'Developer'}!
        <img className='w-8 aspect-square' src={assets.hand_wave} alt="" />
      </h1>

      {/* Main Heading */}
      <h2 className='text-3xl sm:text-5xl font-semibold mb-4'>Welcome to our App
      </h2>
      {/* Short Description */}
      <p className='mb-8 max-w-md'>Let's start with a quick product tour and wewill have you up and running in no time!
      </p>

      {/* Get Started Button */}
      <button className='border border-gray-500 rounded-full px-8 py-2.5 hover:bg-green-300 cursor-pointer transition-all'>Get started
      </button>

    </div>
  )
}

export default Heder