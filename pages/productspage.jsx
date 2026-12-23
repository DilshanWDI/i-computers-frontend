import axios from "axios";
import { useEffect, useState } from "react"
import ProductCard from "../components/productCard";
import toast from "react-hot-toast";
import api from "../utils/api";

export default function () {

    const [products, setProducts] = useState([])
    const [isProductsAreLoaded, setProductsAreLoaded] = useState(false);
    const[query,setQuery]=useState("")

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
    async function handleSearch() {
        try{
            const response=await api.get("products/search/"+query)
            setProducts(response.data)

        }catch(error){
            console.log(error)
            toast.error("FAil to Searcgh Products")
        }
    }

    return (
        
<div className="w-full min-h-screen bg-gray-100 p-6 relative">

    <div className="full absolute top-0 left-0 w-full h-[100px]  flex justify-center items-center ">
        <input value={query} onChange={(e)=>setQuery(e.target.value)} type="text" placeholder="Search Products" className="w-1/2 p-3 rounded-lg border border-gray-50"  />
        <button className="ml-4 px-4 py-3  text-white rounded-lg bg-accent" 
        onClick={handleSearch}>Search</button>
        <button 
        onClick={()=>{setProductsAreLoaded(false)}}
        className="ml-4 px-4 py-3  text-white rounded-lg bg-gray-900">All Products</button>
    </div>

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