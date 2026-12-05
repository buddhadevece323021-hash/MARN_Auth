import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/Appcontext';
import { toast } from 'react-toastify';
import axios from 'axios';

const Navebar = () => {
  //Hook for programmatic navigation
  const navigate = useNavigate();

  // Getting user-related data and functions from Context API
  const { userData, backendUrl, setuserData, setIsLoggedin } = useContext(AppContext);

  // Send email verification OTP
  const sendVerificationOtp = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(backendUrl + '/api/auth/send-verify-otp')
      if (data.success) {
        navigate('/email-verify');
        toast.success(data.message)
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  }

  // Logout user
  const logout = async () => {
    try {
      axios.defaults.withCredentials = true;
      const { data } = await axios.post(backendUrl + '/api/auth/logout');

      // Update authentication state after successful logout
      data.success && setIsLoggedin(false);
      data.success && setuserData(false);
      navigate('/');

      // Show success or error toast dynamically
      toast[data.success ? "success" : "error"](data.message);
    } catch (error) {
      toast.error(error.message);
    }
  }

  // Create initials from user's name
  // Example: "Buddhadev Das" => "BD"
  const nameParts = userData?.name?.split(" ") || [];
  const firstLetter = nameParts[0]?.[0] || '';
  const lastLetter = nameParts[nameParts.length - 1]?.[0] || '';
  const initials = (firstLetter + lastLetter).toUpperCase();

  return (
    <div className='w-full flex justify-between items-center p-4 sm:p-6 sm:px-24 absolute top-0'>

      {/* Website Logo */}
      <img src={assets.horse_egg_logo} alt="" className='w-28 sm:w-32' />

      {userData ?
        // User Profile Circle
        (<div className='w-8 h-8 flex justify-center items-center bg-black rounded-full text-white relative group cursor-pointer'>

          {/* Display User Initials */}
          {initials}

          {/* Dropdown Menu */}
          <div className=' absolute hidden group-hover:block top-0 right-0 z-10 text-black    pt-10'>
            <ul className=' list-none m-0 p-2 rounded-xl bg-purple-200 text-sm '>

              {/* Show Verify Email option only if account is not verified */}
              {!userData.isaccountVerified && <li onClick={sendVerificationOtp} className='py-1 px-2 hover:bg-gray-200 border-b border-gray-400 cursor-pointer'>Verify Email</li>}

              {/* Logout Option */}
              <li onClick={logout} className='py-1 px-2 hover:bg-gray-300 cursor-pointer pr-10 '>Logout</li>

            </ul>
          </div>
        </div>) : 

          // Login Button (shown when user is not logged in)
         (<button onClick={() => navigate('/login')} className='flex items-center gap-2 border border-gray-500 rounded-full px-6 py-2 text-gray-800 hover:bg-blue-300 cursor-pointer transition-all '> Login <img src={assets.arrow_icon} alt="" /></button>)
      }


    </div>
  )
}

export default Navebar