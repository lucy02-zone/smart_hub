import React, { useState } from "react";
import api, { setAuthToken } from "../services/api";
import "./Auth.css"; 

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post("/token/", { username, password });
      const token = res.data.access;
      setAuthToken(token);
      window.location.href = "/";
    } catch (error) {
      setErr("Invalid credentials");
    }
  };

  return (
    <div style={{padding:20}}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div>
          <input placeholder="username" value={username} onChange={(e)=>setUsername(e.target.value)} />
        </div>
        <div>
          <input placeholder="password" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <button type="submit">Login</button>
      </form>
      {err && <p style={{color:"red"}}>{err}</p>}
    </div>
  );
}
