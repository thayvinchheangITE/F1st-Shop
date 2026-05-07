import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import "./About.css"


function About(){
    return(
        <>
            <Header/>

            <div className="about-us">

                <div className="about-banner-1">
                    <img src="https://www.rupp.edu.kh/assets/logo.svg" alt="" />
                    <div className="about-text-0">
                        <h1>About Us</h1>
                        <p>Hi! We are Information Technology Engineering (ITE) students at the Faculty of Engineering (FE).
                            This website is one of our early projects as we develop our skills. We are focusing on Frontend Development to create beautiful and functional user interfaces.
                            Our goal is to continue build more website. Stay tuned for more projects coming soon!</p>
                            <button id="contact-me">Contact Us</button>
                    </div>
                </div>

                <div className="banner-1-text">
                    <div className="about-text">
                        <h1>Why we create this?</h1>
                        <p>This platform was built as a frontend concept for a modern sports equipment store.
                            We believe that sports like running and football are more than just hobbies—they
                             are essential for a healthy lifestyle. Our goal was to design a clean, intuitive
                             interface that makes finding the right gear easy and inspiring. Through this project, 
                             we are showcasing our ability to build functional, user-centered web applications.
                        </p>
                    </div>
                    <img src="https://thumblr.uniid.it/images/1765195031-ikke-navngivet-1.2e16d0ba.fill-600x750.jpg" alt="" />
                </div>

                <div className="about-banner-1">
                    <img src="https://cdn-icons-png.flaticon.com/256/10648/10648342.png" alt="" />
                    <div className="about-text-0">
                        <h1>Our Mission</h1>
                        <p>
                            Our mission is to bridge the gap between high-performance sports 
                            gear and the people who need it. We aim to provide a seamless digital 
                            experience for athletes to find the tools they need to succeed."
                        </p>
                    </div>
                </div>

            </div>
            
            <Footer/>
        </>
    );
}

export default About;