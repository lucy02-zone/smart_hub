import React, { useState, useEffect, useRef } from "react";
import api from "../services/api";
import "./Pomodoro.css";

export default function Pomodoro(){
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(25*60);
  const timerRef = useRef(null);

  useEffect(()=> {
    if(running){
      timerRef.current = setInterval(()=> setSeconds(s => s-1), 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [running]);

  useEffect(()=>{
    if(seconds <= 0 && running){
      setRunning(false);
      setSeconds(25*60);
      // log session to server
      api.post("/pomodoro/", { start_time: new Date().toISOString(), end_time: new Date().toISOString(), completed: true });
      alert("Session Completed!");
    }
  }, [seconds, running]);

  return (
    <div style={{padding:20}}>
      <h2>Pomodoro</h2>
      <div style={{fontSize:48}}>{Math.floor(seconds/60).toString().padStart(2,"0")}:{(seconds%60).toString().padStart(2,"0")}</div>
      <button onClick={()=>setRunning(r=>!r)}>{running? "Pause":"Start"}</button>
      <button onClick={()=>{ setSeconds(25*60); setRunning(false); }}>Reset</button>
    </div>
  );
}
