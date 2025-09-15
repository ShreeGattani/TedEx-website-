import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '20px' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center', paddingTop: '100px' }}>
        <h1 style={{ fontSize: '4rem', color: 'white', marginBottom: '20px', fontWeight: 'bold' }}>
          TEDx University
        </h1>
        <p style={{ fontSize: '1.5rem', color: 'white', marginBottom: '40px', opacity: 0.9 }}>
          Through The Looking Glass
        </p>
        <p style={{ fontSize: '1.2rem', color: 'white', marginBottom: '40px', opacity: 0.8, maxWidth: '600px', margin: '0 auto 40px' }}>
          Join us for an extraordinary journey where ideas meet innovation, 
          and conversations spark transformation.
        </p>
        
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link to="/tickets" style={{
            backgroundColor: 'white',
            color: '#667eea',
            padding: '15px 30px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}>
            Get Your Tickets
          </Link>
          <Link to="/about" style={{
            border: '2px solid white',
            color: 'white',
            padding: '15px 30px',
            borderRadius: '8px',
            textDecoration: 'none',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}>
            Learn More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Home;