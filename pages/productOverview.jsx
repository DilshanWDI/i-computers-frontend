import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../utils/api";
import toast from "react-hot-toast";
import LoadingAnimation from "../components/loadingAnimation";
import ImageSlideshow from "../components/imageSlideshow";
import getFormattedPrice from "../utils/priceformat";
import { addToCart, getCart } from "../utils/cart";

export default function ProductOverviewPage() {

    const parameters = useParams();

    const [product, setProduct] = useState(null);
    const [status, setStatus] = useState("loading");

    useEffect(() => {
        api.get("/products/" + parameters.productId)
            .then((response) => {
                console.log(response.data);

                setProduct(response.data);
                setStatus("sucess");
            })
            .catch((error) => {
                console.error(error);
                toast.error(error?.response?.data?.message || "Error Occured")
                setStatus("error");
            });
    }, [parameters.productId]);

    // if (status === "loading") {
    //     return <div>Loading product...</div>;
    // }

    // if (status === "error") {
    //     return <div>Failed to load product.</div>;
    // }

    return (
        <div className="w-full h-full flex  justify-center items-center">

            {
                status == "loading" && <LoadingAnimation />
            }

            {
                status == "error" &&
                <div className="w-full h-[300px] flex flex-col items-center justify-center gap-4 font-bold">
                    <h1>Faild to Load product</h1>
                    <Link to="/products" className="bg-accent text-amber-50 p-4 rounded-2xl" > Back To Product</Link>
                </div>
            }
            {
                status === "sucess" &&
                <div className="w-full h-full flex flex-col lg:flex-row ">
                    <div className="w-full  lg:w-1/2 h-full flex  justify-center items-center">
                        <ImageSlideshow images={product.images} />
                    </div>
                    <div className="w-1/2 h-full flex flex-col p-[20px]  justify-center items-center ">
                        <h1 className="font-bold text-3xl">{product.name}
                            {product.altNames.map(
                                (alternativeName, index) => {
                                    return (
                                        <span key={index} className=" text-gray-500">|{alternativeName}</span>
                                    )
                                }
                            )}
                        </h1>
                        <h2 className="text-sm text-gray-500 mt-5">{product.prodctId}</h2>
                        <div className="w-full mt-5 flex flex-col ">
                            <p className="text-accent font-semibold text-4xl">
                                {
                                    getFormattedPrice(product.price)
                                }

                            </p>

                            {
                                product.labelledPrice > product.price &&
                                <span className="text-xl text-gray-400 line-through ml-4">
                                    {
                                        getFormattedPrice(product.labelledPrice)
                                    }
                                </span>
                            }

                            <p className="text-lg mt-5">
                                {
                                    product.category
                                }
                            </p>
                            <p className="text-lg mt-5">
                                {
                                    product.brand
                                }
                            </p>
                            <p className="text-lg mt-5">
                                {
                                    product.model
                                }
                            </p>


                            <p className="text-lg mt-5 mb-[150px]">
                                {
                                    product.description
                                }
                            </p>
                            <div className="flex  w-full mt-5 gap-5 bottom-[75px]  lg:static fixed">
                                <button className="w-1/2 lg:w-62.5 h-16 bg-green-500 text-2xl text-white font-semibold rounded-2xl cursor-pointer hover:bg-green-700 transition:color duration-305"
                                    onClick={
                                        () => {
                                            addToCart(product, 1)
                                            toast.success("Product added to Cart")
                                        }
                                    }>Add To cart</button>
                                <Link
                                    to="/checkout"
                                    state={[{
                                        product: {
                                            prodctId: product.prodctId,
                                            name: product.name,
                                            image: product.images[0],
                                            labelledPrice: product.labelledPrice,
                                            price: product.price,

                                        },
                                        quantity: 1
                                    }]}
                                    className="w-1/2 lg:w-62.5 h-16 bg-blue-500 text-2xl right-0 text-white font-semibold rounded-2xl cursor-pointer hover:bg-blue-700 transition-colors duration-300 flex items-center justify-center"
                                >
                                    Buy Now
                                </Link>
                            </div>
                        </div>

                    </div>
                </div>


            }



        </div >
    );
}