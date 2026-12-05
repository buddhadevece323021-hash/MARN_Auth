import express from 'express';
import { isAuthenticated, login, logout, register, resetPassword, sendResetOtp, sendVerifyOtp, verifyemail } from '../controler/authControler.js';
import userAuth from '../middleware/userAuth.js';

const authRouter = express.Router();

authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.post('/logout', logout);
authRouter.post('/send-verify-otp', userAuth,sendVerifyOtp);
authRouter.post('/verify-account', userAuth,verifyemail);
authRouter.get('/is-auth', userAuth,isAuthenticated);
authRouter.post('/send-reset-Otp', sendResetOtp);
authRouter.post('/reset-pass', resetPassword);

export default authRouter;

