import React from 'react';

function About() {
  return (
    <section className="mb-5">
      <div className="row align-items-center">
        {/* <div className="col-md-3 text-center mb-3 mb-md-0">
          <img
            src="https://via.placeholder.com/120"
            alt="Profile"
            className="rounded-circle img-fluid shadow"
          />
        </div> */}
        <div className="col-md-9">
          <h2>About Me</h2>
          <p className="lead">
            Hi, I'm <strong>Harsha Vardhan</strong>, a Computer Science & Cybersecurity student at UVCE.
            I am passionate about cybersecurity, web development, and automation. I enjoy building tools,
            learning new technologies, and working on practical projects that improve security and efficiency.
          </p>
        </div>
      </div>
    </section>
  );
}

export default About;
