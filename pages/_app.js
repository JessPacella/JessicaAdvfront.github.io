// pages/_app.js
import '../styles/globals.css';
import Navbar from '../components/Navbar';

export default function MyApp({ Component, pageProps }) {
  return (
    <>
      <Navbar />
      <main style={{ maxWidth: '1200px', margin: '0 auto', padding: '1rem' }}>
        <Component {...pageProps} />
      </main>
    </>
  );
}
