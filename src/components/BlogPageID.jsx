import {Link, useParams} from "react-router-dom";
import blogdata from "../constants/data.json";
import formatDate from "../helpers/dateConverter.js";

function BlogPageID() {
    const {id} = useParams();

    const specificBlog = blogdata.find((blog) => {
        return blog.id === Number(id);
    })

    return (
        <>
            <h1>{specificBlog.title} ({specificBlog.readTime} minuten)</h1>
            <h3>{specificBlog.subtitle}</h3>
            <p>Geschreven door {specificBlog.author} op {formatDate(specificBlog.created)}</p>
            <p>{specificBlog.content}</p>
            <p>{specificBlog.comments} reacties - {specificBlog.shares} keer gedeeld</p>
            <p><Link to="/overviewblogs">Terug naar de overzichtspagina</Link></p>
        </>
    )
}
export default BlogPageID;