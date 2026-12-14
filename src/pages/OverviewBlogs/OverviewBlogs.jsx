import blogdata from "../../constants/data.json";
import {Link} from "react-router-dom";

function OverviewBlogs () {

    return (
        <>
           <h1>Blogposts</h1>

            {blogdata.map((blog) => (
                <section key={blog.id}>

                    <h2>
                        <Link to={`/posts/${blog.id}`}>{blog.title}</Link> ({blog.author})
                    </h2>

                    <p>
                        {blog.comments} reacties -
                        {blog.shares} keer gedeeld
                    </p>
                </section>
            ))}
        </>

    )
}

export default OverviewBlogs;