import React, { useEffect, useState } from "react";
import api from "../services/api";
import "./Notes.css";

export default function Notes(){
  const [notes, setNotes] = useState([]);
  const [title,setTitle]=useState(""); const [body,setBody]=useState("");
  useEffect(()=>{ api.get("/notes/").then(r=>setNotes(r.data)).catch(()=>{}); },[]);
  const create = async (e) => {
    e.preventDefault();
    await api.post("/notes/", { title, body });
    setTitle(""); setBody("");
    const res = await api.get("/notes/"); setNotes(res.data);
  };
  const upvote = async (id) => {
    await api.post(`/notes/${id}/upvote/`);
    const res = await api.get("/notes/"); setNotes(res.data);
  };
  return (
    <div style={{padding:20}}>
      <h2>Notes</h2>
      <form onSubmit={create}>
        <input placeholder="title" value={title} onChange={e=>setTitle(e.target.value)} /><br/>
        <textarea placeholder="markdown body" value={body} onChange={e=>setBody(e.target.value)} /><br/>
        <button>Create Note</button>
      </form>
      <h3>Community Notes</h3>
      <ul>
        {notes.map(n => (
          <li key={n.id}>
            <strong>{n.title}</strong> by {n.user?.username} — upvotes {n.upvotes}
            <div>{n.body_markdown}</div>
            <button onClick={()=>upvote(n.id)}>Upvote</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
