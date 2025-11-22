import React from 'react';
import './Contact.css';
import { content } from '../content';

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="container">
                <h2 className="section-title">{content.contact.title}</h2>
                <form className="contact-form">
                    <div className="form-group">
                        <label>Name</label>
                        <input type="text" className="form-input" placeholder="John Doe" />
                    </div>
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" className="form-input" placeholder="john@example.com" />
                    </div>
                    <div className="form-group">
                        <label>Message</label>
                        <textarea className="form-textarea" placeholder="Tell me about your project..."></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>Send Message</button>
                </form>

                <div className="social-links">
                    {content.contact.socials.map((social) => (
                        <a key={social.name} href={social.url} className="social-link">{social.name}</a>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Contact;
