import React from 'react';
import './Skills.css';
import { content } from '../content';

const Skills = () => {
    return (
        <section id="skills" className="skills">
            <div className="container">
                <h2 className="section-title">{content.skills.title}</h2>
                <div className="skills-grid">
                    {content.skills.categories.map((skill, index) => (
                        <div key={index} className="skill-category">
                            <h3>{skill.name}</h3>
                            <div className="skill-list">
                                {skill.items.map((item) => (
                                    <span key={item} className="skill-item">{item}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
