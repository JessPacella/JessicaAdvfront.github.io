import Counter from '../components/Counter';
import ToggleMessage from '../components/ToggleMessage';
import ToggleCard from '../components/ToggleCard';
// This is the main page of the website that displays a welcome message, a toggle message component, a toggle card component, and a counter component
export default function Home() {
  return (
    <div>
      <h1 style={{ color: '#00d8ff', fontSize: '2rem', fontWeight: 'bold' }} >Welcome to My Website</h1>
      <ToggleMessage message="Hello! Welcome to my website! Please explore the different sections to learn more about what I've been learning!" />  
      <ToggleCard title="My Assignment One" description="First React Assignment!" />
      <Counter initial={0} />
    </div>
  );
}
