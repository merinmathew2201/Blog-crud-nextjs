"use client"
import Link from "next/link";
import { useEffect, useState } from "react";

interface Blog{
  _id:string,
  title:string,
  content:string;
}

export default function Home() {
  const [blogs,setBlogs] = useState([])

  console.log(blogs);
  

  useEffect(()=>{
    getAllBlogs()
  },[])

  const getAllBlogs = async()=>{
    const res = await fetch('/api/blogs')
    setBlogs(await res.json())
  }
  return (
    <main className="min-h-screen bg-blue-50 p-10">
      <div>
        <h1 className="font-bold text-2xl  mb-6 text-center">Simple Blog App</h1>
        <Link href={'/add'} className="p-2 bg-blue-500 text-white rounded">+ ADD BLOG</Link>
      </div>

      <div className="grid grid-cols-4 gap-4 mt-10">
        {/* duplicated */}
        {blogs?.length>0?
        blogs?.map((blog:Blog)=>(
          <div key={blog?._id} className="shadow rounded border bg-white border-gray-200 p-4">
            <div className="flex justify-between items-center">
              <h1 className="font-bold ">{blog?.title}</h1>
              <Link href={`/blogs/${blog?._id}`} className="text-blue-400">View Blog</Link>
            </div>
        </div>
        ))
        
        :
          <p className="font-bold px-8">Please Add Blogs...</p>
          }
      </div>
    </main>
  );
}
