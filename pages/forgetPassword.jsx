
import { useState } from "react"
import toast from "react-hot-toast"
import { useNavigate } from "react-router-dom"
import api from "../utils/api"

export default function ForgetPassword() {

    const [isEmailSent, setIsEmailSent] = useState(false)
    const [email, setEmail] = useState("")
    const [otp, setOtp] = useState("")
    const [newPassword, setNewPassword] = useState("")
    const [coanfirmPassword, setConfirmPassword] = useState("")
    const navigate = useNavigate()

    function sendEmail() {
        api.post("/users/send-otp", {
            email: email
        }).then(() => {
            setIsEmailSent(true)
            toast.success("OTP sent to Your Email")
        }).catch((error) => {
            toast.error(error?.response?.data?.message || "Failed to send OTP")
        })
    }

    async function resetPassword() {
        if (newPassword !== coanfirmPassword) {
            toast.error("Password do not match")
            return
        }

        try {
            await api.post("/users/verify-otp", {
                email: email,
                otp: otp,
                newPassword: newPassword
            })

            toast.success("Password reset Successfully")
            navigate("/login")

        } catch (error) {
            toast.error(error?.response?.data?.message || "Password reset failed")
        }
    }

    return (
        <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 py-10">

            <div className="w-full max-w-md">

                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">

                    {/* Header */}
                    <div className="px-8 pt-10 pb-8 text-center">

                        <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-indigo-100 flex items-center justify-center">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth={1.7}
                                stroke="currentColor"
                                className="w-8 h-8 text-indigo-600"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M16.5 10.5V6.75a4.5 4.5 0 0 0-9 0v3.75m-.75 0h10.5A2.25 2.25 0 0 1 19.5 12.75v6A2.25 2.25 0 0 1 17.25 21h-10.5A2.25 2.25 0 0 1 4.5 18.75v-6A2.25 2.25 0 0 1 6.75 10.5Z"
                                />
                            </svg>
                        </div>

                        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
                            Forgot Password?
                        </h2>

                        <p className="text-sm text-slate-500 mt-3 leading-6">
                            {!isEmailSent
                                ? "Don't worry! Enter your registered email address and we'll send you an OTP to reset your password."
                                : "Enter the OTP sent to your email and create your new password."
                            }
                        </p>

                    </div>

                    {/* Form */}
                    <div className="px-8 pb-10">

                        {!isEmailSent && (
                            <div className="space-y-5">

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Email Address
                                    </label>

                                    <input
                                        type="email"
                                        placeholder="Enter your email address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 placeholder:text-slate-400"
                                    />
                                </div>

                                <button
                                    onClick={sendEmail}
                                    className="w-full h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-semibold shadow-lg shadow-indigo-200 transition-all duration-200"
                                >
                                    Send OTP
                                </button>

                            </div>
                        )}

                        {isEmailSent && (
                            <div className="space-y-5">

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Verification OTP
                                    </label>

                                    <input
                                        type="text"
                                        placeholder="Enter your OTP"
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 placeholder:text-slate-400"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        New Password
                                    </label>

                                    <input
                                        type="password"
                                        placeholder="Enter new password"
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 placeholder:text-slate-400"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-slate-700 mb-2">
                                        Confirm Password
                                    </label>

                                    <input
                                        type="password"
                                        placeholder="Confirm new password"
                                        value={coanfirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-slate-50 text-slate-800 outline-none transition-all duration-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 placeholder:text-slate-400"
                                    />
                                </div>

                                <button
                                    onClick={resetPassword}
                                    className="w-full h-12 rounded-xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98] text-white font-semibold shadow-lg shadow-indigo-200 transition-all duration-200"
                                >
                                    Reset Password
                                </button>

                            </div>
                        )}

                        <div className="mt-7 text-center">
                            <button
                                onClick={() => navigate("/login")}
                                className="text-sm font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
                            >
                                ← Back to Login
                            </button>
                        </div>

                    </div>

                </div>

                <p className="text-center text-xs text-slate-400 mt-6">
                    Secure Password Recovery
                </p>

            </div>

        </div>
    )
}