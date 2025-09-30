import React, { useEffect, useState } from "react";
import api from "../services/api";
import "./Forum.css"; 

export default function Forum(){
  const [questions, setQuestions] = useState([]);
  const [text, setText] = useState("");

  useEffect(()=>{ api.get("/forum/questions/").then(r=>setQuestions(r.data)).catch(()=>{}); },[]);
  const postQ = async (e) => {
    e.preventDefault();
    await api.post("/forum/questions/", { text });
    setText("");
    const res = await api.get("/forum/questions/"); setQuestions(res.data);
  };

  return (
    <div style={{padding:20}}>
      <h2>Forum</h2>
      <form onSubmit={postQ}>
        <textarea value={text} onChange={e=>setText(e.target.value)} />
        <button>Post Question</button>
      </form>
      <ul>
        {questions.map(q=> (
          <li key={q.id}>
            {q.text} — by {q.user}
          </li>
        ))}
      </ul>
    </div>
  );
}
