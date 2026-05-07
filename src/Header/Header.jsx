import "./Header.css"
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
function Header(){
    const navigate = useNavigate();
    return(
        <>
            <div className="header">
                <div className="logo">
                    <h1>F1 <sup>st</sup> </h1>
                </div>

                <div className="nav-bar">
                    <Link to="/">Home</Link>
                    <Link to="/shop">Shop</Link>
                    <Link to="/about">About us</Link>
                    <Link to="/contact">Contact</Link>

                    <button id="login" 
                    onClick={()=> navigate('/login')}>Log in</button>
                    <button id="get-start"
                    onClick={()=> navigate('/signup')}>Get started--(Free)</button>
                </div>
            </div>
        </>
    );
}

export default Header;