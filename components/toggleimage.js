// components/ToggleImage.js
import { useState } from 'react';
import styled from 'styled-components';

//Toggles an inage of a pink smiley face when the button is clicked
const Image = styled.img`
  max-width: 300px;
  width: 100%;
  margin-top: 1rem;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0,0,0,0.2);
`;
//this is where the button lives
const Button = styled.button`
  padding: 0.4rem 0.8rem;
  margin-top: 1rem;
  background-color: #111;
  color: #fff;
  border: none;
  border-radius: 5px;
  cursor: pointer;

  &:hover {
    background-color: #ff69b4;
    color: #000;
  }
`;
//This is the main function of the toggled image component
export default function ToggleImage() {
  const [show, setShow] = useState(false);

  return (
    <div>
      <Button onClick={() => setShow(!show)}>
        {show ? 'Hide Image' : 'Show Image'}
      </Button>
      {show && <Image src="/images/pinksmiley.png" alt="Pink Smiley" />}
    </div>
  );
}
