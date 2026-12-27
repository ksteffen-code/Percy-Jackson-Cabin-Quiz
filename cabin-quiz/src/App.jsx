import { useState } from "react";
import { cabins, questions } from "./quizData";
import logo from "./assets/logo.png";
import "./App.css";

export default function App() {
  const [step, setStep] = useState(-1);
  const [answers, setAnswers] = useState([]);

  function choose(cabin) {
    setAnswers([...answers, cabin]);
    setStep(step + 1);
  }

  function reset() {
    setStep(-1);
    setAnswers([]);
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
          <progress value={step + 1} max={questions.length} aria-label="Quiz progress"></progress>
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

  /*return (
    <main>
      <h1>Your Cabin is {cabins[step].name}</h1>
      <p>{cabins[step].description}</p>
      <button onClick={reset}>Restart Quiz</button>
    </main>
  );*/
}
