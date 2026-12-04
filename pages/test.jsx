import { Routes } from "react-router-dom";
import AdminPage from "./adminpage";
import {useState} from "react";
import { FaRegUserCircle } from "react-icons/fa";
import { createClient } from "@supabase/supabase-js";
import uploadMedia from "../utils/mediaUpload";


let url= "https://fwgmmuunjxbryqqdubie.supabase.co"
let key= "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ3Z21tdXVuanhicnlxcWR1YmllIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYwNDc3NzMsImV4cCI6MjExMTYyMzc3M30.ZFJl2dupijbF1BqwgNppgjbkJpRGD4Ap4DMMbpGoJM4"

const supabase = createClient(url, key);


export default function Test() {
    const[emotion,setEmotion] =  useState( "😀")
    const[file,setFile]=useState(null); 
   
   async function handleUpload(){
        try{
            const publicUrl = await uploadMedia(file)
            console.log(publicUrl)
        }
        catch(error){
            console.error("Error uploading media:", error)
        }
    }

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
        <button 
        
        onClick={
            ()=>{
                setEmotion ("😠")
            }
            
        } className="bg-accent w-[70px h-[30px] text-white border border-primary p-1">Angry</button>
    </div>

<div>
    <input onChange={
        (e)=>{
            setFile(e.target.files[0])
        }
    }  type="file" />
    <button 
     className="bg-accent w-[70px h-[30px] text-white border border-primary p-1"
    onClick={handleUpload}>
        upload

    </button>

</div>


        </div>


 

    )
   
}






