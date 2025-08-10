import React from "react";
import './reg.css';
import {useNavigate} from "react-router-dom"
import { useRef } from "react";

function Reg(){
    let navi=useNavigate()
    let name=useRef();
    let email=useRef();
    let pass=useRef();
    let confirm=useRef();
    return(<>
    <div className="registration-container">
     <div className="form-wrapper">
       <h2>Create Account</h2>
       
       <div className="form-group">
         <label>Full Name</label>
         <input ref={name}
           type="text" 
           placeholder="Enter your name"
           className="form-input"
         />
       </div>
       
       <div className="form-group">
         <label>Email Address</label>
         <input  ref={email}
           type="email" 
           placeholder="your@email.com"
           className="form-input"
         />
       </div>
       
       <div className="form-group">
         <label>Password</label>
         <input  ref={pass}
           type="password" 
           placeholder="Create password"
           className="form-input"
         />
       </div>
       
       <div className="form-group">
         <label>Confirm Password</label>
         <input ref={confirm}
           type="password" 
           placeholder="Repeat password"
           className="form-input"
         />
       </div>
       
       <button className="submit-btn" onClick={()=>{
         if(email.current.value!="" && pass.current.value!=""){
            navi('/Login')
        }
        else{
            alert("fill the form ")
        }
        }}
        >Sign Up</button>
       
       <div className="login-link">
         Already have an account? <a href="#">Login here</a>
       </div>
     </div>
   </div>
    </>)
}
export default Reg