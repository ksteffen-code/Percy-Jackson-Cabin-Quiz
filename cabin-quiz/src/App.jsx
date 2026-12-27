import { useState } from "react";
import { cabins, questions } from "./quizData";
import logo from "./assets/logo.png";
import "./App.css";

export default function App() {
  return (
    <main>
      <div>
        <img src={logo} alt="Percy Jackson Cabin Quiz Logo" />
        <h1>Which cabin is yours?</h1>
        <p>
          Welcome to Camp Half-Blood! Answer the questions to find out who your
          godly parent is.
        </p>
        <button onClick={() => setStep(0)}>Start your Claiming</button>
        <p className="disclaimer">An unofficial fan quiz.</p>
      </div>
    </main>
  );
}
