import React from 'react';

const socialLinks = [
  { name: 'GitHub', url: 'https://github.com/dedlinux777', icon: 'bi bi-github', color: 'btn-dark' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/harsha-vardhan-n-b09302277/', icon: 'bi bi-linkedin', color: 'btn-primary' },
  { name: 'Twitter', url: 'https://x.com/harshaN88543', icon: 'bi bi-twitter', color: 'btn-info' },
];

function SocialLinks() {
  return (
    <section className="mb-5">
      <h2>Social Media</h2>
      <div className="d-flex flex-wrap gap-2">
        {socialLinks.map((link, idx) => (
          <a
            key={idx}
            href={link.url}
            className={`btn ${link.color} d-flex align-items-center gap-2`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className={link.icon}></i>
            {link.name}
          </a>
        ))}
      </div>
    </section>
  );
}

export default SocialLinks;
