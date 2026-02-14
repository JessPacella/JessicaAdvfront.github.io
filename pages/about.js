// pages/about.js
import ToggleCard from '../components/ToggleCard';
import ToggleImage from '../components/toggleimage';
import Card from '../components/Card';

//This is the about page, i use it to conditionally render info
export default function About() {
  return (
    <div style={{ padding: '1rem' }}>
      <h1 style={{ color: '#00d8ff', fontSize: '2rem', fontWeight: 'bold' }}>About Page</h1>
      <p>This is more information about me while using conditional rendering:</p>
//I toggle information about myself
      <ToggleCard title="Site Owner" description="Jessica Pacella - 1st Year Student" />
      <ToggleCard title="My Interests" description="I'm Jessica Pacella! I am 26 years old and going through my second program. My favorite things to do are reading, writing, and playing video games." />

      <ToggleImage />
    </div>
  );
}
