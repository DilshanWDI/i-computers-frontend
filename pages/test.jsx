import { Routes } from "react-router-dom";
import AdminPage from "./adminpage";
import {useState} from "react";
import { FaRegUserCircle } from "react-icons/fa";
export default function Test() {
    const[emotion,setEmotion] =  useState( "😀")
    
    
    // let emotion = "😀"

    return (
        <div className="w-full h-screen flex item-center bg-primary flex-col justify-center items-center">
            <div className="w-[200px] h-[200px] border-[10px] flex items-center justify-center border-accent rounded-2xl bg-primary text-white font-bold text-lg">
                {emotion}
            
            </div>

    <div className="w-[300px] flex flex-row justify-center">
        <button onClick={
            ()=>{
                setEmotion ("😢")
            }
        } className="bg-accent w-[70px h-[30px] text-white border border-primary p-1">Sad</button>


        <button onClick={
            ()=>{
                setEmotion ("😀")
            }
        } className="bg-accent w-[70px h-[30px] text-white border border-primary p-1">Happy</button>
        <button onClick={
            ()=>{
                setEmotion ("😠")
            }
            
        } className="bg-accent w-[70px h-[30px] text-white border border-primary p-1">Angry</button>
    </div>

        </div>


    )
}