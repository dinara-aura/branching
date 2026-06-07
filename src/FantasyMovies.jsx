import React from 'react';

const FantasyMovies = (e) => {
  return (
    <div style={{ color: 'white', padding: '20px' }}>
      <h1 style={{ color: '#6366f1' }}>Fantastik Filmlar (Fantasy Movies)</h1>
      <p>Sehrli olamlar va sarguzashtlarga boy filmlar ro'yxati.</p>
      <div className="movie-grid" style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
      
        <div style={{ border: '1px solid #444', padding: '10px', borderRadius: '8px' }}>
          <h3>Harry Potter</h3>
          <button onClick={href="https://go.junior-it.uz"} style={{ background: '#6366f1', color: '#fff', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>
            Ko'rish
          </button>
          
        </div>
      </div>
    </div>
  );
};

export default FantasyMovies;