"use client";
import Link from 'next/link';

export default function Home() {
  const features = [
    { 
      title: "Math Quiz", 
      desc: "Practice adding and subtracting!", 
      icon: "🧮", 
      path: "/quiz", 
      color: "#4D96FF" 
    },
    { 
      title: "Animal Discovery", 
      desc: "Meet friends from the jungle!", 
      icon: "🦁", 
      path: "/discovery", 
      color: "#FF9F43" 
    },
    { 
      title: "Audiobooks", 
      desc: "Listen to magical stories.", 
      icon: "📚", 
      path: "/stories", 
      color: "#6BCB77" 
    },
    { 
      title: "My Stats", 
      desc: "See your high scores!", 
      icon: "📈", 
      path: "/stats", 
      color: "#9b59b6" 
    }
  ];

  return (
    <div style={{ 
      padding: '40px', fontFamily: 'sans-serif', textAlign: 'center', 
      backgroundColor: '#f8f9fa', minHeight: '100vh' 
    }}>
      <h1 style={{ fontSize: '3.5rem', color: '#333', marginBottom: '10px' }}>
        Kids Learning Hub 🌟
      </h1>
      <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '50px' }}>
        What do you want to learn today?
      </p>

      <div style={{ 
        display: 'flex', flexWrap: 'wrap', justifyContent: 'center', 
        gap: '25px', maxWidth: '1100px', margin: '0 auto' 
      }}>
        {features.map((item) => (
          <Link href={item.path} key={item.title} style={{ textDecoration: 'none' }}>
            <div style={{ 
              width: '240px', padding: '30px', borderRadius: '30px', 
              backgroundColor: 'white', border: `4px solid ${item.color}`,
              boxShadow: '0 10px 0px rgba(0,0,0,0.05)', transition: 'all 0.2s',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-8px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <div style={{ fontSize: '4.5rem', marginBottom: '15px' }}>{item.icon}</div>
              <h2 style={{ color: item.color, margin: '10px 0' }}>{item.title}</h2>
              <p style={{ color: '#777' }}>{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}