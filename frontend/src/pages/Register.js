import React, { useState } from "react";
import api from "../services/api";
import "./Auth.css"; 

export default function Register(){
  const [username,setUsername]=useState("");
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const [msg,setMsg]=useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try{
      const res = await api.post("/register/register/", { username, email, password });
      setMsg("Registered. Please login.");
      setUsername(""); setEmail(""); setPassword("");
    }catch(err){
      setMsg("Error registering");
    }
  };

  return (
    <div style={{padding:20}}>
      <h2>Register</h2>
      <form onSubmit={submit}>
        <input placeholder="username" value={username} onChange={(e)=>setUsername(e.target.value)} /><br/>
        <input placeholder="email" value={email} onChange={(e)=>setEmail(e.target.value)} /><br/>
        <input placeholder="password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} /><br/>
        <button type="submit">Register</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}
