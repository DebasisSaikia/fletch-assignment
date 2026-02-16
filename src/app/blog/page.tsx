import Link from "next/link";
import Post from "./components/post";
import { Suspense } from "react";

export default async function Blog() {
    const data =  fetch("https://jsonplaceholder.typicode.com/posts").then(res => res.json());
   
   
    
    
    return (
        <div>
            <Suspense fallback={<div>Loading...</div>}>
            <Post posts={data} />
            </Suspense>
            
        </div>
    );
}