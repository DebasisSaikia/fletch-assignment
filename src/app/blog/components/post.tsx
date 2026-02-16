"use client";
import Link from "next/link";
import { use } from "react";

const Post=({posts}:{posts: {id: number, title: string, body: string}[]} ) => { 
    const data = use(posts);
    
    return (
        <div>
            
            {data?.map((post:{id: number, title: string, body: string}) => (
                <div key={post.id} className="mb-4 p-4 border border-gray-200 rounded-md">
                    <Link href={`/blog/${post.id}`} className="text-blue-500 hover:text-blue-700">{post.title}</Link>
                    <p>{post.body}</p>
                </div>
            ))}
        </div>
    );
}

export default Post;