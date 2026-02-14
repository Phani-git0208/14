import { useState } from "react";
import "./App.css";

const quiz = [
  {
    question: "Where are u now ",
    options: ["on ur bed ", "hall", "dont know"],
    correct: "dont know",
    success: `In my heart ❤️

You are the only one living there.
Not for a moment, not for a season,
but forever.

No one else can take that place,
because it was made only for you.
Every beat of my heart whispers your name. 💖`
  },
  {
    question: "When did i first talk to you ",
    options: ["dec 11", "dec 2", "dec 3"],
    correct: "dec 2",
    success: `December 2 ❤️

it did not go as planned but ok it left sooooo good that i still cant forget ur eyes staring at me as i stumble while speaking
i felt like they are talking to me 
Talking to you was
the best decision my heart ever made. 💖`
  },
  {
    question: "Who likes the other more? ❤️",
    options: ["You", "Me", "Both but mostly me 😆"],
    correct: "Both but mostly me 😆",
    success: `Hehe 😌

Maybe we both do...
but I know one thing for sure —

My heart chose you without hesitation.
Without fear.
Without conditions.

And every single day,
it keeps choosing you again. 💕`
  },
  {
    question: "What are we? 💑",
    options: ["Friends 🙄", "Soulmates 💖", "Enemies 😤"],
    correct: "Soulmates 💖",
    success: `Soulmates 💖

Not by accident.
Not by chance.
But by destiny.

Two hearts that somehow found each other
in this huge world.

You and me —
not perfect,
but perfectly meant. 💞`
  },
  {
    question: "Will you be my Valentine forever? 💍💘",
    options: ["Yes ❤️", "No 🙄", "Let me think 🤔"],
    correct: "Yes ❤️",
    success: `Forever ❤️

Not just for today.
Not just for this year.
But in every moment we share.

I choose you in every lifetime,
in every version of this universe.

You are my peace,
my happiness,
my person.

And I will always choose you. 💖`,
    final: true
  }
];

function App() {
  const [step, setStep] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [positions, setPositions] = useState({});
  const [locked, setLocked] = useState(false);

  const current = quiz[step];

  const moveButton = (index) => {
    const randomX = Math.random() * 250 - 125;
    const randomY = Math.random() * 150 - 75;

    setPositions((prev) => ({
      ...prev,
      [index]: {
        transform: `translate(${randomX}px, ${randomY}px)`
      }
    }));
  };

  const handleClick = (option, index) => {
    if (locked) return;

    if (option === current.correct) {
      setFeedback(current.success);
      setLocked(true);

      setTimeout(() => {
        setFeedback("");
        setLocked(false);
        setPositions({});
        setStep(step + 1);
      }, 15000);
    } else {
      setFeedback("😜NOPE!");
    }
  };

  if (step >= quiz.length) {
    return (
      <div className="final-screen">
        <h1>💖 You Passed My Love Test 💖</h1>
        <p>I promise to always choose you ❤️</p>
      </div>
    );
  }

  return (
    <div className="background">
      <div className="card">
        <div className="progress">
          Question {step + 1} / {quiz.length}
        </div>

        <h1>{current.question}</h1>

        <div className="buttons">
          {current.options.map((option, index) => (
            <button
              key={index}
              className="btn"
              style={positions[index]}
              onMouseEnter={() => {
                if (current.final && option !== current.correct) {
                  moveButton(index);
                }
              }}
              onClick={() => handleClick(option, index)}
            >
              {option}
            </button>
          ))}
        </div>

        {feedback && <p className="feedback">{feedback}</p>}
      </div>
    </div>
  );
}

export default App;




