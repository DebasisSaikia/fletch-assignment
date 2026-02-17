// import Link from "next/link";

// export default async function Blog() {
//     const res = await fetch("https://jsonplaceholder.typicode.com/posts");
//     const data = await res.json();
    
    
//     return (
//         <div>
            
//                         {data.map((post:{id: number, title: string, body: string}) => (
//                             <div key={post.id} className="mb-4 p-4 border border-gray-200 rounded-md">
//                                 <Link href={`/blog/${post.id}`} className="text-blue-500 hover:text-blue-700">{post.title}</Link>
//                                 <p>{post.body}</p>
//                             </div>
//             ))}
//         </div>
//     );
// }

import Link from "next/link";
import Post from "./components/post";
import { Suspense } from "react";

export default  function Blog() {
    const data =  fetch("https://jsonplaceholder.typicode.com/posts").then(res => res.json());
   
   
    
    
    return (
        <div>
            <Suspense fallback={<div>Loading...</div>}>
            <Post posts={data} />
            </Suspense>
            
        </div>
    );
}