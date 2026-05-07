import "./Contact.css"
import Footer from "../Footer/Footer";
import Header from "../Header/Header";


function Contact(){
    return(
        <>  
            <Header/>
            <div className="contact">
                <div className="contact-card">
                    <img src="https://www.orange-business.com/sites/default/files/illustration-obs---cloud---reseau.png" alt="" />
                    <div className="contact-text">
                        <h2>Contact Us</h2>
                        <p>We hope you enjoy your experience
                            on our website! Our team works hard 
                            to keep things perfect, but we know 
                            mistakes can happen. If you spot an error
                            or have an idea to make us better, please 
                            reach out. We are here for you 24/7 and 
                            always love hearing from our community.
                        </p>
                        <button>Contact Us</button>
                    </div>
                </div>

                <div className="contact-card-2">
                    <div className="contact-text-2">
                        <h2>Hot Service</h2>
                        <p>
                            We hope you enjoy your experience on our website! Our team works hard 
                            to keep things perfect, but we know that minor mistakes can sometimes 
                            happen. Your feedback is incredibly valuable to us as we continue to 
                            improve our platform and services. 
                        </p>
                        <p>
                            If you spot an error, have a technical question, or simply have an 
                            idea to make us better, please don't hesitate to reach out. We are 
                            available for you 24/7 and always love hearing from our community.
                        </p>
                        <button>Hot Service</button>
                    </div>
                    <img src="https://i.pinimg.com/originals/b0/70/33/b070338a8e39c6840e7f4e6396b70dd7.jpg" alt="" />
                </div>

                <div className="contact-banner">
                    <h2>Need Help?</h2>
                    <p>If you need an imergency contact you can contact us now!</p>
                    <div className="button">
                        <button>Phone Call?</button>
                        <button>Live Chat?</button>
                    </div>
                </div>
            </div>
            <Footer/>
        </>
    );
}

export default Contact;