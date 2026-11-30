import { Route } from "react-router-dom";
import { Routes } from "react-router-dom";
import { Link } from "react-router-dom";
export default function AdminPage() {
    return (
        <div className="w-full h-screen flex item-center bg-accent">

            <div className="w-[200px] h-full bg-accent ">
                    


                    {/* <a href="/admin/" className="w-full flex items-center justify-center bg-primary text-white font-bold text-lg">Orders</a>
                    <a href="/admin/products" className="w-full  flex items-center justify-center bg-primary text-white font-bold text-lg">Products</a>
                    <a href="/admin/users" className="w-full flex items-center justify-center bg-primary text-white font-bold text-lg">Users</a>
                    <a href="/admin/reviews" className="w-full flex items-center justify-center bg-primary text-white font-bold text-lg">Reviews</a> */}


                    <Link to="/admin/" className="w-full flex items-center justify-center bg-primary text-white font-bold text-lg">Orders</Link>
                    <Link to="/admin/products" className="w-full flex items-center justify-center bg-primary text-white font-bold text-lg">Products</Link>
                    <Link to="/admin/users" className="w-full flex items-center justify-center bg-primary text-white font-bold text-lg">Users</Link>
                    <Link to="/admin/reviews" className="w-full flex items-center justify-center bg-primary text-white font-bold text-lg">Reviews</Link>
            </div>



            <div className="w-[calc(100%-200px)] h-full bg-primary border-[10px] border-accent rounded-2xl">
                <Routes>
                    <Route path="/" element={<h1>Order Dashboard</h1>} />
                    <Route path="/products" element={<h1>Products dashobard</h1>} />
                    <Route path="/users" element={<h1>Users dashboard</h1>} />
                    <Route path="/reviews" element={<h1>Review dashboard</h1>} />
                </Routes>
            </div>

        </div>
    )
}