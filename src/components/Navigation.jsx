
import {NavLink} from "react-router-dom";
import logo from '../assets/logo-white.png';
import './Navigation.css';

function Navigation () {
    return (
        <nav className="navbar">
            <img src={logo} alt="Company logo"/>

            <ul>
                <li><NavLink to="/" className="default-link">Home</NavLink></li>
                <li><NavLink to="/overviewblogs" className="default-link">Alle posts</NavLink></li>
                <li><NavLink to="/blogpage" className="default-link">Nieuwe post maken</NavLink></li>
            </ul>
        </nav>
    )
}

export default Navigation;