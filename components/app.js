import React from 'react';
import Navbar from './Navbar';

// component for my app layout, including the navbar and main content area
const App = ({ children }) => {
    return (
        <div>
            <Navbar />
            <main style={{ padding: '2rem' }}>
            {children}
            </main>
        </div>
    );
};

export default App; 