"use client";
import Link from "next/link";
import { use } from "react";
import { useFormStatus } from "react-dom";

const Post=({posts}:{posts: {id: number, title: string, body: string}[]} ) => { 
    const data = use(posts);

    const {pending} =useFormStatus();

    const handleSubmit = async (formData: FormData) => {
        const title = formData.get("title");
        const body = formData.get("body");
        console.log(title, body);
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            body: JSON.stringify({ title, body }),
        });
        const newData = await response.json();
        console.log(newData);
    }
    console.log(pending);
    
    return (
        <div>

            <form action={handleSubmit}>
                <input type="text" name="title" placeholder="Title" />
                <input type="text" name="body" placeholder="Body" />
                <button type="submit" disabled={pending}>{pending ? "Adding..." : "Add Post"}</button>
            </form>
            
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