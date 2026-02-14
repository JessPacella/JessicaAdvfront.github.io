// components/ToggleCard.js
import { useState } from 'react';
import styled from 'styled-components';

// A card component that toggles the display of a description when the button is clicked
const CardContainer = styled.div`
  background: #222;
  color: #fff;
  padding: 1rem;
  border-radius: 10px;
  margin: 1rem 0;
  box-shadow: 0 4px 8px rgba(0,0,0,0.3);
`;
//this is where that button lives
const Button = styled.button`
  padding: 0.4rem 0.8rem;
  margin-top: 0.5rem;
  background-color: #111;
  color: #fff;
  border: none;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: #00d8ff;
    color: #000;
  }
`;

export default function ToggleCard({ title, description }) {
  const [show, setShow] = useState(false);

  return (
    <CardContainer>
      <h3>{title}</h3>
      <Button onClick={() => setShow(!show)}>
        {show ? 'Hide Details' : 'Show Details'}
      </Button>
      {show && <p style={{ marginTop: '0.5rem' }}>{description}</p>}
    </CardContainer>
  );
}
