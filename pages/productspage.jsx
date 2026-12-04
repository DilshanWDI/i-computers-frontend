import axios from "axios";
import { useEffect, useState } from "react"
import ProductCard from "../components/productCard";

export default function () {

    const [products, setProducts] = useState([])
    const [isProductsAreLoaded, setProductsAreLoaded] = useState(false);

    useEffect(
        () => {
            if (!isProductsAreLoaded) {
                axios.get(import.meta.env.VITE_API_URL + "/products").then(
                    (response) => {
                        setProducts(response.data)
                        setProductsAreLoaded(true)
                    }
                ).catch(
                    (error)=>{
                        console.log(error)
                    }
                )
            }
        },[isProductsAreLoaded]

    )


    return (
        
<div className="w-full min-h-screen bg-gray-100 p-6">

    <h1 className="text-3xl font-bold text-gray-800 mb-8">
        Our Products
    </h1>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {products.map((item, index) => {
            return (
                <ProductCard key={item.productId} product={item}/>
            )
        })}

    </div>
</div>

    )
}