
import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function RegisterPage() {

    // State management
    const [email, setEmail] = useState("");
    const [firstname, setFirstname] = useState("");
    const [lastname, setLastname] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setconfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

    const navigate = useNavigate();

    // Registration function
    async function handleRegister(e) {

        e.preventDefault();

        // Validate passwords
        if (password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        // Validate inputs
        if (!email || !password || !firstname || !lastname) {
            setErrorMessage("Please fill in all required fields");
            return;
        }

        setLoading(true);
        setErrorMessage("");

        try {

            console.log("Sending request to backend...");
            console.log("Email:", email);

            await axios.post(
                import.meta.env.VITE_API_URL + "/users/",
                {
                    email: email,
                    password: password,
                    firstname: firstname,
                    lastname: lastname
                }
            );

            toast.success("Registered successfully");
            navigate("/login");

        } catch (error) {

            console.log("Registration Failed!");
            console.error("Error:", error);

            if (error.response) {

                toast.error(
                    error.response.data?.message ||
                    "Registration failed. Please try again."
                );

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
                        Create your account and explore an amazing experience.
                        We are happy to have you with us.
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
                                Register
                            </h1>

                            <p className="text-gray-200">
                                Create your account. Enter your details.
                            </p>

                        </div>

                        {/* Registration Form */}
                        <form
                            className="space-y-6"
                            onSubmit={handleRegister}
                        >

                            {/* First Name */}
                            <div>

                                <label
                                    className="block text-white font-semibold text-sm mb-2"
                                    htmlFor="firstname"
                                >
                                    First Name
                                </label>

                                <input
                                    id="firstname"
                                    name="firstname"
                                    onChange={(e) => setFirstname(e.target.value)}
                                    value={firstname}
                                    type="text"
                                    placeholder="Enter your first name"
                                    required
                                    className="w-full px-5 py-3.5 rounded-xl bg-white/15 border border-white/30 text-white placeholder-gray-300 outline-none transition duration-300 focus:border-green-400 focus:ring-2 focus:ring-green-400/30"
                                />

                            </div>

                            {/* Last Name */}
                            <div>

                                <label
                                    className="block text-white font-semibold text-sm mb-2"
                                    htmlFor="lastname"
                                >
                                    Last Name
                                </label>

                                <input
                                    id="lastname"
                                    name="lastname"
                                    onChange={(e) => setLastname(e.target.value)}
                                    value={lastname}
                                    type="text"
                                    placeholder="Enter your last name"
                                    required
                                    className="w-full px-5 py-3.5 rounded-xl bg-white/15 border border-white/30 text-white placeholder-gray-300 outline-none transition duration-300 focus:border-green-400 focus:ring-2 focus:ring-green-400/30"
                                />

                            </div>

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

                                <label
                                    className="block text-white font-semibold text-sm mb-2"
                                    htmlFor="password"
                                >
                                    Password
                                </label>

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

                            {/* Confirm Password */}
                            <div>

                                <label
                                    className="block text-white font-semibold text-sm mb-2"
                                    htmlFor="confirmPassword"
                                >
                                    Confirm Password
                                </label>

                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    onChange={(e) => setconfirmPassword(e.target.value)}
                                    value={confirmPassword}
                                    type="password"
                                    placeholder="Confirm your password"
                                    required
                                    className="w-full px-5 py-3.5 rounded-xl bg-white/15 border border-white/30 text-white placeholder-gray-300 outline-none transition duration-300 focus:border-green-400 focus:ring-2 focus:ring-green-400/30"
                                />

                            </div>

                            {/* Error Message */}
                            {errorMessage && (

                                <div className="bg-red-500/20 border border-red-400/40 rounded-xl p-3">

                                    <p className="text-red-200 text-sm text-center">
                                        {errorMessage}
                                    </p>

                                </div>

                            )}

                            {/* Register Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3.5 rounded-xl bg-green-600 text-white font-bold text-lg shadow-lg shadow-green-900/30 hover:bg-green-500 hover:scale-[1.02] active:scale-95 transition duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >

                                {loading ? "Signing Up..." : "Sign Up"}

                            </button>

                            {/* Login Link */}
                            <div className="text-center pt-3">

                                <p className="text-gray-200 text-sm">
                                    Already have an account?

                                    <a
                                        href="/login"
                                        className="text-green-300 font-bold ml-2 hover:text-green-400 transition"
                                    >
                                        Login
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
