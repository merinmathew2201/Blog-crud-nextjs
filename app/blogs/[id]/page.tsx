"use client"
 interface Blog{
  _id:string,
  title:string,
  content:string;
}

import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

export default function ViewBlog(){
    const [title,setTitle] = useState("")
    const [content,setContent] = useState("")

    const {id} = useParams()

    useEffect(()=>{
        viewBlog()
    },[])
    

    const viewBlog = async()=>{
        const res = await fetch(`/api/blogs/${id}`)
        const blogDetails=await res.json()
        setTitle(blogDetails.title)
        setContent(blogDetails.content)

    }
    return(
        <div className=" min-h-screen flex justify-center items-center flex-col bg-blue-50 px-20">
            <h1 className="font-bold text-3xl mb-5">View Blog Here</h1>
            <div className=" border p-4 rounded shadow border-gray-300 bg-white">
                <h1 className="font-bold text-xl my-5">{title}</h1>
                <p className="text-sm">{content}</p>
            </div>
        </div>
    )
}