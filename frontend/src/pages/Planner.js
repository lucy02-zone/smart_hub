import React, { useEffect, useState } from "react";
import api from "../services/api";
import "./Planner.css"; 

export default function Planner(){
  const [exams, setExams] = useState([]);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  useEffect(()=>{ api.get("/exams/").then(r=>setExams(r.data)).catch(()=>{}); },[]);
  const createExam = async (e) => {
    e.preventDefault();
    await api.post("/exams/", { name, date });
    setName(""); setDate("");
    const res = await api.get("/exams/"); setExams(res.data);
  };

  return (
    <div style={{padding:20}}>
      <h2>Planner</h2>
      <form onSubmit={createExam}>
        <input placeholder="Exam name" value={name} onChange={(e)=>setName(e.target.value)} />
        <input type="date" value={date} onChange={(e)=>setDate(e.target.value)} />
        <button>Create Exam</button>
      </form>
      <h3>Your Exams</h3>
      <ul>{exams.map(ex => <li key={ex.id}>{ex.name} - {ex.date}</li>)}</ul>
      <p>Next: Add subjects, topics and generate schedules (server-side generation endpoint to be added).</p>
    </div>
  );
}
