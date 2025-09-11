import React from 'react';

const projects = [
  {
    title: 'Security Assessment Tool',
    description:
      'Python-based tool for port scanning, banner grabbing, vulnerability detection, log analysis, and password strength checks.',
    tags: ['Python', 'Sockets', 'Threading', 'Vulners API'],
    link: 'https://github.com/dedlinux777/security_assessment_tool',
  },  
  {
    title: 'Info Gathering Tool',
    description:
      'Command-line OSINT tool for automating domain/IP reconnaissance using WHOIS, DNS, Shodan, and Censys APIs.',
    tags: ['Python', 'Shodan API', 'OSINT'],
    link: 'https://github.com/dedlinux777/Info_gathering',
  },
  {
    title: 'SSH-Paramiko-Toolkit',
    description:
      'Python toolkit for automating SSH brute-force, key-pair generation, and remote command execution using Paramiko.',
    tags: ['Python', 'Paramiko', 'SSH', 'Automation'],
    link: 'https://github.com/dedlinux777/ssh-paramiko-toolkit',
  }
];

function Projects() {
  return (
    <section className="mb-5">
      <h2>Projects</h2>
      <div className="row">
        {projects.map((project, idx) => (
          <div className="col-md-6 mb-4" key={idx}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{project.title}</h5>
                <p className="card-text">{project.description}</p>
                <div className="mb-2">
                  {project.tags.map((tag, i) => (
                    <span className="tag-label" key={i}>
                      {tag}
                    </span>
                  ))}
                </div>
                {project.link && (
                  <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-outline-primary">
                    View Project
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
