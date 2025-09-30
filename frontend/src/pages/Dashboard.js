import React, { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "./Dashboard.css";

export default function Dashboard(){
  const [exams, setExams] = useState([]);
  useEffect(() => {
    api.get("/exams/").then(res => setExams(res.data)).catch(()=>{});
  },[]);
  return (
    <div style={{padding:20}}>
      <h1>Dashboard</h1>
      <nav>
        <Link to="/planner">Planner</Link> | <Link to="/notes">Notes</Link> | <Link to="/quiz">Quiz</Link> | <Link to="/forum">Forum</Link> | <Link to="/pomodoro">Pomodoro</Link>
      </nav>
      <h3>Your Exams</h3>
      <ul>
        {exams.map(e => <li key={e.id}>{e.name} — {e.date}</li>)}
      </ul>
    </div>
  );
}
