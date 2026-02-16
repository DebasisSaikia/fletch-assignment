import Link from "next/link";

export default function Blog() {
    const posts = [
        {
            id: 1,
            title: "Blog Post 1",
            content: "This is the content of the first blog post."
        },
        {
            id: 2,
            title: "Blog Post 2",
            content: "This is the content of the second blog post."
        },
        {
            id: 3,
            title: "Blog Post 3",
            content: "This is the content of the third blog post."
        },
        {
            id: 4,
            title: "Blog Post 4",
            content: "This is the content of the fourth blog post."
        },
        {
            id: 5,
            title: "Blog Post 5",
            content: "This is the content of the fifth blog post."
        }
    ]
    
    return (
        <div>
            
            {posts.map((post) => (
                <div key={post.id} className="mb-4 p-4 border border-gray-200 rounded-md">
                    <Link href={`/blog/${post.id}`}>{post.title}</Link>
                    <p>{post.content}</p>
                </div>
            ))}
        </div>
    );
}