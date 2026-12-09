import { useState } from "react"
import toast from "react-hot-toast"
import api from "../utils/api" // Change this path to your API file

export default function CreateOrderModal(props) {

    const [isModalOpen, setIsModalOpen] = useState(false)
    const [firstName, setFirstName] = useState("")
    const [lastName, setLastName] = useState("")
    const [addressLineOne, setAddressLineOne] = useState("")
    const [addressLineTwo, setAddressLineTwo] = useState("")
    const [city, setCity] = useState("")
    const [state, setState] = useState("")
    const [postalCode, setPostalCode] = useState("")
    const [phone, setPhone] = useState("")

    const cart = props.cart || []

    async function createOrder() {

        try {

            const token = localStorage.getItem("token")

            if (!token) {
                toast.error("Please login first")
                return
            }

            if (cart.length === 0) {
                toast.error("Your cart is empty")
                return
            }

            const data = {
                firstName,
                lastName,
                addressLineOne,
                addressLineTwo,
                city,
                state,
                postalCode,
                phone,
                items: cart.map(item => ({
                    prodctId: item.product.prodctId,
                    quantity: item.quantity
                }))
            }

            const response = await api.post("/orders", data, {
                headers: {
                    Authorization: "Bearer " + token
                }
            })

            toast.success("Order Created Successfully")

            setIsModalOpen(false)

        } catch (error) {

            console.error("Order Error:", error)
            console.log("Backend response:", error.response?.data)

            toast.error(
                error.response?.data?.message ||
                error.response?.data?.error ||
                error.message ||
                "An Error Occurred"
            )
        }
    }

    return (
        <>
            <button
                className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition"
                onClick={() => setIsModalOpen(true)}
            >
                Order Now
            </button>

            {isModalOpen && (
                <div className="fixed bg-black/70 w-screen h-screen top-0 left-0 flex justify-center items-center z-50">

                    <div className="w-[400px] max-h-[90vh] overflow-y-auto bg-white rounded-lg p-5 flex flex-col gap-4">

                        <h1 className="text-2xl font-bold">
                            Shipping Details
                        </h1>

                        <input
                            type="text"
                            placeholder="First Name"
                            className="w-full border p-2 rounded"
                            value={firstName}
                            onChange={e => setFirstName(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Last Name"
                            className="w-full border p-2 rounded"
                            value={lastName}
                            onChange={e => setLastName(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Address Line One"
                            className="w-full border p-2 rounded"
                            value={addressLineOne}
                            onChange={e => setAddressLineOne(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Address Line Two"
                            className="w-full border p-2 rounded"
                            value={addressLineTwo}
                            onChange={e => setAddressLineTwo(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="City"
                            className="w-full border p-2 rounded"
                            value={city}
                            onChange={e => setCity(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="State"
                            className="w-full border p-2 rounded"
                            value={state}
                            onChange={e => setState(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Postal Code"
                            className="w-full border p-2 rounded"
                            value={postalCode}
                            onChange={e => setPostalCode(e.target.value)}
                        />

                        <input
                            type="text"
                            placeholder="Phone"
                            className="w-full border p-2 rounded"
                            value={phone}
                            onChange={e => setPhone(e.target.value)}
                        />

                        <div className="w-full flex justify-between items-center">

                            <button
                                className="bg-gray-500 text-white px-4 py-2 rounded-lg font-semibold"
                                onClick={() => setIsModalOpen(false)}
                            >
                                Cancel
                            </button>

                            <button
                                className="bg-green-500 text-white px-4 py-2 rounded-lg font-semibold"
                                onClick={createOrder}
                            >
                                Place Order
                            </button>

                        </div>

                    </div>
                </div>
            )}
        </>
    )
}