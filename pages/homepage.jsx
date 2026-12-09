import { Route, Routes } from "react-router-dom"
import Header from "../components/header"
import Productspage from "./productspage"
import ProductOverviewPage from "./productOverview"
import CartPage from "./cart"
import CheckoutPage from "./checkout"


export default function Homepage() {
    return (

        <div className="w-full h-full  flex flex-col">
            <Header />
            <div className="w-full h-[calc(100%-100px)] ">

                <Routes>
                    <Route path="/" element={<h1>Welcome to icomputer Store</h1>} />
                    <Route path="/products" element={<Productspage/>} />
                    <Route path="/contact-us" element={<h1>Welcome to contact us Page</h1>} />
                    <Route path="/overview/:productId" element={<ProductOverviewPage/>} />
                    <Route path="/cart" element={<CartPage/>} />
                    <Route path="/checkout" element={<CheckoutPage/>} />
                </Routes>
            </div>
        </div>
    )
}