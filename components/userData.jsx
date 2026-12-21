import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import api from "../utils/api"
import { GoHome } from "react-icons/go";
import { RxAvatar } from "react-icons/rx";

export default function UserData() {
    const [user, setUser] = useState(null)
    const navigate = useNavigate()

    useEffect(
        () => {
            const token = localStorage.getItem("token")
            if (token) {
                api.get("/users/me", {
                    headers: {
                        "Authorization": `Bearer ${token}`
                    }
                })
                    .then(response => {
                        console.log("API Response:", response.data);
                        setUser(response.data)
                    })
                    .catch(error => {
                        console.log(error)
                    })
            }
        }
        , []
    )

    return (    
        <div >
            {
                user ? (

                  <div className="flex h-full items-center gap-2 lg:gap-5 relative">
    <img
        src={user.image}
        alt="Profile"
        referrerPolicy="no-referrer"
        className="w-10 h-10 lg:w-[50px] lg:h-[50px] aspect-square rounded-full object-cover"
    />
  

    <select
        className="text-white bg-transparent outline-none border-none w-7 lg:w-auto cursor-pointer"
        onChange={(e) => {
            const value = e.target.value;

            if (value === "option2") {
                navigate("/setting");
            } else if (value === "option3") {
                localStorage.removeItem("token");
                navigate("/login");
            } else if (value === "option4") {
                navigate("/my-orders");
            }

            e.target.value = "option1";
        }}
    >
        <option value="option1" className="text-black">
            {user.firstname}
        </option>
        <option value="option2" className="text-black">Settings</option>
        <option value="option3" className="text-black">Log Out</option>
        <option value="option4" className="text-black">My Orders</option>
    </select>
</div>
                )

                    :
                    <>
                        <Link to="/login" className="h-full aspect-square flex justify-center items-center rounded-2xl text-accent text-2xl shadow-2xl shadow-accent" >
                            {/* <RxAvatar /> */}Login
                        </Link>
                        <Link to="/register" > register</Link>
                    </>
            }


        </div>


    )


}