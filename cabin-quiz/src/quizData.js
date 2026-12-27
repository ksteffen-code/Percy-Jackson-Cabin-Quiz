export const cabins = {
  athena: { number: 6, god: "Athena", about: "Goddess of wisdom and battle strategy.", strengths: "Planning, curiosity", weaknesses: "Pride, overthinking", siblings: "Annabeth Chase, Malcolm Pace" },
  ares: { number: 5, god: "Ares", about: "God of war.", strengths: "Bravery, determination", weaknesses: "Quick anger, competitiveness", siblings: "Clarisse La Rue, Sherman Yang" },
  hermes: { number: 11, god: "Hermes", about: "Messenger god and protector of travelers.", strengths: "Quick thinking, friendliness", weaknesses: "Mischief, restlessness", siblings: "Luke Castellan, Travis Stoll, Connor Stoll" },
};

export const questions = [
  { text: "A monster crashes through the dining area. What do you do?",
    answers: [
      { text: "Make a plan before anyone moves", cabin: "athena" },
      { text: "Charge in and figure it out on the way", cabin: "ares" },
      { text: "Crack a joke and look for a shortcut", cabin: "hermes" },
    ] },
  { text: "Pick something to take on a quest.",
    answers: [
      { text: "A map", cabin: "athena" },
      { text: "A shield", cabin: "ares" },
      { text: "A pair of fast shoes", cabin: "hermes" },
    ] },
  { text: "What do your friends count on you for?",
    answers: [
      { text: "Good advice", cabin: "athena" },
      { text: "Backing them up", cabin: "ares" },
      { text: "Making things fun", cabin: "hermes" },
    ] },
];