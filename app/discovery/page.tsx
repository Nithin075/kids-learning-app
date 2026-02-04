"use client";
import { useState } from 'react'; // Added useState
import Link from 'next/link';

export default function DiscoveryPage() {
  const [searchTerm, setSearchTerm] = useState(""); // Track what is typed

  const animals = [
    { name: "Lion", emoji: "🦁", sound: "The Lion says Roar!" },
    { name: "Elephant", emoji: "🐘", sound: "The Elephant says Pawoooo!" },
    { name: "Monkey", emoji: "🐒", sound: "The Monkey says Ooh ooh aah aah!" },
    { name: "Panda", emoji: "🐼", sound: "The Panda loves bamboo!" },
    { name: "Tiger", emoji: "🐯", sound: "The Tiger is a big cat!" },
    { name: "Penguin", emoji: "🐧", sound: "The Penguin waddles on ice!" },
  ];

  function speak(text : string) {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.pitch = 1.2;
    window.speechSynthesis.speak(utterance);
  }

  // LOGIC: Create a filtered list based on the search term
  const filteredAnimals = animals.filter(animal => 
    animal.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <Link href="/" style={{ color: '#4D96FF', textDecoration: 'none' }}>⬅ Back to Home</Link>
      
      <h1 style={{ fontSize: '2.5rem', color: '#FF9F43', margin: '20px 0' }}>Animal Discovery 🌿</h1>

      {/* 1. THE SEARCH BOX */}
      <input 
        type="text" 
        placeholder="Search for an animal..." 
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ 
          padding: '15px', 
          width: '80%', 
          maxWidth: '400px', 
          borderRadius: '25px', 
          border: '2px solid #FF9F43',
          fontSize: '1rem',
          marginBottom: '30px',
          outline: 'none'
        }}
      />

      {/* 2. THE GRID (Now using filteredAnimals) */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', 
        gap: '20px'
      }}>
        {filteredAnimals.length > 0 ? (
          filteredAnimals.map((animal) => (
            <div 
              key={animal.name}
              onClick={() => speak(animal.sound)}
              style={{ 
                backgroundColor: '#f9f9f9', padding: '30px', borderRadius: '20px', 
                cursor: 'pointer', border: '2px solid #eee'
              }}
            >
              <div style={{ fontSize: '4rem' }}>{animal.emoji}</div>
              <div style={{ fontWeight: 'bold' }}>{animal.name}</div>
            </div>
          ))
        ) : (
          <p style={{ gridColumn: '1 / -1', fontSize: '1.2rem', color: '#999' }}>
            No animals found! Try searching for something else. 🔍
          </p>
        )}
      </div>
    </div>
  );
}