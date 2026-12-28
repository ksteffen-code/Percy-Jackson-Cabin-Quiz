import { useState } from "react";
import { cabins, questions } from "./quizData";
import logo from "./assets/logo.png";
import "./App.css";

export default function App() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState([]);
  const [tieWinner, setTieWinner] = useState(null);

  function choose(cabin) {
    setAnswers([...answers, cabin]);
    setStep(step + 1);
  }

  function restart() {
    setStep(-1);
    setAnswers([]);
    setTieWinner(null);
  }

  if (step === -1) {
    return (
      <main>
        <div>
          <img src={logo} alt="Percy Jackson Cabin Quiz Logo" />
          <h1>Which cabin is yours?</h1>
          <p>
            Welcome to Camp Half-Blood! Answer the questions to find out who
            your godly parent is.
          </p>
          <button onClick={() => setStep(0)}>Start your Claiming</button>
          <p className="disclaimer">An unofficial fan quiz.</p>
        </div>
      </main>
    );
  }

  if (step < questions.length) {
    const question = questions[step];
    return (
      <main>
        <div className="question-container">
          <p>
            Question {step + 1} of {questions.length}
          </p>
          <progress
            value={step + 1}
            max={questions.length}
            aria-label="Quiz progress"
          ></progress>
          <h2>{question.text}</h2>
          {question.answers.map((answer) => (
            <button key={answer.text} onClick={() => choose(answer.cabin)}>
              {answer.text}
            </button>
          ))}
          {/*<button onClick={() => setStep(step + 1)}>Next Question</button>*/}
        </div>
      </main>
    );
  }

  const possible = (id) =>
    questions.filter((q) => q.answers.some((a) => a.cabin === id)).length;
  const score = (id) => answers.filter((a) => a === id).length / possible(id);

  const ranked = Object.keys(cabins).sort((a, b) => score(b) - score(a));
  const tied = ranked.filter((id) => score(id) === score(ranked[0]));

  if (tied.length > 1 && !tieWinner) {
    return (
      <main>
        <div className="question-container">
          <h2>One last choice. Which sounds most like you?</h2>
          {tied.map((id) => (
            <button
              className="answer"
              key={id}
              onClick={() => setTieWinner(id)}
            >
              {cabins[id].tiebreak}
            </button>
          ))}
        </div>
      </main>
    );
  }

  const winner = tieWinner || ranked[0];
  const others = ranked.filter((id) => id !== winner).slice(0, 2);
  const cabin = cabins[winner];

  return (
    <main style={{ background: cabin.color }}>
      <div className="result">
        <p>You belong in</p>
        <span className="badge" style={{ background: cabin.color }}>
          {cabin.number}
        </span>
        <h1>
          Cabin {cabin.number}: {cabin.god}
        </h1>
        <p>{cabin.about}</p>

        <div className="details">
          <section>
            <h2>Strengths</h2>
            <p>{cabin.strengths}</p>
          </section>
          <section>
            <h2>Weaknesses</h2>
            <p>{cabin.weaknesses}</p>
          </section>
          <section>
            <h2>Canon siblings</h2>
            <p>{cabin.siblings}</p>
          </section>
          <section>
            <h2>Top matches</h2>
            <p>{others.map((id) => cabins[id].god).join(", ")}</p>
          </section>
        </div>

        <button onClick={restart}>Retake quiz</button>
      </div>
    </main>
  );
}
