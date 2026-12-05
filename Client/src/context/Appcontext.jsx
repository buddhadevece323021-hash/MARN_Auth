import axios from "axios";
import { createContext, useEffect, useState } from "react";
import { toast } from "react-toastify";

// Create Context
export const AppContext = createContext()

export const AppContextProvider = (props) => {
    // Backend URL from Vite environment variables
    const backendUrl = import.meta.env.VITE_BACKEND_URL

    // Store login status
    const [isLoggedin, setIsLoggedin] = useState(false)

    // Store logged-in user data
    const [userData, setuserData] = useState(false)

    const getAuthState = async () => {
        try {

            // Send request to authentication endpoint
            const { data } = await axios.get(backendUrl + '/api/auth/is-auth', { withCredentials: true });

            // If authenticated, update login state
            // and fetch user information
            if (data.success) {
                setIsLoggedin(true);
                await getUserData();
            }
        } catch (error) {
            toast.error(error.message)
        }
    };

    // Fetch logged-in user's data
    const getUserData = async () => {
        try {

            // Request user profile data
            const { data } = await axios.get(backendUrl + '/api/user/data', { withCredentials: true });

            if (data.success) {

                // Save user data in state
                setuserData(data.userData);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        }
    };

    // Run once when application loads
    useEffect(() => {
        getAuthState();
    }, [])

    // Values shared across the application
    const value = {
        backendUrl,
        isLoggedin, setIsLoggedin,
        userData, setuserData,
        getUserData
    }
    return (
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}