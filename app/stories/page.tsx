"use client";
import { useState } from 'react';
import Link from 'next/link';

export default function StoriesPage() {
  const [isReading, setIsReading] = useState(false);

  const story = {
    title: "The Brave Little Robot 🤖",
    content: [
      "Once upon a time, there was a small robot named Sparky.",
      "Sparky lived in a big city made of shiny silver gears.",
      "One day, Sparky found a tiny flower growing in the metal.",
      "He decided to protect the flower and show it to everyone!",
      "All the robots learned that even small things are important."
    ]
  };

  // The Voice Engine
  function startReading() {
    // Cancel any current speech first
    window.speechSynthesis.cancel();

    const fullText = story.content.join(" ");
    const utterance = new SpeechSynthesisUtterance(fullText);
    
    utterance.pitch = 1.2;
    utterance.rate = 0.9; // Slightly slower for kids to follow along

    utterance.onstart = () => setIsReading(true);
    utterance.onend = () => setIsReading(false);

    window.speechSynthesis.speak(utterance);
  }

  function stopReading() {
    window.speechSynthesis.cancel();
    setIsReading(false);
  }

  return (
    <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif', maxWidth: '700px', margin: '0 auto' }}>
      <Link href="/" style={{ color: '#4D96FF', textDecoration: 'none', fontWeight: 'bold' }}>⬅ Back to Hub</Link>
      
      <h1 style={{ fontSize: '2.5rem', color: '#6BCB77', marginTop: '20px' }}>{story.title}</h1>
      
      <div style={{ 
        backgroundColor: '#fff', 
        padding: '40px', 
        borderRadius: '30px', 
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
        textAlign: 'left',
        marginTop: '20px'
      }}>
        {story.content.map((line, index) => (
          <p key={index} style={{ fontSize: '1.4rem', lineHeight: '1.6', color: '#444' }}>
            {line}
          </p>
        ))}
      </div>

      <div style={{ marginTop: '30px' }}>
        {!isReading ? (
          <button 
            onClick={startReading}
            style={{ 
              padding: '20px 50px', fontSize: '1.2rem', borderRadius: '50px', 
              backgroundColor: '#6BCB77', color: 'white', border: 'none', cursor: 'pointer',
              fontWeight: 'bold', boxShadow: '0 5px 0 #4da859'
            }}
          >
            Play Story ▶️
          </button>
        ) : (
          <button 
            onClick={stopReading}
            style={{ 
              padding: '20px 50px', fontSize: '1.2rem', borderRadius: '50px', 
              backgroundColor: '#FF6B6B', color: 'white', border: 'none', cursor: 'pointer',
              fontWeight: 'bold', boxShadow: '0 5px 0 #d9534f'
            }}
          >
            Stop Reading ⏹
          </button>
        )}
      </div>
    </div>
  );
}