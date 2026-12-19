import { BiCart } from "react-icons/bi";
import { Link } from "react-router-dom";
import UserData from "./userData";


export default function Header() {
    return (
       <header className="w-full h-[100px] sticky top-0 z-50 bg-accent text-secondary px-6 relative  flex justify-center items-center">
            <Link to="/" className="w-[100px] lg:w-[150px] left-1  lg:left-10 h-full absolute flex justify-center items-center">
                <img src="/logo.png" alt="logo"></img>
            </Link> 

            <div  className="h-full w-[300px] hidden lg:flex justify-center items-center gap-10">
                       <Link to="/">Home</Link>
                    <Link to="/products">Products</Link>
                    <Link to="/contact-us">Contact Us</Link>
                
            </div>

            <div className="w-[100px] h-[100px] absolute hidden right-30 lg:flex justify-canter items-center">
                <UserData/>
            </div>

           <Link
    to="/cart"
    className="absolute right-1 hidden lg:flex w-[100px] h-[100px] justify-center items-center"
>
    <BiCart className="text-white text-3xl" />
</Link>
        </header> 
    )
}