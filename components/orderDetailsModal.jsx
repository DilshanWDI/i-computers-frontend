import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { FaEye } from "react-icons/fa6";
import { TbTrash } from "react-icons/tb";
import getFormattedPrice from "../utils/priceformat";


export default function OrderDetailsModal(props) {
    const [isModalOpen, setModlOpen] = useState(false)
    const [notes, setnotes] = useState(props.order.notes)
    const [status, setStatus] = useState(props.order.status)
    const [isUpdating, setIsUpdating] = useState(false)



    const order = props.order
    const refresh = props.refresh

    async function updateOrder() {
        setIsUpdating(true)
        const token = localStorage.getItem("token")

        try {

            await axios.put(
                `${import.meta.env.VITE_API_URL}/orders/${order.orderId}`,
                {
                    notes,
                    status
                }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            toast.success("Order Update Successfully")
            refresh()
            setIsUpdating(false)
        } catch (error) {
            toast.error("Faild To Update Order" + error)
            setIsUpdating(false)
        }
    }



    return (
        <>
            <FaEye className="cursor-pointer text-accent"
                onClick={
                    () => {
                        setModlOpen(true)
                    }
                }

            />


            {
                isModalOpen &&
                <div className="w-screen h-screen fixed bg-black/50 backdrop-blur-sm top-0 left-0 z-30 flex justify-center items-center p-4">

                    <div className="w-full max-w-3xl bg-white z-30 flex flex-col rounded-2xl shadow-2xl relative overflow-hidden">

                        {/* Header */}
                        <div className="w-full px-6 py-5 border-b border-gray-200 bg-gray-50 flex justify-between items-center">
                            <div>
                                <h2 className="text-xl font-bold text-gray-800">Order Details</h2>
                                <p className="text-sm text-gray-500 mt-1">Customer and order information</p>
                            </div>

                            <button
                                className="w-9 h-9 flex items-center justify-center rounded-full text-gray-500 text-xl hover:bg-red-100 hover:text-red-600 transition-all cursor-pointer"
                                onClick={() => {
                                    setModlOpen(false)
                                }}
                            >
                                X
                            </button>
                        </div>

                        {/* Order Information */}
                        <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

                            <div className="flex flex-col gap-2 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Order ID</span>
                                <span className="text-sm font-semibold text-blue-600">{order.orderId}</span>
                            </div>

                            <div className="flex flex-col gap-2 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Customer Name</span>
                                <span className="text-sm font-medium text-gray-800">{order.firstName}{order.lastName}</span>
                            </div>

                            <div className="flex flex-col gap-2 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Email</span>
                                <span className="text-sm font-medium text-gray-800 break-words">{order.email}</span>
                            </div>

                            <div className="flex flex-col gap-2 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Phone</span>
                                <span className="text-sm font-medium text-gray-800">{order.phone}</span>
                            </div>

                            <div className="flex flex-col gap-2 p-4 bg-gray-50 rounded-xl border border-gray-100">
                                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Address</span>
                                <span className="text-sm font-medium text-gray-800 break-words">{order.addressLineOne + " "}{order.addressLineTwo + " "}{order.city + " "}{order.state}</span>
                            </div>

                            <div className="flex flex-col gap-2 p-4 bg-blue-50 rounded-xl border border-blue-100">
                                <span className="text-xs font-semibold uppercase tracking-wider text-blue-500">Total Amount</span>
                                <span className="text-xl font-bold text-blue-700">{getFormattedPrice(order.total)}</span>
                            </div>
                            <div className="flex flex-col  gap-2 p-4  lg:grid-cols-3 col rounded-xl border border-blue-100"
                                onChange={
                                    (e) => {
                                        setnotes(e.target.value)
                                    }
                                }>
                                <textarea value={notes} name="" id="" placeholder="Enter Notes"></textarea>

                            </div>
                            <div className="flex flex-col gap-2 p-4 bg-blue-50 rounded-xl border border-blue-100">
                                <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">Order Status</span>
                                <select value={status} className=" "
                                    onChange={
                                        (e) => {
                                            setStatus(e.target.value)
                                        }
                                    }>
                                    <option value="pending">Pending</option>
                                    <option value="Processing">Processing</option>
                                    <option value="Shipped">Shipped</option>
                                    <option value="Shipped">Delevers</option>
                                </select>
                            </div>
                            <div>
                                <button className="bg-accent text-white p-4 rounded-2xl" disabled={isUpdating}  onClick={updateOrder}>{isUpdating ? "wait.." : "Update"}</button>
                            </div>
                        </div>


                        <div className="w-full h-[200px] bg-gray-50 overflow-y-auto p-4 rounded-xl border border-gray-200">

                            <div className="flex flex-col gap-4">

                                {order.items.map((items, index) => {
                                    return (

                                        <div
                                            key={index}
                                            className="w-full flex items-center gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-all"
                                        >

                                            {/* Product Image */}
                                            <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden shrink-0">
                                                <img
                                                    src={items.product.image}
                                                    alt={items.product.name}
                                                    className="w-full h-full object-contain"
                                                />
                                            </div>

                                            {/* Product Details */}
                                            <div className="flex flex-col flex-1 min-w-0 gap-2">

                                                <span className="text-sm font-semibold text-gray-800 truncate">
                                                    {items.product.name}
                                                </span>

                                                <span className="text-xs text-gray-500">
                                                    Quantity: {items.quantity}
                                                </span>

                                                <span className="text-sm font-medium text-gray-600">
                                                    Unit Price: {getFormattedPrice(items.product.price)}
                                                </span>

                                            </div>

                                            {/* Subtotal */}
                                            <div className="text-right shrink-0">
                                                <span className="text-xs text-gray-400 block mb-1">
                                                    Subtotal
                                                </span>

                                                <span className="text-sm font-bold text-blue-600">
                                                    {getFormattedPrice(items.product.price * items.quantity)}
                                                </span>
                                            </div>


                                        </div>
                                    )
                                })}

                            </div>

                        </div>

                    </div>

                </div>




            }
        </>

    )

}