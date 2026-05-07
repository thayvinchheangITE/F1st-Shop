import "./Footer.css"

function Footer(){
    return(
        <div className="footer">
            <div className="about">
                <h3>ABOUT</h3>
                <p>Privacy Policy</p>
                <p>Terms of Use</p>
                <p>About Cookies</p>
                <p>Accessibility</p>
            </div>
            <div className="support">
                <h3>Support</h3> 
                <p>Contact Us</p>
                <p>Training and Support</p>
                <p>DMCA & Reporting Piracy</p>
                <p>Site Map</p>            
            </div>
            <div className="contact">
                <h3>Contact</h3>
                <p>Email: thayvinchheang101@gmail.com</p>
                <p>Phone number: 0968732014</p>
                <p>Telegram: Thay Vinchhxeang</p>
                <p></p>
            </div>
            <div className="subscribe">
                <h3>Subscribe Now!</h3>
                <p>Subscribe now to explore more!</p>
                <div className="sub-button">
                    <input type="text" placeholder="Email address"/>
                    <button>Subscribe</button>
                </div>

                <div className="copyright">
                    <p>&copy; 2026 Your F1<sup>st</sup> Shop. All rights reserved.</p>
                </div>
            </div>
        </div>
    );
}

export default Footer;