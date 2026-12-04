import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import { TbTrash } from "react-icons/tb";


export default function ProductDeleteModal(props) {
    const [isModalOpen,setModlOpen]=useState(false)
    const product = props.product
    const refresh = props.refresh
    function handleDelete(){

             const token = localStorage.getItem("token");
                    if (token == null) {
                        toast.error("You are not logged in");
                        window.location.href = "/login";
                        return;
                    }

                    axios.delete(import.meta.env.VITE_API_URL + "/products/" + product.prodctId, {
                        headers: {
                            Authorization: "Bearer " + token
                        }
                    }).then((response) => {
                        toast.success("Product deleted successfully");
                        refresh()
                    }).catch((error) => {
                        toast.error("Error deleting product");
                    });

    }

    return (
        <>
        <TbTrash className="text-red-500 text-lg cursor-pointer"
            onClick={
                ()=>{
                    setModlOpen(true)
                }
            }
        />


        {
            isModalOpen &&
            <div className="w-screen h-screen fixed bg-black/30 top-0 left-0 z-30 flex justify-center items-center">
              <div className="w-[500px] h-[200px] bg-amber-50 z-30 flex flex-col rounded-2xl justify-center items-center" >
                    <h1 className="font-bold">Are You Sure Want to Delete this Product with id {product.prodctId}</h1>
               
                    <div className="flex gap-2">
                        <button className="px-4 py-4 font-bold  my-2 rounded-2xl bg-red-500 text-amber-50"
                            onClick={
                                ()=>{
                                    handleDelete()
                                    setModlOpen(false)
                                }
                            }
                        
                        >Delete</button>

                         <button className="px-4 py-4 font-bold my-2 rounded-2xl bg-green-500 text-amber-50"
                         onClick={
                                ()=>{
                                   
                                    setModlOpen(false)
                                }
                            }
                        
                        >Cancel</button>

                    </div>   
               
               
               </div>

                 
        
            </div>

        }
</>

    )

}