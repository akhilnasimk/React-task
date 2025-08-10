import React from "react";
import "./home.css"
function Home(){
    return(
        <>
         <div className="home-container">
     <header className="header">
       <div className="nav">
         <h1 className="logo">MyApp</h1>
         <div className="nav-links">
           <a href="#">Home</a>
           <a href="#">About</a>
           <a href="#">Services</a>
           <a href="#">Contact</a>
         </div>
         <div className="auth-buttons">
           <button className="login-btn">Login</button>
           <button className="signup-btn">Sign Up</button>
         </div>
       </div>
     </header>

     <section className="hero">
       <div className="hero-content">
         <h2>Welcome to Our Platform</h2>
         <p>Build amazing things with our simple and powerful tools</p>
         <button className="cta-button">Get Started</button>
       </div>
     </section>

     <section className="features">
       <h3>Why Choose Us?</h3>
       <div className="feature-grid">
         <div className="feature-card">
           <h4>Fast</h4>
           <p>Lightning quick performance</p>
         </div>
         <div className="feature-card">
           <h4>Secure</h4>
           <p>Your data is always safe</p>
         </div>
         <div className="feature-card">
           <h4>Easy</h4>
           <p>Simple to use interface</p>
         </div>
       </div>
     </section>

     <footer className="footer">
       <p>&copy; 2024 MyApp. All rights reserved.</p>
     </footer>
   </div>
        </>
    )
}
export default Home