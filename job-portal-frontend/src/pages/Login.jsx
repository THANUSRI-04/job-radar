import React, { useState } from "react";
import '../styles/Login.css'
import { Link, useNavigate } from "react-router-dom";
function Login({setIsLoggedIn}){

    const navigate = useNavigate();

    const[email,setEmail] = useState("");
    const[password,setPassword] = useState("");

    async function handleLogin(e){
        e.preventDefault();
        try{
            const response = await fetch("http://localhost:5000/api/auth/login",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    email,
                    password
                })
            })

        const data = await response.json();

        if(response.ok){
            //alert("Login successful");

            localStorage.setItem("token",data.token);

            setIsLoggedIn(true);

            navigate("/dashboard");

            setEmail("");
            setPassword("");
        }else{
            alert(data.message);
        }
        }catch(error){
            console.log("Login failed:",error);
            alert("Unable to connect to server");
        }
    }
    return (
        <>
            <div className="login-container">

            <form className="login-form" onSubmit={handleLogin}>

                <h1>Welcome Back!</h1>
                <p>Login to your JobRadar account</p>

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

            <button type="submit">Login</button>

            <p>Don't have an account?<Link to='/register'>Register</Link></p>
            </form>
            </div>
        </>
    );
}

export default Login;