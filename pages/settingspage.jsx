import { useEffect, useState } from "react"
import LoadingAnimation from "../components/loadingAnimation"
import api from "../utils/api"
import uploadMedia from "../utils/mediaUpload"
import toast from "react-hot-toast"

export default function SettingPage() {

    const [user, setUser] = useState(null)
    const [firstname, setfirstName] = useState("")
    const [lastname, setlastName] = useState("")
    const [imagefile, setImageFile] = useState("")
    const [password, setPassword] = useState("")
    const [confirmpassword, setConfirmPassword] = useState("")
    const [isUpdatingPassword, setIsUpdatingPassword] = useState(false)
    const [isUpdatingProfile, setIsUpdatingProfile] = useState(false)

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

                        setUser(response.data)
                        setfirstName(response.data.firstname)
                        setlastName(response.data.lastname)
                    })
                    .catch(error => {
                        console.log(error)
                    })
            }
        }
        , []
    )

    async function updateProfile() {
        setIsUpdatingProfile(true)
        const token = localStorage.getItem("token")
        let image = user.image

        try {
            if (imagefile) {
                console.log(imagefile)
                image = await uploadMedia(imagefile)
            }
            const response = await api.put("/users/", {
                firstname: firstname,
                lastname: lastname,
                image: image
            }, {

                headers: {
                    Authorization: `Bearer ${token}`
                }

            })

            localStorage.setItem("token", response.data.token)

            toast.success("Profile Update Sussessfullly")
            window.location.reload()



        } catch (error) {
            console.log(error)
            toast.error("Fail")
            setIsUpdatingProfile(false)
            return
        }
    }

    async function updatePassword() {
        setIsUpdatingPassword(true)

        if (password !== confirmpassword) {
            toast.error("Password Does Not match")
            setIsUpdatingPassword(false);
            return
        }
        const token = localStorage.getItem("token")
        try {
            await api.put("/users/password", {
                newPassword: password
            }, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })
            toast.success("Password Update Sussessfully")
            setPassword("")
            setConfirmPassword("")
                 localStorage.removeItem("token");
            window.location.replace("/login") 
        } catch (error) {
            toast.error("Error")
            
        }
        setisUpdatingPassword(false)

    }



    return (

        <div className="w-full h-full flex justify-center items-center gap-6">
            {
                user ?
                    <>

                        <div className="w-[400px] h-[400px] shadow-lg p-2 relative">
                            <h1>Basic Information</h1>

                            <div>
                                <label>First Name</label>
                                <input value={firstname}
                                    onChange={(e) => setfirstName(e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded-2xl" />

                            </div>
                            <div>
                                <label>Last Name</label>
                                <input value={lastname}
                                    onChange={(e) => setlastName(e.target.value)}
                                    className="w-full p-2 border border-gray-300 rounded-2xl" />

                            </div>
                            <div>
                                <label>Image</label>
                                <input
                                    type="file"
                                    onChange={(e) => setImageFile(e.target.files[0])}
                                    className="w-full p-2 border border-gray-300 rounded-2xl" />
                            </div>
                            <button onClick={updateProfile} disabled={isUpdatingProfile} className="bg-accent rounded-2xl absolute bottom-1 text-white font-semibold p-2 m-4">
                                {isUpdatingProfile ? "Updating...." : "Update Profile"}</button>
                        </div>





                        <div className="w-[400px] h-[400px] shadow-lg p-6 relative">
                            <h1 className="block text-gray-700 font-bold mb-4">Change Password</h1>
                            <div className="mb-4">
                                <label htmlFor="">New Password</label>
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full p-2  border border-gray-700 rounded"
                                />
                            </div>
                            <div className="mb-4 ">
                                <label htmlFor="">Confirm Password</label>
                                <input
                                    type="password"
                                    value={confirmpassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full p-2  border border-gray-700 rounded"
                                />
                            </div>
                            <button onClick={updatePassword} disabled={isUpdatingPassword} className="px-4 py-2 bg-accent rounded-2xl text-white font-semibold absolute bottom-6">
                                {isUpdatingPassword ? "Updating..." : "Update Password"}
                            </button>
                        </div>
                    </> :
                    <LoadingAnimation />
            }



        </div>
    )

}