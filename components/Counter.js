import { useState } from 'react';

//sets a counter
export default function Counter({ initial = 0 }) {
  const [count, setCount] = useState(initial);
//buttons to increment and decrement the counter
  return (
    <div style={{ margin: '1rem 0', padding: '1rem', background: '#222', borderRadius: '8px' }}>
      <h3 style={{ fontWeight: 'bold', fontSize: '1.2rem', color: '#fff' }}>Example of how a button increments and decrements a counter</h3>
      <p style={{ color: '#fff' }}>Current count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>{' '}
      <button onClick={() => setCount(count - 1)}>Decrement</button>
    </div>
  );
}
