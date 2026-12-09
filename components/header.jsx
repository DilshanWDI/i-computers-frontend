import { BiCart } from "react-icons/bi";
import { Link } from "react-router-dom";


export default function Header() {
    return (
       <header className="w-full h-[100px] sticky top-0 z-50 bg-accent text-secondary px-6 relative  flex justify-center items-center">
            <Link to="/" className="w-[150px] left-10 h-full absolute flex justify-center items-center">
                <img src="/logo.png" alt="logo"></img>
            </Link> 

            <div  className="h-full w-[300px]  flex justify-center items-center gap-10">
                       <Link to="/">Home</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/contact-us">Contact Us</Link>
                
            </div>

            <Link to="/cart" className="w-[100px] h-[100px] absolute right-10 flex justify-canter items-center">
                <BiCart className="text-white text-3xl"/>
            
            </Link>
        </header> 
    )
}