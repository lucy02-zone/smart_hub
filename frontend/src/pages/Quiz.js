import React, { useEffect, useState } from "react";
import api from "../services/api";
import "./Quiz.css";

export default function Quiz(){
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [topic, setTopic] = useState("");
  const loadQuiz = async () => {
    if(!topic) return alert("set topic id");
    const res = await api.get(`/quiz/get_quiz/?topic=${topic}`);
    setQuestions(res.data);
  };
  const submit = async () => {
    const res = await api.post("/quiz/submit/", { topic, answers });
    alert("Score: " + res.data.score);
  };
  return (
    <div style={{padding:20}}>
      <h2>Quiz</h2>
      <input placeholder="Topic ID" value={topic} onChange={e=>setTopic(e.target.value)} />
      <button onClick={loadQuiz}>Load Quiz</button>
      <div>
        {questions.map(q => (
          <div key={q.id}>
            <p>{q.text}</p>
            {["option_a","option_b","option_c","option_d"].map(k => (
              <div key={k}>
                <label>
                  <input type="radio" name={`q${q.id}`} onChange={()=>setAnswers({...answers, [q.id]: k.endsWith("a") ? "A" : k.endsWith("b") ? "B" : k.endsWith("c") ? "C" : "D"})} />
                  {q[k]}
                </label>
              </div>
            ))}
          </div>
        ))}
      </div>
      <button onClick={submit}>Submit</button>
    </div>
  );
}
