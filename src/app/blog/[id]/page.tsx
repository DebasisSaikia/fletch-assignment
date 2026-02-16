const BlogPost = async({ params }: { params: { id: string } }) => {
   const { id } = await params;
   console.log(id);
    // const post = posts.find((post) => post.id === parseInt(params.id));
    return (
        <div>
            <h1>Blog Post {id}</h1>
        </div>
    );
}

export default BlogPost;