// ToggleMessage.js
import { useState } from 'react';

// A simple component that toggles the display of a message when the button is clicked
export default function ToggleMessage({ message }) {
  const [show, setShow] = useState(false);

  return (
    <div>
      <button onClick={() => setShow(!show)}>
        {show ? 'Hide Message' : 'Show Message'}
      </button>
      {show && <p>{message}</p>}
    </div>
  );
}
