import { useState } from "react";
import { cabins, questions } from "./quizData";
import "./App.css";

export default function App() {
  return (
    <main>
      <img src="logo.png" alt="Percy Jackson Cabin Quiz Logo" />
      <div>
        <p>
          Welcome to Camp Half-Blood! Take the quiz to find your godly parent.
        </p>
        <h1>Which cabin is yours?</h1>
        <button onClick={() => setStep(0)}>Begin the sorting</button>
      </div>
    </main>
  );
}
