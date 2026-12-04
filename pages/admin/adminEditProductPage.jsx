import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import uploadMedia from "../../utils/mediaUpload";
import axios from "axios";


export default function admineditProductPage() {

    
    const location=useLocation();
    const [prodctId, setProdctId] = useState(location.state?.prodctId || "");
    const [name, setName] = useState(location.state?.name || "");
    const [altNames, setAltNames] = useState(location.state?.altNames? location.state.altNames.join(","):"");
    const [price, setPrice] = useState(location.state?.price || "");
    const [labelledPrice, setLabelledPrice] = useState(location.state?.labelledPrice || "");
    const [description, setDescription] = useState(location.state?.description || "");
    const [images, setImages] = useState([]);
    const [brand, setBrand] = useState(location.state?.brand || "");
    const [model, setModel] = useState(location.state?.model || "");
    const [category, setCategory] = useState(location.state?.category || "");
    const [isAvailable, setIsAvailable] = useState(location.state?.isAvailable || "");
    const [stock, setStock] = useState(location.state?.stock);
    const [isUpdating,setIsUpdating] = useState(false)

    const navigate = useNavigate();


    if (location.state==null) {

        useEffect(
            ()=>{
                if (location.state==null) {
                    toast.error("No Data Found")
                    navigate("/admin/products")
                }
            },[]

        )

       navigate("/admin/prioducts") 
    }

    async function handleUpdate() {
        try {

            setIsUpdating(true)
            //upload images
            const token = localStorage.getItem("token");
            if (token == null) {
                toast.error("You are not logged in");
                window.location.href = "/login";
                return;
            }
            const mediaUploadPromises = []

            for (let i = 0; i < images.length; i++) {
                mediaUploadPromises.push(await uploadMedia(images[i]));
            }

            const urls = await Promise.all(mediaUploadPromises);
            const altNamesArray = altNames.split(",")

            const productData = {
                prodctId: prodctId,
                name: name,
                altNames: altNamesArray,
                price: price,
                labelledPrice: labelledPrice,
                description: description,
                images: urls,
                brand: brand,
                model: model,
                category: category,
                isAvailable: isAvailable,
                stock: stock

            }

            if (urls.length==0) {
                    productData.images=location.state.images
            }

            const response = await axios.put(
                import.meta.env.VITE_API_URL + "/products/"+prodctId,
                productData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            toast.success("Product Update successfully");
            console.log("Server response:", response.data);

            navigate("/admin/products");


        } catch (error) {
            setIsUpdating(false)
            toast.error("Error Updating product: " + error.message);
        }

    }


    return (

        <div className="w-full h-full flex-col justify-center overflow-y-auto relative">

            <div className="sticky top-0  w-full min-h-[100px] bg-accent text-white rounded-2xl flex items-center justify-between p-2">
                <h1 className="text-2xl font-semibold">Edit Product</h1>

                <div className="h-full">
                    <button
                        onClick={handleUpdate}
                        className="bg-green-500 m-4 text-white rounded-2xl p-4" disabled={isUpdating}>{isUpdating?"Updating.....":"update"}</button>
                    <button className="bg-red-500 text-white rounded-2xl p-4">Cancel</button>
                </div>
            </div>



            <div className="w-full h-full flex flex-wrap shadow-2xl p-4 mt-4  "  >
                <div className="w-1/4 bg-white p-4">
                    <label htmlFor="productId">Product ID</label>
                    <input type="text" id="productId" name="productId" className="border-2 border-gray-300 rounded-lg p-2 w-full"
                        value={prodctId}
                        disabled={true}
                        onChange={(e) => setProdctId(e.target.value)}


                    />
                </div>
                <div className="w-3/4 bg-white p-4">
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" className="border-2 border-gray-300 rounded-lg p-2 w-full"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className="w-full bg-white p-4">
                    <label htmlFor="altNames">Alternative Names</label>
                    <input type="text" id="altNames" name="altNames" className="border-2 border-gray-300 rounded-lg p-2 w-full"
                        value={altNames}
                        onChange={(e) => setAltNames(e.target.value)}
                    />
                </div>

                <div className="w-1/4 bg-white p-4">
                    <label htmlFor="price">Price</label>
                    <input type="text" id="price" name="price" className="border-2 border-gray-300 rounded-lg p-2 w-full"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />
                </div>
                <div className="w-1/4 bg-white p-4">
                    <label htmlFor="labelledPrice">Labelled Price</label>
                    <input type="text" id="labelledPrice" name="labelledPrice" className="border-2 border-gray-300 rounded-lg p-2 w-full"
                        value={labelledPrice}
                        onChange={(e) => setLabelledPrice(e.target.value)}
                    />
                </div>
                <div className="w-1/4 bg-white p-4">
                    <label htmlFor="description">Categotry</label>
                    <select
                        onChange={
                            (e) => {
                                setCategory(e.target.value)

                            }

                        }
                        value={category}
                        className="border-2 border-gray-300 rounded-lg p-2 w-full"
                    >
                        <option value="Laptop">Laptop</option>
                        <option value="Mobile">Mobile</option>
                        <option value="headphones">headphones</option>
                    </select>
                </div>
                <div className="w-1/4 bg-white p-4">
                    <label htmlFor="images">Images</label>
                    <input type="file" id="images" name="images" className="border-2 border-gray-300 rounded-lg p-2 w-full"
                        onChange={(e) => setImages(e.target.files)}
                        multiple
                    />
                </div>
                <div className="w-full bg-white p-4 ">
                    <label htmlFor="brand">Description</label>
                    <textarea id="description" name="description" className="border-2 border-gray-300 rounded-lg p-2 w-full"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                    />
                </div>
                <div className="w-1/4 bg-white p-4">
                    <label htmlFor="brand">Brand</label>
                    <select
                        value={brand}
                        onChange={(e) => setBrand(e.target.value)}
                        className="border-2 border-gray-300 rounded-lg p-2 w-full"
                    >
                        <option value="Apple">Apple</option>
                        <option value="Samsung">Samsung</option>
                        <option value="Sony">Sony</option>
                        <option value="Dell">Dell</option>
                        <option value="Lenovo">Lenovo</option>

                    </select>
                </div>
                <div className="w-1/4 bg-white p-4">
                    <label htmlFor="model">Model</label>
                    <input type="text" id="model" name="model" className="border-2 border-gray-300 rounded-lg p-2 w-full"

                        value={model}
                        onChange={(e) => setModel(e.target.value)}
                    />
                </div>
                <div className="w-1/4 bg-white p-4">
                    <label htmlFor="isAvailable">Is Available</label>
                    <select
                        value={isAvailable}
                        onChange={(e) => setIsAvailable(e.target.value === "true")}
                        className="border-2 border-gray-300 rounded-lg p-2 w-full"
                    >
                        <option value={true}>Yes</option>
                        <option value={false}>No</option>
                    </select>
                </div>
                <div className="w-1/4 bg-white p-4">
                    <label htmlFor="stock">Stock</label>
                    <input type="number" id="stock" name="stock" className="border-2 border-gray-300 rounded-lg p-2 w-full"
                        value={stock}
                        onChange={(e) => setStock(e.target.value)}
                    />
                </div>


            </div>
        </div>
    )

}
