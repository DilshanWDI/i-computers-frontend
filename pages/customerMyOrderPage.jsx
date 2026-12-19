
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";

import toast from "react-hot-toast";
import LoadingAnimation from "../components/loadingAnimation";

import getFormattedPrice from "../utils/priceformat";
import { FaEye } from "react-icons/fa6";
import OrderDetailsModal from "../components/orderDetailsModal.jsx";
import CustomerOrderDetailsModal from "../components/customerOrderDetailsModal.jsx";








export default function customerOrderpage() {

    const [orders, setOrders] = useState([]);
    const [pagesize, setPagesize] = useState(10)
    const [currentpage, setCurrentPage] = useState(1)
    const[totalPages,setTotalPage]=useState(1)
    const[totalOrders,setTotalOrders]=useState(0)

    const [isordersAreLoaded, setIsOrdersAreLoaded] = useState(false);



    useEffect(

        () => {
            //backend api

            if (!isordersAreLoaded) {

                const token = localStorage.getItem("token");
                if (token == null) {
                    toast.error("You are not logged in");
                    window.location.href = "/login";
                    return;
                }

                axios.get(import.meta.env.VITE_API_URL + "/orders/" + pagesize + "/" + currentpage, {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                })
                    .then((response) => {
                        setOrders(response.data.orders);
                        setTotalPage(response.data.totalPages)
                        setTotalOrders(response.data.total)
                        setIsOrdersAreLoaded(true);
                    })
                    .catch((error) => {
                        console.error("Error fetching products:", error);
                    });

            }


        }, [pagesize, currentpage,isordersAreLoaded]

    )





    return (
        <div className="w-full min-h-screen bg-primary text-black p-6 z-100">
<span className="mb-2">total Orders: <span>{totalOrders}</span></span>

            <div className="w-full overflow-x-auto rounded-xl shadow-xl border border-gray-200">
                {
                    isordersAreLoaded ?

                        <table className="min-w-[1600px] text-sm text-left text-gray-700">
                            <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white uppercase text-xs tracking-wider">
                                <tr>

                                    <th className="px-5 py-4">Order ID</th>
                                    <th className="px-5 py-4">Email</th>
                                    <th className="px-5 py-4">first Name</th>
                                    <th className="px-5 py-4">Last Name</th>
                                    <th className="px-5 py-4">Phone</th>
                                    <th className="px-5 py-4">Date</th>
                                    <th className="px-5 py-4">total</th>
                                    <th className="px-5 py-4">status</th>
                                    <th className="px-5 py-4">Actions</th>


                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {orders.map((item, index) => (
                                    <tr
                                        key={item.orderId}
                                        className={`transition-all duration-200 hover:bg-indigo-50 hover:shadow-sm ${index % 2 === 0 ? "bg-white" : "bg-gray-50"
                                            }`}
                                    >


                                        <td className="px-5 py-4 font-semibold text-indigo-600">
                                            {item.orderId}
                                        </td>

                                        <td className="px-5 py-4 font-bold text-gray-800">
                                            {item.email}
                                        </td>

                                        <td className="px-5 py-4 font-semibold text-green-600">
                                            {item.firstName}
                                        </td>

                                        <td className="px-5 py-4 text-gray-500 ">
                                            {item.lastName}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
                                                {item.phone}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
                                                {new Date(item.date).toLocaleDateString()}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
                                                {getFormattedPrice(item.total)}
                                            </span>
                                        </td>


                                        <td className="px-5 py-4">{item.status}</td>

                                            <td className="px-5 py-4">
                                          <CustomerOrderDetailsModal order={item} refresh={()=>setIsOrdersAreLoaded(false)}/>
                                        </td>

                                    </tr>
                                ))}
                            </tbody>
                        </table>



                        :
                        <LoadingAnimation />
                }
            </div>

            <div className="w-full flex justify-end items-center gap-3 mt-4">
                <button
                    onClick={
                        () => {
                            if (currentpage > 1) {
                                setCurrentPage(currentpage - 1)
                                setIsOrdersAreLoaded(false)
                            }
                        }
                    }

                >Previous</button>

                <span className="text-sm">Page{currentpage} of {totalPages}</span>
                <button
                    onClick={
                        () => {

                            setCurrentPage(currentpage + 1)
                            setIsOrdersAreLoaded(false)

                        }
                    }

                >Next</button>

                <select
                    value={pagesize}
                    onChange={(e) => {
                        setPagesize(parseInt(e.target.value))
                        setIsOrdersAreLoaded(false)
                    }}

                >
                    <option value={2}>2</option>
                    <option value={10}>10</option>
                    <option value={20}>20</option>
                    <option value={50}>50</option>

                </select>
            </div>



        </div>
    )
}