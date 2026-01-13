"use client"

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AddBlog(){
    const [title,setTitle] = useState("")
    const [content,setContent] = useState("")

    const router = useRouter()
    const addBlog = async()=>{
        if(!title || !content){
            alert("Plase fill the form Completey..")
        }else{
            const blog = {title,content}
            const res =await fetch('/api/blogs',{
                method:"POST",
                body:JSON.stringify(blog)
            })
            if(res.status==201){
                alert("Blog Added Successfully...")
                setTitle("")
                setContent("")
                router.push('/')
            }
        }
    }
    return(
        <div className=" min-h-screen flex justify-center items-center flex-col bg-blue-50">
            <h1 className="font-bold text-3xl mb-5">Add Blog Here</h1>
            <div className=" border p-4 rounded shadow border-gray-300 bg-white">
                <input type="text" value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title.." className="p-2 rounded w-full border border-gray-300" />
                <textarea value={content} onChange={e=>setContent(e.target.value)} rows={6} placeholder="Blog Content.." className="p-2 mt-4 rounded w-full border border-gray-300" />
                <button onClick={addBlog} className="p-3 text-white bg-blue-500 rounded my-5">ADD BLOG</button>
            </div>
        </div>
    )
}