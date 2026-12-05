import React from 'react'
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom'
import { useContext, useState, useEffect } from 'react'
import { AppContext } from '../context/Appcontext';
import axios from 'axios';
import { toast } from 'react-toastify';

const ResetPassword = () => {
  axios.defaults.withCredentials = true;
  const { backendUrl } = useContext(AppContext)
  const [showPassword, setShowPassword] = useState(false);
  const [showLogin, setShowLogin] = useState(false)

  const [isEmailSent, setIsEmailSent] = useState(
    sessionStorage.getItem('resetEmailSent') === 'true'
  );
  const [isOtpSubmited, setIsOtpSubmited] = useState(
    sessionStorage.getItem('resetOtpSubmitted') === 'true'
  );

  const [email, setEmail] = useState(
    sessionStorage.getItem('resetEmail') || ''
  );
  const [otp, setOtp] = useState(
    sessionStorage.getItem('resetOtp') || ''
  );
  const [newPassword, setNewPassword] = useState('');

  const navigate = useNavigate();

  const inputRefs = React.useRef([]);
  const handelInput = (e, index) => {
    if (e.target.value.length > 0 && index < inputRefs.current.length - 1) {
      inputRefs.current[index + 1].focus();
    }
  }
  const handelKeyDown = (e, index) => {
    if (e.key === 'Backspace' && e.target.value === "" && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  }
  const handelPaste = (e) => {
    const paste = e.clipboardData.getData('text')
    const pasteArray = paste.split('');
    pasteArray.forEach((char, index) => {
      if (inputRefs.current[index]) {
        inputRefs.current[index].value = char;
      }
    });
  }


  const onSubmitEmail = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(backendUrl + '/api/auth/send-reset-Otp', { email })
      if (data.success) {
        toast.success(data.message);

        setIsEmailSent(true);

        sessionStorage.setItem('resetEmailSent', 'true');
        sessionStorage.setItem('resetEmail', email);
      } else { toast.error(data.message) }
    } catch (error) {
      toast.error(error.message);
    }
  }
  const onSubmitOtp = (e) => {
    e.preventDefault();

    const otpArray = inputRefs.current.map(input => input?.value || '');
    const enteredOtp = otpArray.join('');

    if (enteredOtp.length !== 6) {
      toast.error('Please enter the complete 6-digit OTP');
      return;
    }

    setOtp(enteredOtp);
    setIsOtpSubmited(true);

    sessionStorage.setItem('resetOtp', enteredOtp);
    sessionStorage.setItem('resetOtpSubmitted', 'true');
  };
  const onSubmitNewPassword = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post(backendUrl + '/api/auth/reset-pass', { email, otp, newPassword });
      if (data.success) {
        toast.success(data.message);

        sessionStorage.removeItem('resetEmailSent');
        sessionStorage.removeItem('resetOtpSubmitted');
        sessionStorage.removeItem('resetEmail');
        sessionStorage.removeItem('resetOtp');

        navigate('/login');
      } else { toast.error(data.message) }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    const savedOtp = sessionStorage.getItem('resetOtp');

    if (savedOtp && inputRefs.current.length === 6) {
      savedOtp.split('').forEach((char, index) => {
        if (inputRefs.current[index]) {
          inputRefs.current[index].value = char;
        }
      });
    }
  }, [isEmailSent]);


  return (
    <div className='flex animate-fade-up items-center justify-center min-h-screen  bg-linear-to-br to-blue-300 from-purple-400'>
      <img onClick={() => navigate('/')} src={assets.logo} alt=""
        className=' absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer' />

      {/*----------------------- Email input form  ------------------*/}

      {!isEmailSent &&
        <form onSubmit={onSubmitEmail} className='bg-slate-900 pt-2 p-8 rounded-lg border border-white/30 animate-fade-up transition-all shadow-lg w-96 text-sm '>

          <div className='p-2 flex flex-row-reverse '>
            <button onClick={() => {
              sessionStorage.removeItem('resetEmailSent');
              sessionStorage.removeItem('resetOtpSubmitted');
              sessionStorage.removeItem('resetEmail');
              sessionStorage.removeItem('resetOtp');
              setShowLogin(true);
              navigate('/');
            }} className="  rounded-full active:scale-90 p-2 transition-all hover:bg-white/10">
              <img src={assets.cross_icon} alt="cross icon" />
            </button>
          </div>

          <h1 className='text-green-300 text-2xl font-semibold text-center mb-4'> Reset Password </h1>
          <p className='text-center mb-6 text-indigo-300 '> Enter Your Register Email </p>

          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full  bg-[#333A5C] '>
            <img src={assets.mail_icon} alt="" className='w-4 h-4' />
            <input
              type="email"
              placeholder='Enter Email'
              className='bg-transparent autofill:bg-transparent outline-none text-white flex-1 min-w-0'
              value={email}
              onChange={e => setEmail(e.target.value)}
              required />
          </div>

          <button className='w-full py-3  rounded-full bg-linear-to-r from-green-500 to-green-900 text-white font-medium cursor-pointer'> Submit </button>
        </form>
      }

      {/*----------------------- OTP input form  ------------------*/}

      {!isOtpSubmited && isEmailSent &&
        < form onSubmit={onSubmitOtp} className='bg-slate-900 pt-2 p-8 rounded-lg border border-white/30  shadow-lg w-96 text-sm '>

          <div className='p-2 flex flex-row-reverse '>
            <button onClick={() => {
              sessionStorage.removeItem('resetEmailSent');
              sessionStorage.removeItem('resetOtpSubmitted');
              sessionStorage.removeItem('resetEmail');
              sessionStorage.removeItem('resetOtp');
              setShowLogin(true);
              navigate('/');
            }} className="  rounded-full active:scale-90 p-2 transition-all hover:bg-white/10">
              <img src={assets.cross_icon} alt="cross icon" />
            </button>
          </div>

          <h1 className='text-green-300 text-2xl font-semibold text-center mb-4'> Reset Password OTP </h1>
          <p className='text-center mb-6 text-indigo-300 '> Enter the 6-digit code sent to your email id </p>
          <div className=' flex justify-between mb-8 ' onPaste={handelPaste}>
            {Array(6).fill(0).map((_, index) => (
              <input type="text" maxLength='1' key={index} required autoComplete="new-password"
                inputMode="numeric" className='w-12 h-12 bg-[#333A5C] text-white text-center text-xl rounded-md ' ref={e => inputRefs.current[index] = e}
                onInput={(e) => handelInput(e, index)}
                onKeyDown={(e) => handelKeyDown(e, index)} />
            ))}
          </div>
          <button className='w-full py-2.5  rounded-full bg-linear-to-r from-green-500 to-green-900 text-white font-medium cursor-pointer'>Verify OTP</button>
        </form>
      }

      {/*----------------------- Enter New Password form  ------------------*/}

      {isOtpSubmited && isEmailSent &&
        <form onSubmit={onSubmitNewPassword} className='bg-slate-900 pt-2 p-8 rounded-lg border border-white/30  shadow-lg w-96 text-sm '>

          <div className='p-2 flex flex-row-reverse '>
            <button onClick={() => {
              sessionStorage.removeItem('resetEmailSent');
              sessionStorage.removeItem('resetOtpSubmitted');
              sessionStorage.removeItem('resetEmail');
              sessionStorage.removeItem('resetOtp');
              setShowLogin(true);
              navigate('/');
            }} className="  rounded-full active:scale-90 p-2 transition-all hover:bg-white/10">
              <img src={assets.cross_icon} alt="cross icon" />
            </button>
          </div>

          <h1 className='text-green-300 text-2xl font-semibold text-center mb-4'> New Password </h1>
          <p className='text-center mb-6 text-indigo-300 '> Enter Your New Password </p>

          <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full  bg-[#333A5C] '>
            <img src={assets.lock_icon} alt="" className='w-4 h-4' />
            <input
              onChange={e => setNewPassword(e.target.value)}
              value={newPassword}
              className='bg-transparent outline-none text-white  flex-1 min-w-0'
              type={showPassword ? 'text' : 'password'}
              placeholder="New Password"
              required
            />
            <button
              type='button'
              onClick={() => setShowPassword(!showPassword)}
              className='text-gray-300 hover:text-white cursor-pointer text-sm'
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>

          <button className='w-full py-3  rounded-full bg-linear-to-r from-green-500 to-green-900 text-white font-medium cursor-pointer'> Submit </button>
        </form>
      }

    </div >

  )
}

export default ResetPassword