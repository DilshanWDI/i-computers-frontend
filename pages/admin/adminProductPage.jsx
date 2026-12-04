import { PiPlus } from "react-icons/pi";
import { Link } from "react-router-dom";
import { FaPlus } from "react-icons/fa6";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import { TbTrash } from "react-icons/tb";
import { BiEdit } from "react-icons/bi";
import toast from "react-hot-toast";
import LoadingAnimation from "../../components/loadingAnimation";
import ProductDeleteModal from "../../components/productDeleteModal";








export default function adminProductpage() {

    const [products, setProducts] = useState();

    const [isproductsAreLoaded, setIsProductsAreLoaded] = useState(false);



    useEffect(

        () => {
            //backend api

            if (!isproductsAreLoaded) {

                const token = localStorage.getItem("token");
                if (token == null) {
                    toast.error("You are not logged in");
                    window.location.href = "/login";
                    return;
                }

                axios.get(import.meta.env.VITE_API_URL + "/products", {
                    headers: {
                        Authorization: "Bearer " + token
                    }
                })
                    .then((response) => {
                        setProducts(response.data);
                        setIsProductsAreLoaded(true);
                    })
                    .catch((error) => {
                        console.error("Error fetching products:", error);
                    });

            }


        }, [isproductsAreLoaded]

    )





    return (
        <div className="w-full min-h-screen bg-primary text-black p-6">
            {/* 
            <div className="flex flex-col gap-4">

                {products.map((item,index) => {
                    return (
                        <p key={index}>
                            {item.prodctId} - {item.name} - Rs. {item.price}
                        </p>
                    );
                })}

            </div> */}
            <div className="w-full overflow-x-auto rounded-xl shadow-xl border border-gray-200">
                {
                    isproductsAreLoaded ?

                        <table className="min-w-[1600px] text-sm text-left text-gray-700">
                            <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white uppercase text-xs tracking-wider">
                                <tr>
                                    <th className="px-5 py-4">Image</th>
                                    <th className="px-5 py-4">Product ID</th>
                                    <th className="px-5 py-4">Name</th>
                                    <th className="px-5 py-4">Price</th>
                                    <th className="px-5 py-4">Labelled Price</th>
                                    <th className="px-5 py-4">Brand</th>
                                    <th className="px-5 py-4">Model</th>
                                    <th className="px-5 py-4">Category</th>
                                    <th className="px-5 py-4">Availability</th>
                                    <th className="px-5 py-4">Stock</th>
                                    <th className="px-5 py-4">Actions</th>
                                </tr>
                            </thead>

                            <tbody className="divide-y divide-gray-100">
                                {products.map((item, index) => (
                                    <tr
                                        key={item.prodctId}
                                        className={`transition-all duration-200 hover:bg-indigo-50 hover:shadow-sm ${index % 2 === 0 ? "bg-white" : "bg-gray-50"
                                            }`}
                                    >
                                        <td className="px-5 py-4">
                                            <img
                                                src={item.images?.[0]}
                                                alt={item.name}
                                                className="w-14 h-14 rounded-xl object-cover shadow-md border border-gray-200"
                                            />
                                        </td>

                                        <td className="px-5 py-4 font-semibold text-indigo-600">
                                            {item.prodctId}
                                        </td>

                                        <td className="px-5 py-4 font-bold text-gray-800">
                                            {item.name}
                                        </td>

                                        <td className="px-5 py-4 font-semibold text-green-600">
                                            Rs. {item.price}
                                        </td>

                                        <td className="px-5 py-4 text-gray-500 line-through">
                                            Rs. {item.labelledPrice}
                                        </td>

                                        <td className="px-5 py-4">
                                            <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold">
                                                {item.brand}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">{item.model}</td>

                                        <td className="px-5 py-4">
                                            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-semibold">
                                                {item.category}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`px-3 py-1 rounded-full text-xs font-bold ${item.isAvailable
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-red-100 text-red-700"
                                                    }`}
                                            >
                                                {item.isAvailable ? "● In Stock" : "● Out of Stock"}
                                            </span>
                                        </td>

                                        <td className="px-5 py-4">
                                            <span
                                                className={`font-bold ${item.stock > 10
                                                    ? "text-green-600"
                                                    : item.stock > 0
                                                        ? "text-orange-500"
                                                        : "text-red-600"
                                                    }`}
                                            >
                                                {item.stock}
                                            </span>
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex items-center gap-4">

                                                <ProductDeleteModal product={item} refresh={

                                                    () => {
                                                        setIsProductsAreLoaded(false);
                                                    }
                                                } />

                                                {/* <TbTrash
                                                    onClick={
                                                        () => {
                                                            const token = localStorage.getItem("token");
                                                            if (token == null) {
                                                                toast.error("You are not logged in");
                                                                window.location.href = "/login";
                                                                return;
                                                            }

                                                            axios.delete(import.meta.env.VITE_API_URL + "/products/" + item.prodctId, {
                                                                headers: {
                                                                    Authorization: "Bearer " + token
                                                                }
                                                            }).then((response) => {
                                                                toast.success("Product deleted successfully");
                                                                setIsProductsAreLoaded(false);
                                                            }).catch((error) => {
                                                                toast.error("Error deleting product");
                                                            });
                                                        }
                                                    }
                                                    className="text-red-500 hover:text-red-700 cursor-pointer text-xl" /> */}


                                                <Link to="/admin/editproduct" state={item}>
                                                    <BiEdit className="text-blue-500 hover:text-blue-700 cursor-pointer text-xl" />
                                                </Link>

                                            </div>
                                        </td>

                                    </tr>
                                ))}
                            </tbody>
                        </table>
                        :
                        <LoadingAnimation />
                }
            </div>



            <Link
                to="/admin/addproduct"
                className="fixed bottom-8 right-8 w-14 h-14 rounded-full 
        bg-blue-500 hover:bg-blue-600 
        flex items-center justify-center 
        text-white text-2xl shadow-xl 
        hover:scale-110 hover:rotate-90 
        transition-all duration-300"
                title="Add Product"
            >
                <FaPlus />
            </Link>

        </div>
    )
}