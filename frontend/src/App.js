import React, { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Planner from "./pages/Planner";
import Notes from "./pages/Notes";
import Quiz from "./pages/Quiz";
import Forum from "./pages/Forum";
import Pomodoro from "./pages/Pomodoro";
import { setAuthToken } from "./services/api";

function Protected({ children }) {
  const token = localStorage.getItem("access_token");
  return token ? children : <Navigate to="/login" />;
}

export default function App() {
  useEffect(() => {
    const token = localStorage.getItem("access_token");
    if (token) setAuthToken(token);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/" element={<Protected><Dashboard/></Protected>} />
        <Route path="/planner" element={<Protected><Planner/></Protected>} />
        <Route path="/notes" element={<Protected><Notes/></Protected>} />
        <Route path="/quiz" element={<Protected><Quiz/></Protected>} />
        <Route path="/forum" element={<Protected><Forum/></Protected>} />
        <Route path="/pomodoro" element={<Protected><Pomodoro/></Protected>} />
      </Routes>
    </BrowserRouter>
  );
}
