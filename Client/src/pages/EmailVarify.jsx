import React, { useContext, useEffect } from 'react'
import { assets } from '../assets/assets'
import { data, useNavigate } from 'react-router-dom'
import axios from 'axios';
import { AppContext } from '../context/Appcontext';
import { toast } from 'react-toastify';

const EmailVarify = () => {
  // Send cookies with every request
  axios.defaults.withCredentials = true;

  // Store references to OTP input boxes
  const inputRefs = React.useRef([]);

  // Get values and functions from Context API
  const { backendUrl, isLoggedin, getUserData, userData } = useContext(AppContext)

  // Move focus to next input box after entering a digit
  const handelInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  }

  // Move focus to previous input box when Backspace is pressed
  const handelKeyDown = (e, index) => {
    if (e.key === 'Backspace' && e.target.value === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  }

  // Handle OTP paste functionality
  const handelPaste = (e) => {
    const paste = e.clipboardData.getData('text')
    const pasteArray = paste.split('');
    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
  }

   // Handle OTP verification form submission
  const onSubmitHandler = async (e) => {
    try {
      e.preventDefault();
      // Collect OTP digits from all inputs
      const otpArray = inputRefs.current.map(e => e.value);
      // Convert array into OTP string
      const otp = otpArray.join('');
       // Send OTP to backend for verification
      const { data } = await axios.post(backendUrl + '/api/auth/verify-account', { otp })
      if (data.success) {
        toast.success(data.message);
         // Refresh user data after verification
        getUserData();
        // Redirect to home page
        navigate('/');
      } else {
        toast.error(data.message)
      }

    } catch (error) {
      toast.error(error.message)
    }
  }

// Navigation hook
  const navigate = useNavigate();

  // Redirect verified users to home page
useEffect(()=>{
isLoggedin && userData && userData.isaccountVerified && navigate('/')
},[isLoggedin,userData])

  return (
    <div className='flex items-center justify-center min-h-screen  bg-linear-to-br to-blue-300 from-purple-400'>
      
      {/* Logo */}
      <img onClick={() => navigate('/')} src={assets.logo} alt=""
        className=' absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer' />
      
      {/* OTP Verification Form */}
      <form className='bg-slate-900 p-8 rounded-lg shadow-lg w-96 text-sm ' onSubmit={onSubmitHandler}>
        
        {/* Form Heading */}
        <h1 className='text-green-300 text-2xl font-semibold text-center mb-4'> Email Verify OTP </h1>
        
        {/* Instructions */}
        <p className='text-center mb-6 text-indigo-300 '> Enter the 6-digit code sent to your email id </p>
        
        {/* OTP Input Boxes */}
        <div className=' flex justify-between mb-8 ' onPaste={handelPaste}>
          {Array(6).fill(0).map((_, index) => (
            <input type="text" maxLength='1' key={index} required autoComplete="new-password"
              inputMode="numeric" className='w-12 h-12 bg-[#333A5C] text-white text-center text-xl rounded-md ' ref={e => inputRefs.current[index] = e}
              onInput={(e) => handelInput(e, index)}
              onKeyDown={(e) => handelKeyDown(e, index)} />
          ))}
        </div>
         {/* Verify Button */}
        <button className='w-full py-3  rounded-full bg-linear-to-r from-green-500 to-green-900 text-white font-medium cursor-pointer'>Verify email</button>
      </form>

    </div>
  )
}

export default EmailVarify