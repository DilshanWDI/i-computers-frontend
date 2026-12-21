
import axios from "axios";
import { useState } from "react";
// import toast, { useToasterStore } from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useGoogleLogin } from '@react-oauth/google';
import api from "../utils/api";


export default function LoginPage() {

    // State management
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const navigate = useNavigate()

    const googlelogin = useGoogleLogin({

        onSuccess: async (response) => {

            console.log("Google Response:", response)

            try {

                const result = await api.post("/users/google-login", {
                    token: response.access_token
                })
                    localStorage.setItem("token", result.data.token)
                    toast.success("Google Login Successful")
                    if (result.data.isAdmin) {
                        navigate("/admin")
                    } else {
                        navigate("/")
                    }
               

            } catch (error) {

                console.log("Axios Error:", error)
                console.log("Error Message:", error.message)
                console.log("Backend Error:", error.response?.data)
                console.log("Status Code:", error.response?.status)

                toast.error(
                    error.response?.data?.message || "Google Login Failed"
                )
            }
        },

        onError: (error) => {
            console.log("Google OAuth Error:", error)
            toast.error("Google Authentication Failed")
        }
    })

    // Login function
    async function handleLogin(e) {

        e.preventDefault();

        console.log("Login function started!");

        // Validate inputs
        if (!email || !password) {
            setErrorMessage("Please enter email and password");
            return;
        }

        setLoading(true);
        setErrorMessage("");

        try {

            console.log("Sending request to backend...");
            console.log("Email:", email);

            const response = await axios.post(
                import.meta.env.VITE_API_URL + "/users/login",
                {
                    email: email,
                    password: password
                }
            );

            console.log("Login Success:", response.data);

            // Save token if backend returns one
            if (response.data.token) {
                localStorage.setItem(
                    "token",
                    response.data.token
                );
            }
            if (response.data.isAdmin) {
                navigate("/admin")
            } else {
                navigate("/")
            }



        } catch (error) {

            console.log("Login Failed!");

            console.error("Error:", error);

            if (error.response) {

                // console.log("Status:", error.response.status);

                // console.log("Response:", error.response.data);

                // setErrorMessage(
                //     error.response.data.message || "Login failed"
                // );

                toast.error(error.response.data.message)

            } else {

                setErrorMessage(
                    "Cannot connect to server. Please try again."
                );

            }

        } finally {

            setLoading(false);

        }
    }

    return (

        <div className="w-full min-h-screen flex items-center justify-center bg-[url('/loginbg.jpg')] bg-cover bg-center bg-no-repeat relative">

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Main Container */}
            <div className="relative z-10 w-[90%] max-w-6xl min-h-[600px] flex overflow-hidden rounded-3xl shadow-2xl border border-white/20 backdrop-blur-md">

                {/* Left Section */}
                <div className="hidden md:flex w-1/2 flex-col justify-center p-14 bg-black/30 text-white">

                    <h1 className="text-5xl font-extrabold mb-6 leading-tight">
                        Welcome <br />
                        <span className="text-green-400">
                            Back!
                        </span>
                    </h1>

                    <p className="text-gray-200 text-lg leading-relaxed mb-8">
                        Sign in to your account and explore an amazing experience.
                        We are happy to have you back.
                    </p>

                    <div className="w-20 h-1 bg-green-400 rounded-full"></div>

                    <p className="mt-8 text-gray-300 text-sm">
                        Your journey starts here.
                    </p>

                </div>

                {/* Right Section */}
                <div className="w-full md:w-1/2 flex items-center justify-center bg-white/10 backdrop-blur-xl p-8 md:p-12">

                    <div className="w-full max-w-md">

                        {/* Heading */}
                        <div className="text-center mb-10">

                            <h1 className="text-4xl font-bold text-white mb-3">
                                Login
                            </h1>

                            <p className="text-gray-200">
                                Welcome back! Please enter your details.
                            </p>

                        </div>

                        {/* Login Form */}
                        <form
                            className="space-y-6"
                            onSubmit={handleLogin}
                        >

                            {/* Email */}
                            <div>

                                <label
                                    className="block text-white font-semibold text-sm mb-2"
                                    htmlFor="email"
                                >
                                    Email Address
                                </label>

                                <input
                                    id="email"
                                    name="email"
                                    onChange={(e) => setEmail(e.target.value)}
                                    value={email}
                                    type="email"
                                    placeholder="Enter your email"
                                    required
                                    className="w-full px-5 py-3.5 rounded-xl bg-white/15 border border-white/30 text-white placeholder-gray-300 outline-none transition duration-300 focus:border-green-400 focus:ring-2 focus:ring-green-400/30"
                                />

                            </div>

                            {/* Password */}
                            <div>

                                <div className="flex justify-between mb-2">

                                    <label
                                        className="text-white font-semibold text-sm"
                                        htmlFor="password"
                                    >
                                        Password
                                    </label>

                                    <a
                                        href="/forgot-password"
                                        className="text-green-300 text-sm hover:text-green-400 transition"
                                    >
                                        Forgot password?
                                    </a>

                                </div>

                                <input
                                    id="password"
                                    name="password"
                                    onChange={(e) => setPassword(e.target.value)}
                                    value={password}
                                    type="password"
                                    placeholder="Enter your password"
                                    required
                                    className="w-full px-5 py-3.5 rounded-xl bg-white/15 border border-white/30 text-white placeholder-gray-300 outline-none transition duration-300 focus:border-green-400 focus:ring-2 focus:ring-green-400/30"
                                />

                            </div>

                            {/* Remember me */}
                            <div className="flex items-center gap-2">

                                <input
                                    type="checkbox"
                                    id="remember"
                                    className="accent-green-500 w-4 h-4"
                                />

                                <label
                                    htmlFor="remember"
                                    className="text-gray-200 text-sm"
                                >
                                    Remember me
                                </label>

                            </div>

                            {/* Error Message */}
                            {errorMessage && (

                                <div className="bg-red-500/20 border border-red-400/40 rounded-xl p-3">

                                    <p className="text-red-200 text-sm text-center">
                                        {errorMessage}
                                    </p>

                                </div>

                            )}

                            {/* Login Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3.5 rounded-xl bg-green-600 text-white font-bold text-lg shadow-lg shadow-green-900/30 hover:bg-green-500 hover:scale-[1.02] active:scale-95 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >

                                {loading ? "Signing In..." : "Sign In"}

                            </button>
                            <button onClick={googlelogin} className="w-full py-3.5 rounded-xl bg-red-600 text-white font-bold text-lg shadow-lg shadow-green-900/30 hover:bg-red-500 hover:scale-[1.02] " >Sign in With Google</button>

                            {/* Register */}
                            <div className="text-center pt-3">

                                <p className="text-gray-200 text-sm">

                                    Don't have an account?

                                    <a
                                        href="/register"
                                        className="text-green-300 font-bold ml-2 hover:text-green-400 transition"
                                    >
                                        Register
                                    </a>

                                </p>

                            </div>

                        </form>

                    </div>

                </div>

            </div>

            {/* Footer */}
            <div className="absolute bottom-4 text-white/60 text-xs z-10">
                © 2026 All Rights Reserved.
            </div>

        </div>

    );
}
