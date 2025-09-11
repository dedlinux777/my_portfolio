import React, { useState } from 'react';
import About from './components/About';
import Interests from './components/Interests';
import Projects from './components/Projects';
import SocialLinks from './components/SocialLinks';
import logo from './logo.svg';
import './App.css';

const gradients = {
  default: 'linear-gradient(135deg, #f8ffae 0%, #43c6ac 100%)',
  about: 'linear-gradient(135deg, #ffdde1 0%, #ee9ca7 100%)',
  interests: 'linear-gradient(135deg, #c2e9fb 0%, #81a4fd 100%)',
  projects: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)',
  social: 'linear-gradient(135deg, #fcb69f 0%, #ffecd2 100%)',
};

function App() {
  const [bgGradient, setBgGradient] = useState(gradients.default);

  return (
    <div
      className="min-vh-100 d-flex flex-column justify-content-center align-items-center"
      style={{ background: bgGradient, transition: 'background 0.8s ease' }}
    >
      <div className="container py-5">
        <h1 className="text-center mb-4 fw-bold" style={{ color: '#2d3436', letterSpacing: '2px' }}>My Portfolio</h1>
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            <div
              className="section-card"
              onMouseEnter={() => setBgGradient(gradients.about)}
              onMouseLeave={() => setBgGradient(gradients.default)}
            >
              <About />
            </div>
            <div
              className="section-card"
              onMouseEnter={() => setBgGradient(gradients.interests)}
              onMouseLeave={() => setBgGradient(gradients.default)}
            >
              <Interests />
            </div>
            <div
              className="section-card"
              onMouseEnter={() => setBgGradient(gradients.projects)}
              onMouseLeave={() => setBgGradient(gradients.default)}
            >
              <Projects />
            </div>
            <div
              className="section-card text-center"
              onMouseEnter={() => setBgGradient(gradients.social)}
              onMouseLeave={() => setBgGradient(gradients.default)}
            >
              <SocialLinks />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
