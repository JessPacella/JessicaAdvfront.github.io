import React from 'react';

import Card from '../components/Card';
//my contact page, it had card components to display my contact info and social media links
export default function Contact() {
  return (
    <div>
      <h1 style={{ color: '#00d8ff', fontSize: '2rem', fontWeight: 'bold' }}>Contact Page</h1>
      <Card title="Contact Info" description="Feel free to reach out to me via email! My email is n01278536@humber.ca"/>
    <Card title="Social Media" description="Follow me on Twitter @jehpace!"/>
    </div>
  );
}
