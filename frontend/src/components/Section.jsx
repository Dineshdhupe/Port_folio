import React from 'react';

const Section = ({ title, children }) => (
  <section className="section">
    <div className="section-header">
      <div className="dot" />
      <h2>{title}</h2>
    </div>
    <div>{children}</div>
  </section>
);

export default Section;

