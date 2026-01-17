import React, { useState } from 'react';

function App() {
  const [initial, setInitial] = useState('');
  const [boxes, setBoxes] = useState([0, 0, 0, 0]);
  const [started, setStarted] = useState(false);

  const colors = ['#9b59b6', '#e67e22', '#27ae60', '#ecf0f1'];
  const names = ['Violet (A)', 'Orange (B)', 'Green (C)', 'White (D)'];

  const initializeBoxes = () => {
    const val = parseInt(initial);
    if (val > 0) {
      setBoxes([val, val * 2, val * 4, val * 8]);
      setStarted(true);
    }
  };

  const choice1 = () => setBoxes(boxes.map(b => b * 2));

  const choice2 = () => {
    const sum = boxes[0] + boxes[1] + boxes[2];
    setBoxes([0, 0, 0, boxes[3] + sum]);
  };

  const choice3 = () => {
    setBoxes([0, boxes[0] + boxes[1], 0, boxes[2] + boxes[3]]);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', padding: '20px', fontFamily: 'Arial' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', background: 'white', borderRadius: '20px', padding: '40px' }}>
        <h1 style={{ textAlign: 'center', color: '#667eea' }}>Four Box Ball Game</h1>

        {!started ? (
          <div style={{ textAlign: 'center' }}>
            <input
              type="number"
              value={initial}
              onChange={(e) => setInitial(e.target.value)}
              placeholder="Enter initial value"
              style={{ padding: '12px', fontSize: '16px', border: '2px solid #ddd', borderRadius: '8px', marginRight: '10px' }}
            />
            <button onClick={initializeBoxes} style={{ padding: '12px 24px', background: '#667eea', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
              Start Game
            </button>
          </div>
        ) : (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px', marginBottom: '30px' }}>
              {boxes.map((count, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ width: '100%', height: '150px', background: colors[i], borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '36px', fontWeight: 'bold', marginBottom: '10px' }}>
                    {count}
                  </div>
                  <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#333' }}>{names[i]}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px' }}>
              <button onClick={choice1} style={{ padding: '12px 24px', background: '#27ae60', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                Choice 1: Double All
              </button>
              <button onClick={choice2} style={{ padding: '12px 24px', background: '#e67e22', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                Choice 2: Move A,B,C→D
              </button>
              <button onClick={choice3} style={{ padding: '12px 24px', background: '#9b59b6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }}>
                Choice 3: Odd→Even
              </button>
            </div>

            <button onClick={() => setStarted(false)} style={{ width: '100%', padding: '12px', background: '#e74c3c', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }}>
              Reset Game
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;