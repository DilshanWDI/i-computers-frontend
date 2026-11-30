
export default function ProductCard(props) {
    return (
        <div className="group w-64 overflow-hidden rounded-2xl bg-white shadow-md 
                        transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">

            {/* Product Image */}
            <div className="relative overflow-hidden bg-gray-100 p-4">
                <img
                    src={props.image}
                    alt={props.name}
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
                    {props.name}
                </h2>

                <p className="mb-3 text-sm text-gray-500">
                    Premium quality product
                </p>

                {/* Price */}
                <div className="mb-4 flex items-center justify-between">
                    <p className="text-xl font-bold text-green-700">
                        Rs. {props.price}
                    </p>

                    <span className="text-sm text-yellow-500">
                        ★★★★★
                    </span>
                </div>

                {/* Buy Button */}
                <button className="w-full rounded-xl bg-green-600 py-3 
                                   font-semibold text-white shadow-md 
                                   transition-all duration-300 
                                   hover:bg-green-700 hover:shadow-lg 
                                   active:scale-95">
                    Add to Cart
                </button>

            </div>
        </div>
    )
}
