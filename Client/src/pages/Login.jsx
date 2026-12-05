import { useContext, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/Appcontext'
import axios from 'axios'
import { toast } from 'react-toastify'

const Login = () => {
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate()
    const { backendUrl, setIsLoggedin, getUserData } = useContext(AppContext)

    const [state, setState] = useState('Login')
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")


    const onSubmitHandler = async (e) => {
        try {
            e.preventDefault();
            axios.defaults.withCredentials = true

            if (state === 'Sign Up') {
                const { data } = await axios.post(backendUrl + '/api/auth/register', { name, email, password })

                if (data.success) {
                    toast.success(data.message); 
                    setIsLoggedin(true)
                    await getUserData()
                    navigate('/')
                } else {
                    toast.error(data.message)
                }
            } else {
                const { data } = await axios.post(backendUrl + '/api/auth/login', { email, password })

                if (data.success) {
                    toast.success(data.message); 
                    setIsLoggedin(true)
                    await getUserData()
                    navigate('/')
                } else {
                    toast.error(data.message)
                }
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message)
        }
    }

    return (
    
        <div className='flex animate-fade-up transition-all items-center justify-center min-h-screen px-6 sm:px-0 bg-linear-to-br from-blue-200 to-purple-400'>
    
            <img onClick={() => navigate('/')} src={assets.logo} alt=""
                className=' absolute left-5 sm:left-20 top-5 w-28 sm:w-32 cursor-pointer' />

            <div className='  bg-slate-900 rounded-lg shadow-lg w-full sm:w-96 text-indigo-300 text-sm p-10'>

                <h2 className='text-3xl font-semibold text-white text-center mb-3'>
                    {state === 'Sign Up' ? 'Create Account' : 'Login'}
                </h2>
                <p className='text-center text-small mb-6'>
                    {state === 'Sign Up' ? 'Create Your Account' : 'Login to Your Account'}
                </p>

                <form onSubmit={onSubmitHandler}   >
                    {state === "Sign Up" &&
                        (<div className='mb-4  flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
                            <img src={assets.person_icon} alt="" />
                            <input
                                onChange={e => setName(e.target.value)}
                                value={name}
                                className='bg-transparent autofill:bg-transparent outline-none text-white  flex-1 min-w-0'
                                type="text"
                                placeholder="Full Name" required
                            />
                        </div>)}

                    <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
                        <img src={assets.mail_icon} alt="" />
                        <input
                            onChange={e => setEmail(e.target.value)}
                            value={email}
                            className='bg-transparent autofill:bg-transparent outline-none text-white flex-1 min-w-0'
                            type="email"
                            placeholder="Email id" required
                        />
                    </div>

                    <div className='mb-4 flex items-center gap-3 w-full px-5 py-2.5 rounded-full bg-[#333A5C]'>
                        
                        <img src={assets.lock_icon} alt="" />
                        <input
                            onChange={e => setPassword(e.target.value)}
                            value={password}
                            className='bg-transparent outline-none text-white  flex-1 min-w-0'
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Password"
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

                    <p onClick={() => navigate('/pass-reset')} className='mb-4 text-indigo-500 cursor-pointer'> Forgot Password </p>

                    <button className='w-full py-2.5 rounded-full bg-linear-to-r from-indigo-500 to-indigo-900 text-white font-medium cursor-pointer'> {state} </button>
                </form>

                {state === 'Sign Up' ? (<p className='text-gray-400 text-center text-xs mt-4'> Already have an Account?{' '}

                    <span onClick={() => setState("Login")} className='text-blue-400 cursor-pointer underline'>Login Here</span>

                </p>) : (<p className='text-gray-400 text-center text-xs mt-4'>Don't have an Account?{' '}
                    <span onClick={() => setState("Sign Up")} className='text-blue-400 cursor-pointer underline'>Sign Up</span>
                </p>)}


            </div>
        </div>
    )
}

export default Login