
import { Route } from "react-router-dom";
import { Routes } from "react-router-dom";
import { Link } from "react-router-dom";
import AdminProductPage from "./admin/adminProductPage";
import AdminAddProductPage from "./admin/adminAddProductPage";
import AdminEditProductPage from "./admin/adminEditProductPage";
import AdminOrdersPage from "./admin/adminOrdersPage";


export default function AdminPage() {
    return (
        <div className="w-full h-screen flex items-center bg-accent p-3 gap-3">

            {/* Sidebar */}
            <div className="w-[230px] h-full bg-primary rounded-2xl flex flex-col shadow-xl overflow-hidden">

                {/* Logo / Header */}
                <div className="h-[90px] flex items-center justify-center border-b border-white/10">
                    <h1 className="text-white text-2xl font-bold tracking-wide">
                        I-Computers
                    </h1>
                </div>

                {/* Navigation */}
                <div className="flex flex-col gap-2 p-4">

                    <p className="text-gray-400 text-xs font-semibold uppercase tracking-widest px-3 mb-2">
                        Main Menu
                    </p>

                    <Link
                        to="/admin/orders"
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-black font-medium hover:bg-white/10 transition-all duration-200"
                    >
                        <span>📊</span>
                        Orders
                    </Link>

                    <Link
                        to="/admin/products"
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-black font-medium hover:bg-white/10 transition-all duration-200"
                    >
                        <span>📦</span>
                        Products
                    </Link>

                    <Link
                        to="/admin/users"
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-black font-medium hover:bg-white/10 transition-all duration-200"
                    >
                        <span>👥</span>
                        Users
                    </Link>

                    <Link
                        to="/admin/reviews"
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-black font-medium hover:bg-white/10 transition-all duration-200"
                    >
                        <span>⭐</span>
                        Reviews
                    </Link>
                </div>

                {/* Bottom Section */}
                <div className="mt-auto p-4 border-t border-white/10">
                    <p className="text-gray-400 text-xs text-center">
                        I-Computers Admin Panel
                    </p>
                    <p className="text-gray-500 text-xs text-center mt-1">
                        Version 1.0.0
                    </p>
                </div>

            </div>

            {/* Main Content */}
            <div className="flex-1 h-full bg-white rounded-2xl shadow-lg overflow-y-auto">

                {/* Top Header */}
                <div className="w-full h-[75px] border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 bg-white z-10">

                    <div>
                        <h2 className="text-xl font-bold text-gray-800">
                            Admin Dashboard
                        </h2>
                        <p className="text-xs text-gray-400">
                            Manage your store and operations
                        </p>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="text-right">
                            <p className="text-sm font-semibold text-gray-800">
                                Administrator
                            </p>
                            <p className="text-xs text-gray-400">
                                Store Manager
                            </p>
                        </div>

                        <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-primary font-bold">
                            A
                        </div>
                    </div>

                </div>

                {/* Page Content */}
                <div className="p-8">
                    <Routes>
                        <Route path="/orders" element={<AdminOrdersPage/>} />
                        <Route path="/products" element={<AdminProductPage />} />
                        <Route path="/addproduct" element={<AdminAddProductPage />} />
                        <Route path="/editproduct" element={<AdminEditProductPage />} />
                        <Route path="/users" element={<h1>Users dashboard</h1>} />
                        <Route path="/reviews" element={<h1>Review dashboard</h1>} />
                    </Routes>
                </div>

            </div>

        </div>
    )
}
