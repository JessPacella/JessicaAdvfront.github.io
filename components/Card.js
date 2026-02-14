import React from "react";
// this is a reusable card component that can be used to display information in a consistent format across the app
export default function Card({ title, description }) {
    return (
        <div style={{ border: '1px solid #ccc', 
        borderRadius: '8px', 
        padding: '1rem', 
        margin: '1rem 0',
        background: '#222',
        color: '#fff',
        boxShadow: '0 4px 8px rgba(0,0,0,0.3)'
        }}>
            <h2 style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>{title}</h2>
            <p>{description}</p>
        </div>
    );
}