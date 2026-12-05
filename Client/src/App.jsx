import React from 'react'
import { Route,Routes } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Login from './pages/Login.jsx'
import EmailVarify from './pages/EmailVarify.jsx'
import ResetPassword from './pages/ResetPassword.jsx'
import { ToastContainer  } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const App = () => {
  
  return (
    
    <div>

       {/* Global Toast Notification Container */}
      <ToastContainer
       position='top-center'
        hideProgressBar={false}
        autoClose={3000}
        closeOnClick
        theme="colored"/>
        
        {/* Application Routes */}
      <Routes>
        <Route path='/' element = {<Home/>}/>
        <Route path='/login' element = {<Login/>}/>
        <Route path='/email-verify' element = {<EmailVarify/>}/>
        <Route path='/pass-reset' element = {<ResetPassword/>}/>
      </Routes>
    </div>
  )
}

export default App