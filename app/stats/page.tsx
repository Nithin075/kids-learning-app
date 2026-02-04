"use client";
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function StatsPage() {
  const [mathScore, setMathScore] = useState(0);

  // Load the score when the page opens
  useEffect(() => {
    const savedScore = localStorage.getItem('mathScore');
    if (savedScore) {
      setMathScore(parseInt(savedScore));
    }
  }, []);

  // Determine which medal to show based on score
  const getMedal = () => {
    if (mathScore >= 10) return "🥇 Gold";
    if (mathScore >= 5) return "🥈 Silver";
    if (mathScore > 0) return "🥉 Bronze";
    return "🥚 No medals yet";
  };

  return (
    <div style={{ padding: '40px', textAlign: 'center', fontFamily: 'sans-serif', backgroundColor: '#fdfdfd', minHeight: '100vh' }}>
      <Link href="/" style={{ color: '#4D96FF', textDecoration: 'none', fontWeight: 'bold' }}>⬅ Back to Adventure Hub</Link>
      
      <h1 style={{ fontSize: '3rem', color: '#333', marginTop: '30px' }}>Your Achievements 🏆</h1>

      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', marginTop: '40px', flexWrap: 'wrap' }}>
        
        {/* Math Progress Card */}
        <div style={{ 
          padding: '40px', borderRadius: '30px', backgroundColor: 'white', 
          border: '3px solid #4D96FF', width: '250px', boxShadow: '0 10px 20px rgba(0,0,0,0.05)' 
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '10px' }}>🔢</div>
          <h2 style={{ color: '#4D96FF' }}>Math Master</h2>
          <p style={{ fontSize: '1.2rem', color: '#666' }}>Total Stars Earned:</p>
          <p style={{ fontSize: '3rem', fontWeight: 'bold', margin: '10px 0' }}>{mathScore}</p>
          <div style={{ backgroundColor: '#eef6ff', padding: '10px', borderRadius: '15px', fontWeight: 'bold' }}>
            Rank: {getMedal()}
          </div>
        </div>

        {/* Animals Card (Locked) */}
        <div style={{ 
          padding: '40px', borderRadius: '30px', backgroundColor: '#fafafa', 
          border: '3px solid #ddd', width: '250px', color: '#999' 
        }}>
          <div style={{ fontSize: '4rem', marginBottom: '10px', filter: 'grayscale(1)' }}>🦁</div>
          <h2>Animal Expert</h2>
          <p>Coming Soon!</p>
        </div>
      </div>

      <button 
        onClick={() => { localStorage.clear(); setMathScore(0); }}
        style={{ marginTop: '60px', color: '#ff6b6b', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
      >
        Reset All Progress
      </button>
    </div>
  );
}