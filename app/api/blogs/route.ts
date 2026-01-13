import { connectDB } from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import blogs from '@/models/blogModel'

// to add blog
export async function POST(req:NextRequest) {
    try {
        await connectDB()
        const body = await req.json()
        const newBlog = await blogs.create(body)
        return NextResponse.json(newBlog,{status:201})
    } catch (error) {
        console.log(error);
        return NextResponse.json(error,{status:500})
    }
    
}
// to get all blogs
export async function GET() {
   try {
        await connectDB()
        const newBlog = await blogs.find()
        return NextResponse.json(newBlog,{status:200})
    } catch (error) {
        console.log(error);
        return NextResponse.json(error,{status:500})
    } 
}