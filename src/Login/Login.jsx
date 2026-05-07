import { Link } from "react-router-dom";
import Header from "../Header/Header";
import "./Login.css"


function Login(){  
    return(
        <>
            <Header/>
            <div className="login">
                <div className="login-card">
                    <div className="span">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>

                    <h3>Welcomeback to F1<sup>st</sup></h3>
                    
                    <label>Username</label>
                    <input type="text" />

                    <label>Password</label>
                    <input type="password" />

                    <button>Login</button>

                    <p>Don't have account?<Link to="">Sign Up</Link> </p>
                </div>
            </div>
        </>
    );
}

export default Login;