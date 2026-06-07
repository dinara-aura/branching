import React from 'react';

const WarMovies = () => {
  return (
    <div style={{ color: 'white', padding: '20px' }}>
      <h1 style={{ color: '#6366f1' }}>Harbiy Filmlar (War Movies)</h1>
      <p>Tarixiy va jangovar harbiy filmlar to'plami bu yerda joylashadi.</p>
      <div className="movie-grid" style={{ display: 'flex', gap: '20px', marginTop: '20px' }}>
        
        <div style={{ border: '1px solid #444', padding: '10px', borderRadius: '8px' }}>
          <h3>Saving Private Ryan</h3>
          <button style={{ background: '#6366f1', color: '#fff', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>
            Ko'rish
          </button>
        </div>
      </div>
    </div>
  );
};


export default WarMovies;