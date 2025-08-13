import React, { useState, useEffect } from "react";
import "../Component/Login.css";
import axios from 'axios'
import { useNavigate } from "react-router-dom";



function Login() {
  const [activeTab, setActiveTab] = useState("login");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [username, setusername] = useState("");
  const [loginMsg, setLoginMsg] = useState("");
  const [signupMsg, setSignupMsg] = useState("");
  const navigate = useNavigate();

  const handleTab = (tab) => {
    setActiveTab(tab);
    setLoginMsg("");
    setSignupMsg("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (email && password) {
      const data = await axios.get('http://localhost:8000/user/login', {
        params: {
          email: email,
          password: password
        }
      })
      console.log("The login data", data.status)
      if (data.status == 201) {
        navigate('/home',{
      state:{
        siorsu:"Login",
      }
    })
      } else {
        setLoginMsg("UnAuthorised");
      }

    } else {
      setLoginMsg("Invalid credentials!");
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    if(username&& email && password){
  const data=await axios.post('http://localhost:8000/user/signup',{
           username:username,
        email:email,
        password:password
  })
  if(data.status==201){
    navigate('/home',{
      state:{
        siorsu:"Signup",
      }
    });
  }else{
    setSignupMsg('Unauthorised');
  }
    }else{
      setSignupMsg("Invalid credentials");
    }
  }

    return (
      <div className="main-bg">
        <main id="main-container">
          <div className="auth-card" id="authCard">
            <h1>🔒 Secure User Authentication</h1>
            <div id="formTabs">
              <button
                className={`tab ${activeTab === "login" ? "active" : ""}`}
                onClick={() => handleTab("login")}
              >
                Login
              </button>
              <button
                className={`tab ${activeTab === "signup" ? "active" : ""}`}
                onClick={() => handleTab("signup")}
              >
                Sign up
              </button>
            </div>
            {/* Login Form */}
            <form
              id="loginForm"
              className="auth-form"
              style={{ display: activeTab === "login" ? "flex" : "none" }}
              autoComplete="off"
              onSubmit={handleLogin}
            >
              <input
                type="text"
                placeholder="Email"
                required
                value={email}
                onChange={(e) => { setemail(e.target.value) }}
              />
              <input
                type="password"
                placeholder="Password"
                required
                value={password}
                onChange={(e) => { setpassword(e.target.value) }}
              />
              <button type="submit" >Login</button>
              <div id="loginMsg" className="msg">{loginMsg}</div>
            </form>
            {/* Sign Up Form */}
            <form
              id="signupForm"
              className="auth-form"
              style={{ display: activeTab === "signup" ? "flex" : "none" }}
              autoComplete="off"
              onSubmit={handleSignup}
            >
              <input
                type="text"
                placeholder="New Username"
                required
                value={username}
                onChange={(e) => { setusername(e.target.value) }}
              />
              <input
                type="email"
                placeholder="example@gmail.com"
                required
                value={email}
                onChange={(e) => { setemail(e.target.value) }}
              />
              <input
                type="password"
                placeholder="New Password"
                required
                value={password}
                onChange={(e) => { setpassword(e.target.value) }}
              />
              <button type="submit">Sign Up</button>
              <div id="signupMsg" className="msg">{signupMsg}</div>
            </form>
          </div>
        </main>
        <footer>
          <small>Task by Prodigy Infotech | Design by You</small>
        </footer>
      </div>
    );
  }

  export default Login;


