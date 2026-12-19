import { GoHome } from "react-icons/go";
import { Link } from "react-router-dom";
import { CiSearch } from "react-icons/ci";
import { CiShoppingCart } from "react-icons/ci";
import UserData from "./userData";

export default function BottomNavigationBar() {

    return (
        <div className="flex z-1000 bg-white lg:hidden fixed p-2 bottom-0 left-0 w-full h-[60px] shadow-[0_-4px_10px_rgba(0,0,0,0.15)] justify-evenly">
            <Link to="/" className="h-full aspect-square flex justify-center items-center rounded-2xl text-accent text-2xl shadow-2xl shadow-accent" >
                <GoHome />
            </Link>
            <Link to="/products" className="h-full aspect-square flex justify-center items-center rounded-2xl text-accent text-2xl shadow-2xl shadow-accent" >
             <CiSearch />
            </Link>
             <Link to="/cart" className="h-full aspect-square flex justify-center items-center rounded-2xl text-accent text-2xl shadow-2xl shadow-accent" >
             <CiShoppingCart />
            </Link>
            <UserData/>
        </div>

    )
}