
import { Link } from "react-router-dom";
import { FaHome, FaArrowLeft } from "react-icons/fa";
import { MdOutlineErrorOutline } from "react-icons/md";

export default function NotFound() {
    return (
        <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-100 via-sky-50 to-indigo-100 px-4">

            <div className="text-center max-w-xl">

                {/* Error Icon */}
                <div className="flex justify-center mb-5">
                    <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-blue-600 via-sky-500 to-indigo-500 flex items-center justify-center shadow-xl shadow-blue-300">
                        <MdOutlineErrorOutline className="text-white text-6xl" />
                    </div>
                </div>

                {/* 404 */}
                <h1 className="text-8xl md:text-[150px] font-black bg-gradient-to-r from-blue-700 via-sky-500 to-indigo-600 bg-clip-text text-transparent leading-tight">
                    404
                </h1>

                {/* Title */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">
                    Oops! Page Not Found
                </h2>

                <p className="text-gray-500 mt-4 text-base md:text-lg">
                    Looks like you've lost your way!
                    The page you are looking for doesn't exist.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">

                    <Link
                        to="/"
                        className="flex items-center justify-center gap-2 px-7 py-3 rounded-xl text-white font-semibold bg-gradient-to-r from-blue-700 to-sky-500 shadow-lg shadow-blue-200 hover:scale-105 transition duration-300"
                    >
                        <FaHome />
                        Back To Home
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="flex items-center justify-center gap-2 px-7 py-3 rounded-xl text-blue-700 font-semibold bg-white border border-blue-200 hover:bg-blue-50 transition duration-300"
                    >
                        <FaArrowLeft />
                        Go Back
                    </button>

                </div>

                <p className="text-gray-400 text-sm mt-12">
                    Error Code: 404 | Page Not Found
                </p>

            </div>
        </div>
    );
}
