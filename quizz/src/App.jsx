import logo from './logo.svg';
import './App.css';

import questions from "./data/questions.json";
import { useState } from "react";


function App() {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [started, setStarted] = useState(false);
  const [selected, setSelected] = useState(null);

  const q = questions[current];
  
  if (!started) {
    return (
      <div>
        <h1>Bienvenido al Quiz</h1>
        <p>Responde las preguntas y comprueba tus conocimientos.</p>
        <p>Tendrás varias opciones y solo una es correcta.</p>

        <button onClick={() => setStarted(true)}>
          Start
        </button>
      </div>
    );
  }

  if (current >= questions.length) { //END GAME
    return (
      <div className="container">
        <h2>Tu puntuación: {score}</h2>
        <button onClick={() => {
          setCurrent(0);
          setScore(0);
          setStarted(false);
        }}>
          Volver a empezar
        </button>
      </div>
    );
  }

  function handleAnswer(option) { //CHECK CORRECT ANSWER
    setSelected(option);
    if (option === q.answer) {
      setScore(score + 10);
    }
    setTimeout(() => {
      setCurrent(current + 1);
      setSelected(null);
    }, 1000);
  }

  return (
  <div className="container">
    <h2>{q.question}</h2>

    {q.options.map((option) => {
      let className = "";

      if (selected) {
        if (option === q.answer) {
          className = "correct";
        } else if (option === selected) {
          className = "wrong";
        }
      }

      return (
        <button
          key={option}
          onClick={() => handleAnswer(option)}
          className={className}
          disabled={selected !== null}
        >
          {option}
        </button>
      );
    })}
  </div>
);
}

export default App;
