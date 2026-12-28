export const cabins = {
  zeus: {
    number: 1,
    god: "Zeus",
    color: "#1F4E8C",
    about: "King of the gods, ruler of the sky and lightning.",
    strengths: "Leadership, courage",
    weaknesses: "Pride, carrying too much alone",
    siblings: "Thalia Grace, Jason Grace (son of Jupiter, Zeus's Roman form)",
    tiebreak: "Stepping up when nobody else will lead",
  },
  poseidon: {
    number: 3,
    god: "Poseidon",
    color: "#0E6B73",
    about: "God of the sea, earthquakes and horses.",
    strengths: "Loyalty, adaptability",
    weaknesses: "Temper, stubbornness",
    siblings: "Percy Jackson, Tyson",
    tiebreak: "Sticking by a friend, whatever it costs",
  },
  demeter: {
    number: 4,
    god: "Demeter",
    color: "#3F6B2A",
    about: "Goddess of the harvest and growing things.",
    strengths: "Patience, nurturing",
    weaknesses: "Holding grudges, worrying",
    siblings: "Katie Gardner, Miranda Gardiner, Meg McCaffrey",
    tiebreak: "Helping something small slowly grow",
  },
  ares: {
    number: 5,
    god: "Ares",
    color: "#8C2020",
    about: "God of war.",
    strengths: "Bravery, determination",
    weaknesses: "Quick anger, competitiveness",
    siblings: "Clarisse La Rue, Sherman Yang",
    tiebreak: "Facing a challenge head-on",
  },
  athena: {
    number: 6,
    god: "Athena",
    color: "#4A5568",
    about: "Goddess of wisdom and battle strategy.",
    strengths: "Planning, curiosity",
    weaknesses: "Pride, overthinking",
    siblings: "Annabeth Chase, Malcolm Pace",
    tiebreak: "Solving what nobody else can figure out",
  },
  apollo: {
    number: 7,
    god: "Apollo",
    color: "#8A5A00",
    about: "God of the sun, music, healing and archery.",
    strengths: "Creativity, healing",
    weaknesses: "Showing off, restlessness",
    siblings:
      "Will Solace, Michael Yew, Lee Fletcher, Kayla Knowles, Austin Lake",
    tiebreak: "Lifting someone's spirits with your talent",
  },
  hephaestus: {
    number: 9,
    god: "Hephaestus",
    color: "#8A3B12",
    about: "God of the forge, fire and invention.",
    strengths: "Building, problem solving",
    weaknesses: "Shyness, overworking",
    siblings: "Leo Valdez, Charles Beckendorf, Nyssa Barrera, Harley",
    tiebreak: "Making something useful with your own hands",
  },
  aphrodite: {
    number: 10,
    god: "Aphrodite",
    color: "#97325F",
    about: "Goddess of love and beauty.",
    strengths: "Empathy, persuasion",
    weaknesses: "Self-doubt, worrying what others think",
    siblings: "Piper McLean, Silena Beauregard, Drew Tanaka",
    tiebreak: "Knowing what someone feels before they say it",
  },
  hermes: {
    number: 11,
    god: "Hermes",
    color: "#2F5D50",
    about: "Messenger god and protector of travelers and thieves.",
    strengths: "Quick thinking, friendliness",
    weaknesses: "Mischief, restlessness",
    siblings: "Luke Castellan, Travis Stoll, Connor Stoll, Chris Rodriguez",
    tiebreak: "Talking your way through a tight spot",
  },
  dionysus: {
    number: 12,
    god: "Dionysus",
    color: "#5B2A6E",
    about: "God of wine, festivity and theater.",
    strengths: "Imagination, humor",
    weaknesses: "Moodiness, impulsiveness",
    siblings: "Castor, Pollux",
    tiebreak: "Turning a dull moment into a memorable one",
  },
  hades: {
    number: 13,
    god: "Hades",
    color: "#24212B",
    about: "God of the underworld and its riches.",
    strengths: "Resilience, independence",
    weaknesses: "Isolation, holding grudges",
    siblings: "Nico di Angelo, Bianca di Angelo",
    tiebreak: "Standing on your own when things get dark",
  },
};

