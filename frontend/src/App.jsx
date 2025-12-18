import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Section from './components/Section';
import Pill from './components/Pill';

const api = axios.create({
  baseURL: '/api'
});

const App = () => {
  const [portfolio, setPortfolio] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/portfolio')
      .then((res) => setPortfolio(res.data))
      .catch(() => setError('Unable to load portfolio. Ensure backend is running.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="page">Loading portfolio...</div>;
  }

  if (error) {
    return <div className="page">{error}</div>;
  }

  const profile = portfolio?.profile;

  return (
    <div className="page">
      <header className="hero">
        <div>
          <p className="name">{profile?.fullName}</p>
          <p className="title">{profile?.title}</p>
          <div className="meta">
            <span>{profile?.location}</span>
            <span>{profile?.phone}</span>
            <span>{profile?.email}</span>
          </div>
          <div className="links">
            <a className="link" href={`mailto:${profile?.email}`}>Email</a>
            <a className="link" href={profile?.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontWeight: 700 }}>Experience</div>
          <div style={{ fontSize: 32, fontWeight: 800, lineHeight: 1 }}>
            +1 yr
          </div>
          <div style={{ opacity: 0.8 }}>Java | Spring Boot | React</div>
        </div>
      </header>

      <Section title="About">
        <p className="card-desc">{profile?.summary}</p>
      </Section>

      <Section title="Skills">
        <div className="grid">
          {portfolio?.skills?.map((skill) => (
            <div key={skill.id} className="card">
              <div className="card-title">{skill.category}</div>
              <div>
                {skill.items.split(',').map((item) => (
                  <Pill key={item.trim()} label={item.trim()} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Experience">
        {portfolio?.experiences?.map((exp) => (
          <div key={exp.id} className="card">
            <div className="card-title">{exp.role}</div>
            <div className="card-sub">{exp.company} — {exp.location}</div>
            <div className="card-date">{exp.startDate} • {exp.endDate}</div>
            <ul style={{ margin: 0, paddingLeft: 18 }}>
              {exp.highlights.split(';').map((h, idx) => (
                <li key={idx}>{h}</li>
              ))}
            </ul>
          </div>
        ))}
      </Section>

      <Section title="Projects">
        <div className="grid">
          {portfolio?.projects?.map((project) => (
            <div key={project.id} className="card">
              <div className="card-title">{project.name}</div>
              <div className="card-sub">{project.techStack}</div>
              <p className="card-desc">{project.description}</p>
              <ul style={{ margin: '6px 0 0', paddingLeft: 18 }}>
                {project.highlights.split(';').map((h, idx) => (
                  <li key={idx}>{h}</li>
                ))}
              </ul>
              <div className="project-links">
                <a className="project-link" href={project.url} target="_blank" rel="noreferrer">View Repo</a>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Education">
        {portfolio?.education?.map((edu) => (
          <div key={edu.id} className="card">
            <div className="card-title">{edu.degree}</div>
            <div className="card-sub">{edu.institution} — {edu.location}</div>
            <div className="card-date">{edu.startDate} • {edu.endDate}</div>
            <div className="card-desc">{edu.score}</div>
          </div>
        ))}
      </Section>

      <footer className="footer">
        Built with Spring Boot + MySQL + React · Dinesh Dhupe
      </footer>
    </div>
  );
};

export default App;

