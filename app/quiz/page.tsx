"use client";
import { useState } from 'react';
import Link from 'next/link';
import confetti from 'canvas-confetti'; // Make sure to npm install canvas-confetti

export default function QuizPage() {
  const [message, setMessage] = useState("");
  const [score, setScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const questions = [
    { text: "What is 5 + 3?", options: [7, 8, 10], answer: 8 },
    { text: "What is 2 + 4?", options: [5, 6, 9], answer: 6 },
    { text: "What is 10 - 5?", options: [3, 5, 8], answer: 5 },
    { text: "What is 3 + 7?", options: [10, 11, 12], answer: 10 }
  ];

  function speak(text : string) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.pitch = 1.2;
    window.speechSynthesis.speak(utterance);
  }

  function checkAnswer(selectedOption : number) {
    if (selectedOption === questions[currentQuestion].answer) {
      const newScore = score + 1;
      setScore(newScore);
      speak("Correct!");
      setMessage("Correct! 🌟");

      setTimeout(() => {
        if (currentQuestion < questions.length - 1) {
          setCurrentQuestion(currentQuestion + 1);
          setMessage("");
        } else {
          // 🎉 WINNER LOGIC
          setIsFinished(true);
          speak("You did it! Great job!");
          
          // Save score to local storage for the Stats page
          localStorage.setItem('mathScore', newScore.toString());

          // Fire Confetti!
          confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 }
          });
        }
      }, 1000);
    } else {
      speak("Try again!");
      setMessage("Oops! Try again! 💪");
    }
  }

  function restartQuiz() {
    setScore(0);
    setCurrentQuestion(0);
    setMessage("");
    setIsFinished(false);
  }

  const progress = (currentQuestion / questions.length) * 100;

  return (
    <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif', maxWidth: '600px', margin: '0 auto' }}>
      
      {/* Progress Bar */}
      <div style={{ width: '100%', backgroundColor: '#eee', borderRadius: '10px', height: '15px', marginBottom: '30px', overflow: 'hidden' }}>
        <div style={{ width: `${progress}%`, backgroundColor: '#6BCB77', height: '100%', transition: 'width 0.5s ease' }} />
      </div>

      <h1 style={{ color: '#4D96FF' }}>Math Adventure! 🚀</h1>
      
      <div style={{ 
        border: '3px solid #f0f0f0', 
        padding: '40px', 
        borderRadius: '30px', 
        boxShadow: '0 10px 20px rgba(0,0,0,0.05)',
        minHeight: '300px' 
      }}>
        {isFinished ? (
          <div>
            <h2 style={{ fontSize: '2.5rem', color: '#6BCB77' }}>All Done! 🎉</h2>
            <p style={{ fontSize: '1.2rem' }}>You earned <strong>{score}</strong> stars!</p>
            <button onClick={restartQuiz} style={{ 
              marginTop: '20px', padding: '15px 40px', fontSize: '1.2rem', 
              backgroundColor: '#FF6B6B', color: 'white', border: 'none', 
              borderRadius: '15px', cursor: 'pointer', fontWeight: 'bold' 
            }}>
              Play Again 🔄
            </button>
          </div>
        ) : (
          <div>
            <p style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{questions[currentQuestion].text}</p>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
              {questions[currentQuestion].options.map((option) => (
                <button 
                  key={option} 
                  onClick={() => checkAnswer(option)} 
                  style={{ 
                    padding: '20px 40px', fontSize: '1.5rem', borderRadius: '20px', 
                    border: '2px solid #4D96FF', backgroundColor: 'white', color: '#4D96FF',
                    fontWeight: 'bold', cursor: 'pointer' 
                  }}
                >
                  {option}
                </button>
              ))}
            </div>
            <h3 style={{ marginTop: '30px', color: message.includes("Correct") ? "#6BCB77" : "#FF6B6B" }}>
              {message}
            </h3>
          </div>
        )}
      </div>

      <Link href="/" style={{ display: 'block', marginTop: '40px', color: '#999', textDecoration: 'none' }}>
        ⬅ Back to Main Menu
      </Link>
    </div>
  );
}