export const questions = [
  {
    text: "A younger camper broke a rule to help someone, and you're in charge. What do you do?",
    answers: [
      { text: "Take the blame yourself", cabin: "zeus" },
      { text: "Argue that the rule is the real problem", cabin: "athena" },
      { text: "Make sure nobody can prove anything", cabin: "hermes" },
      {
        text: "Find out why they didn't feel able to ask for help",
        cabin: "demeter",
      },
    ],
  },
  {
    text: "A prophecy says your quest will succeed, but one friend won't come home. What now?",
    answers: [
      { text: "Refuse to accept it and stick beside them", cabin: "poseidon" },
      { text: "Tell them privately and let them choose", cabin: "hades" },
      { text: "Pick apart the wording for a loophole", cabin: "athena" },
      {
        text: "Go, and put yourself in the most dangerous spot",
        cabin: "ares",
      },
    ],
  },
  {
    text: "Someone else is being praised for your idea. What's your move?",
    answers: [
      { text: "Call it out right there", cabin: "ares" },
      { text: "Quietly build something even better", cabin: "hephaestus" },
      {
        text: "Talk to them alone and get them to set the record straight themselves",
        cabin: "aphrodite",
      },
      {
        text: "Praise them so dramatically that it gets suspicious",
        cabin: "dionysus",
      },
    ],
  },
  {
    text: "You can fix one thing at camp that everyone else overlooks. Which?",
    answers: [
      { text: "The gadget that's 'always been broken'", cabin: "ares" },
      { text: "The patch of ground where nothing grows", cabin: "demeter" },
      { text: "The silence after a hard day", cabin: "apollo" },
      { text: "The fact that some people always sit alone", cabin: "hades" },
    ],
  },
  {
    text: "A monster you're fighting suddenly asks for a truce.",
    answers: [
      { text: "Accept, on terms you set", cabin: "zeus" },
      {
        text: "Trust your gut about this particular monster",
        cabin: "poseidon",
      },
      {
        text: "Figure out what it's afraid of, and talk it down from there",
        cabin: "aphrodite",
      },
      {
        text: "Offer a trade and make sure you get the better end of it",
        cabin: "hermes",
      },
    ],
  },
  {
    text: "Which would bother you most?",
    answers: [
      { text: "Being ignored when you know you're right", cabin: "zeus" },
      { text: "Leaving something half finished", cabin: "hephaestus" },
      {
        text: "Being told to stop imagining things and be realistic",
        cabin: "dionysus",
      },
      { text: "Being unable to help someone who's hurting", cabin: "apollo" },
    ],
  },
  {
    text: "A magic door will show you one thing. What do you hope to see?",
    answers: [
      { text: "The truth about someone you lost", cabin: "hades" },
      {
        text: "A place you love, still thriving in 100 years",
        cabin: "demeter",
      },
      { text: "Strangers loving something you made", cabin: "apollo" },
      { text: "Everyone you care about, safe", cabin: "posidon" },
    ],
  },
  {
    text: "The camp celebration is falling flat. What do you do?",
    answers: [
      { text: "Invent a ridiculous new tradition", cabin: "dionysus" },
      { text: "Start a prank that pulls everyone in", cabin: "hermes" },
      {
        text: "Split everyone into two teams and start a rivalry they can't ignore",
        cabin: "ares",
      },
      {
        text: "Pair people up with someone they'd get along with but haven't met yet",
        cabin: "aphrodite",
      },
    ],
  },
  {
    text: "Your quest team can't agree on a route, and time is running out.",
    answers: [
      { text: "Compare the risks and map a backup", cabin: "athena" },
      { text: "Make the call and own the outcome", cabin: "zeus" },
      { text: "Take the sea route you feel sure about", cabin: "poseidon" },
      { text: "Scout the dangerous path yourself", cabin: "ares" },
    ],
  },
  {
    text: "You find a weapon that could end a war but would ruin its user.",
    answers: [
      {
        text: "Write its warning into a song people will remember",
        cabin: "apollo",
      },
      { text: "Take it apart so it can't be rebuilt", cabin: "hephaestus" },
      { text: "Persuade both sides to talk first", cabin: "aphrodite" },
      { text: "Swap it with a convincing fake", cabin: "hermes" },
    ],
  },
  {
    text: "An old enemy is injured and asks to join your quest.",
    answers: [
      { text: "Accept, but limit what they know", cabin: "athena" },
      { text: "Give them one chance to earn their place", cabin: "dionysus" },
      {
        text: "Listen, because you know what being unwanted feels like",
        cabin: "hades",
      },
      { text: "Accept, with a clear oath of loyalty", cabin: "zeus" },
    ],
  },
  {
    text: "Your group is trapped in a maze that rearranges itself.",
    answers: [
      { text: "Track the pattern in the changes", cabin: "athena" },
      { text: "Follow the smell of soil and growing things", cabin: "demeter" },
      { text: "Break through a wall before it moves", cabin: "ares" },
      { text: "Jam the machinery that moves the walls", cabin: "hephaestus" },
    ],
  },
  {
    text: "A friend asks you to lie to protect their secret.",
    answers: [
      {
        text: "Encourage them to tell it, and offer to be there",
        cabin: "aphrodite",
      },
      {
        text: "Change the subject so smoothly nobody notices",
        cabin: "hermes",
      },
      { text: "Play a role that draws all the attention", cabin: "dionysus" },
      { text: "Keep it, without asking anything in return", cabin: "hades" },
    ],
  },

  {
    text: "A village offers its last supplies to help your quest.",
    answers: [
      {
        text: "Take only what you can repay by protecting them",
        cabin: "poseidon",
      },
      { text: "Help them replant before you leave", cabin: "demeter" },
      { text: "Treat their sick in return", cabin: "apollo" },
      { text: "Repair what they need to get by", cabin: "hephaestus" },
    ],
  },
  {
    text: "A spirit will guide you, but only in exchange for a memory.",
    answers: [
      { text: "Offer to share one with it instead", cabin: "aphrodite" },
      { text: "Bargain until it accepts something smaller", cabin: "hermes" },
      { text: "Invent a story so good it takes that", cabin: "dionysus" },
      { text: "Give up a painful one, knowing it shaped you", cabin: "hades" },
    ],
  },
];
