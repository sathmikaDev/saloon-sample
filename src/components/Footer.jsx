import React from 'react';
import { FaInstagram, FaFacebookF, FaTwitter } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer style={{
            padding: '4rem 0',
            background: 'var(--bg-dark)',
            borderTop: '1px solid var(--border-color)',
            textAlign: 'center'
        }}>
            <div className="container">
                <div style={{
                    marginBottom: '2rem',
                    fontFamily: 'var(--font-heading)',
                    fontSize: '2rem',
                    fontWeight: '700',
                    letterSpacing: '2px'
                }}>
                    BARBER
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem' }}>
                    <a href="#" style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}><FaInstagram /></a>
                    <a href="#" style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}><FaFacebookF /></a>
                    <a href="#" style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}><FaTwitter /></a>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} Barber Shop Template. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
