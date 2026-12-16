import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';

export default function App() {
  let clubName="Tennis Club";
  let title="Welcome to Tennis Club";
  let menuItems = ["Home", "About", "Programs", "Contact"];
  let description="Play, train and improve your tennis skills with our friendly community."
  let features = [
  {
    title: "Professional Coaching",
    description: "Learn from experienced tennis coaches."
  },
  {
    title: "Modern Courts",
    description: "Train on high-quality tennis courts."
  },
  {
    title: "Fitness Training",
    description: "Improve your strength and fitness."
  }
];
let footerText="© 2026 Tennis Club. All rights reserved."
  return (
     <div>
            <Navbar name={clubName} menu={menuItems}/>
             <Hero title={title} description={description} />
              <Features features={features} />
            <Footer footerText={footerText} /> 
        </div>
  )
}
