import { connectDB } from "@/lib/mongodb";
import { NextRequest, NextResponse } from "next/server";
import blogs from '@/models/blogModel'

// to get all blogs
export async function GET(req:NextRequest,{params}:{params:Promise<{id:string}>}) {
   try {
        await connectDB()
        const{id} = await params
        const blogDetails = await blogs.findById(id)
        return NextResponse.json(blogDetails,{status:200})
    } catch (error) {
        console.log(error);
        return NextResponse.json(error,{status:500})
    } 
}