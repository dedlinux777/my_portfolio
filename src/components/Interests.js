import React from 'react';

const interests = [
  { name: 'Cybersecurity', icon: 'bi bi-shield-lock' },
  { name: 'Python Automation', icon: 'bi bi-terminal' },
  { name: 'Web Development (React and Python-Flask)', icon: 'bi bi-laptop' },
  { name: 'API Development & Integration', icon: 'bi bi-diagram-3' },
  { name: 'Problem Solving & DSA', icon: 'bi bi-lightbulb' },
  { name: 'Open Source Contributions', icon: 'bi bi-github' },
];

function Interests() {
  return (
    <section className="mb-5">
      <h2>Skills & Interests</h2>
      <div className="row">
        {interests.map((interest, idx) => (
          <div className="col-6 col-md-4 mb-3" key={idx}>
            <div className="card h-100 text-center shadow-sm">
              <div className="card-body">
                <i className={`${interest.icon} mb-2`} style={{ fontSize: '2rem' }}></i>
                <div>{interest.name}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Interests;
