import React from 'react';
import './Work.css';
import { content } from '../content';

const Work = () => {
    return (
        <section id="work" className="work">
            <div className="container">
                <h2 className="section-title">{content.work.title}</h2>
                <div className="projects-grid">
                    {content.work.projects.map((project) => (
                        <div key={project.id} className="project-card">
                            <div className="project-image">
                                {/* Placeholder for actual image */}
                                <div style={{ width: '100%', height: '100%', background: `linear-gradient(45deg, ${project.id % 2 ? '#00f0ff' : '#7000ff'}, #0a0a0f)` }}></div>
                            </div>
                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.desc}</p>
                                <div className="project-tags">
                                    {project.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                                </div>
                                <a href={project.link} className="project-link">View Project</a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Work;
