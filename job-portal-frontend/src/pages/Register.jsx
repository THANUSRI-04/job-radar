import React, { useState } from "react";
import '../styles/Login.css'
import { Link } from "react-router-dom";
function Register(){
    const [fullName,setFullname] = useState("")
    const[email,setEmail] = useState("");
    const[password,setPassword] = useState("");
    const[confirmPassword,setConfirmPassword] = useState("");

    async function handleRegister(e){
        e.preventDefault();
        
        if(password!=confirmPassword){
            alert("Passwords do not match");
            return;
        }

        try{
            const response = await fetch("http://localhost:5000/api/auth/register",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    fullName,
                    email,
                    password
                })
            });

            const data = await response.json();

            console.log(data);
            if(response.ok){
                alert("Registration successful");

                setFullname("");
                setEmail("");
                setPassword("");
                setConfirmPassword("");
            }else{
                alert(data.message);
            }
        }catch(error){
            console.log("Registration error:",error);
            alert("Unable to connect to Server");
        }
    }
    return (
        <>
            <div className="login-container">

            <form className="login-form" onSubmit={handleRegister}>

                <h1>Create Account</h1>
                <p>Join JobRadar today</p>

            <input type="text"
                placeholder="Enter your full name" 
                value={fullName}
                onChange={(e)=>setFullname(e.target.value)}/>
            <input type="email" 
                placeholder="Enter your email"
                value={email} 
                onChange={(e)=>setEmail(e.target.value)} 
            required />
            <input type="password" 
                placeholder="Enter your password"
                value={password} 
                onChange={(e)=>setPassword(e.target.value)} 
            required />
            <input type="password" 
                placeholder="Confirm your password"
                value={confirmPassword} 
                onChange={(e)=>setConfirmPassword(e.target.value)} 
            required />

            <button type="submit">Register</button>

            <p>Already have an account?<Link to='/login'>Login</Link></p>
            </form>
            </div>
        </>
    );
}

export default Register;
