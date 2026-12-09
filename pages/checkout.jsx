
import { useState } from "react"
import { addToCart, getCart, getCartTotal } from "../utils/cart"
import getFormattedPrice from "../utils/priceformat"
import { useLocation } from "react-router-dom"
import CreateOrderModal from "../components/createOrderModal"

export default function CheckoutPage() {
    const location = useLocation()

    const [cart, setCart] = useState(location.state)

    function updateCart(product, quantity) {
        addToCart(product, quantity)
        setCart(getCart())
    }

    return (
        <div className="w-full min-h-full flex flex-col items-center gap-4 p-5 pb-28">

            {cart.length > 0 ? (
                cart.map((item, index) => (
                    <div
                        key={item.product.prodctId}
                        className="bg-white w-full max-w-[500px] min-h-[150px] shadow-2xl rounded-2xl flex items-center gap-3 p-3 relative"
                    >

                        <img
                            className="w-[100px] h-[100px] object-cover rounded-2xl"
                            src={item.product.image}
                            alt={item.product.name}
                        />

                        <div className="flex-1 min-w-0">
                            <h1 className="text-xl font-semibold">
                                {item.product.name}
                            </h1>

                            <p className="text-sm text-gray-500">
                                {item.product.prodctId}
                            </p>

                            {item.product.labelledPrice > item.product.price && (
                                <span className="line-through text-sm text-gray-500">
                                    {getFormattedPrice(item.product.labelledPrice)}
                                </span>
                            )}

                            <p className="text-xl font-bold">
                                {getFormattedPrice(item.product.price)}
                            </p>
                        </div>

                        <div className="flex flex-col justify-end items-end gap-3">

                            <div className="w-[100px] h-[35px] border rounded-full flex items-center justify-between px-3">

                                <button
                                    className="text-xl font-bold cursor-pointer hover:text-accent"
                                    // onClick={
                                    //     () => {
                                    //         const newCart=[...cart]
                                    //         newCart[index].quantity-=1
                                    //         if (newCart[index].quantity<=0) {
                                    //             newCart.splice(index,1)
                                    //         }
                                    //         }
                                    // }
                                    onClick={() => {
                                        const newCart = [...cart]

                                        newCart[index].quantity -= 1

                                        if (newCart[index].quantity <= 0) {
                                            newCart.splice(index, 1)
                                        }

                                        setCart(newCart)
                                    }}
                                >
                                    -
                                </button>

                                <span>{item.quantity}</span>

                                <button
                                    className="text-xl font-bold cursor-pointer hover:text-accent"
                                    onClick={
                                        ()=>{
                                            const newCart =[...cart]
                                            newCart[index].quantity +=1
                                            setCart(newCart)
                                        }
                                        
                                    }
                                >
                                    +
                                </button>

                            </div>

                            <p className="text-lg font-semibold text-gray-600">
                                {getFormattedPrice(item.product.price * item.quantity)}
                            </p>

                        </div>

                    </div>
                ))
            ) : (
                <div className="flex flex-col items-center justify-center mt-20">
                    <h2 className="text-2xl font-bold">Your cart is empty</h2>
                    <p className="text-gray-600">Add some products to your cart.</p>
                </div>
            )}

            {cart.length > 0 && (
                <div className="bg-white border w-full max-w-[500px] shadow-2xl rounded-2xl flex items-center justify-between fixed bottom-0 p-4">
                    <CreateOrderModal cart={cart} />
                    <p className="text-xl font-bold">
                        Total: {getFormattedPrice(getCartTotal(cart))}
                    </p>

                    {/* <button className="bg-accent text-white px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition">
                        Order Now
                    </button> */}

                </div>
            )}

        </div>
    )
}
