import {Link} from "react-router-dom";

function Page404() {
    return (
        <main>
            <h2>Page not found</h2>
            <p>Take me to the <Link to="/">home page.</Link></p>
        </main>
    );
}

export default Page404;