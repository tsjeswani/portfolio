import React from "react";

const skills = ["HTML", "CSS", "JavaScript", "React", "Node.js", "MySQL", "Git"];

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <span className="skill-box" key={index}>{skill}</span>
        ))}
      </div>
    </section>
  );
}
