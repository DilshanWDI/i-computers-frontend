import { Link } from "react-router-dom"

export default function ProductCard(props) {

    const product = props.product

    return (
        <Link to={"/overview/"+ product.prodctId} className="group w-64 overflow-hidden rounded-2xl bg-white shadow-md 
                        transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

            {/* Product Image */}
            <div className="relative overflow-hidden bg-gray-100 p-4">
                <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-48 w-full object-contain transition-transform 
                               duration-500 group-hover:scale-110"
                />

                {/* Discount Badge */}
                <span className="absolute left-3 top-3 rounded-full bg-red-500 
                                 px-3 py-1 text-xs font-semibold text-white">
                    New
                </span>

                {/* Wishlist Button */}
                <button className="absolute right-3 top-3 flex h-9 w-9 items-center 
                                   justify-center rounded-full bg-white text-gray-500 
                                   shadow-sm transition hover:bg-red-500 hover:text-white">
                    ♥
                </button>
            </div>

            {/* Product Details */}
            <div className="p-4">

                <h2 className="mb-2 truncate text-lg font-bold text-gray-800 
                               transition-colors group-hover:text-green-600">
                    {product.name}
                </h2>

                <p className="mb-3 text-sm text-gray-500">
                    {product.description}
                </p>

                <div className="mb-4 flex flex-col items-start gap-1">

                    {product.labelledPrice > product.price && (
                        <span className="text-sm text-gray-400 line-through">
                            Rs. {Number(product.labelledPrice).toLocaleString("en-LK")}
                        </span>
                    )}

                    <span className="text-2xl font-bold text-indigo-600">
                        Rs. {Number(product.price).toLocaleString("en-LK")}
                    </span>

                </div>  

                {/* Buy Button */}
                <button className="w-full rounded-xl bg-green-600 py-3 
                                   font-semibold text-white shadow-md 
                                   transition-all duration-300 
                                   hover:bg-green-700 hover:shadow-lg 
                                   active:scale-95">
                    Add to Cartrs
                </button>

            </div>
        </Link>
    )
}
