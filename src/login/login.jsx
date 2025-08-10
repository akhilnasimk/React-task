import React from "react";
import { useRef } from "react";
import {useNavigate} from "react-router-dom"
function Login(){
    let a=useNavigate();
    let email=useRef();
    let pass=useRef();
    return(
        <>
        <div className="login-container">
     <div className="form-wrapper">
       <h2>Login</h2>
       
       <div className="form-group">
         <label>Email</label>
         <input  ref={email}
           type="email" 
           placeholder="Enter your email"
           className="form-input"
         />
       </div>
       
       <div className="form-group">
         <label>Password</label>
         <input ref={pass}
           type="password" 
           placeholder="Enter password"
           className="form-input"
         />
       </div>
       
       <div className="form-group">
         <label className="checkbox-label">
           <input type="checkbox" />
           Remember me
         </label>
       </div>
       
       <button className="submit-btn" onClick={()=>{
        if(email.current.value!="" && pass.current.value!=""){
            a('/Home')
        }
        else{
            alert("fill the form ")
        }
        
        }}>Login</button>
       
       <div className="links">
         <a href="#" className="forgot-link">Forgot password?</a>
         <div className="signup-link">
           Don't have an account? <a href="#">Sign up</a>
         </div>
       </div>
     </div>
   </div>
        </>
    )
}
export default Login