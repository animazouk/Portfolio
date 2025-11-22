import React from 'react';
import './Hero.css';
import { content } from '../content';

const Hero = () => {
    return (
        <section id="hero" className="hero">
            <div className="hero-content">
                <h1 className="hero-title">
                    {content.hero.title.split(' ').slice(0, -2).join(' ')} <span className="gradient-text">{content.hero.title.split(' ').slice(-2).join(' ')}</span>
                </h1>
                <p className="hero-subtitle">
                    {content.hero.subtitle}
                </p>
                <div className="hero-cta">
                    <button className="btn btn-primary">{content.hero.ctaPrimary}</button>
                    <button className="btn btn-secondary">{content.hero.ctaSecondary}</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
