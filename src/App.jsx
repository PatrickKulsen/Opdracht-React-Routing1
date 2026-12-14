import './App.css'
import {Route, Routes} from 'react-router-dom'
import Home from './pages/Home/Home.jsx'
import Blogpage from './pages/Blogpage/Blogpage.jsx'
import OverviewBlogs from "./pages/OverviewBlogs/OverviewBlogs.jsx";
import Page404 from './pages/Page404/Page404.jsx'
import Navigation from './components/Navigation.jsx'
import BlogPageID from "./components/BlogPageID.jsx";


function App() {
    return (
        <>
            <Navigation/>
            <Routes>
                <Route path="/" element={<Home/>} />
                <Route path="/blogpage" element={<Blogpage/>} />
                <Route path="/overviewblogs" element={<OverviewBlogs/>} />
                <Route path="*" element={<Page404/>} />
                <Route path="/posts/:id" element={<BlogPageID/>} />
            </Routes>

        </>
    )
}

export default App;


// https://github.com/hogeschoolnovi/frontend-react-blog-part2