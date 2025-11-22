import React from 'react';

const Footer = () => {
    return (
        <footer style={{
            padding: '2rem',
            textAlign: 'center',
            color: 'var(--text-muted)',
            borderTop: '1px solid rgba(255,255,255,0.05)',
            background: 'var(--bg-dark)'
        }}>
            <p>&copy; {new Date().getFullYear()} Digital Alchemist. All rights reserved.</p>
        </footer>
    );
};

export default Footer;
