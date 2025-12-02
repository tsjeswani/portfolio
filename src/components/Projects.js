import React from "react";

const projectList = [
 
  {
    title: "Recipe Manager",
    description: "React app that allows users to add, view, and delete recipes.",
    github: "https://github.com/tsjeswani/Recipe-",
    demo: "https://tsjeswani.github.io/Recipe-/"
  },
  {
    title: "User Management Table",
    description: "React CRUD app to view and delete user records.",
    github: "https://github.com/tsjeswani/Usertable",
    demo: "https://tsjeswani.github.io/Usertable/"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <h2>Projects</h2>

      <div className="project-grid">
        {projectList.map((project, index) => (
          <div className="project-card" key={index}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="btn-group">
              <a href={project.github} target="_blank" rel="noreferrer">
                GitHub
              </a>

              <a href={project.demo} target="_blank" rel="noreferrer">
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
