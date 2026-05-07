import Header from "../Header/Header";
import './Signup.css'

function Signup(){
    return(
        <>
            <Header/>
            <div className="signup">
                <div className="span">
                        <span></span>
                        <span></span>
                        <span></span>
                </div>
                <h3>Welcome to F1<sup>st</sup></h3>
                <label>Username</label>
                <input type="text" />
                <label>Email</label>
                <input type="email" />
                <label>Password</label>
                <input type="password" />
                <button id="signup-btn">Sign up</button>
                <p>Already have an account? <a href="/login">Log in</a></p>
            </div>
        
        </>
    );
}

export default Signup;