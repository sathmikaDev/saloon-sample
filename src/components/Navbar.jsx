import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import '../index.css';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Services', href: '#services' },
        { name: 'Pricing', href: '#pricing' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'About', href: '#about' },
    ];

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                zIndex: 1000,
                padding: scrolled ? '1rem 0' : '1.5rem 0',
                background: scrolled ? 'rgba(10, 10, 10, 0.95)' : 'transparent',
                backdropFilter: scrolled ? 'blur(10px)' : 'none',
                transition: 'all 0.3s ease',
                borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : 'none'
            }}
        >
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <a href="#" className="logo" style={{ fontSize: '1.5rem', fontWeight: '700', letterSpacing: '2px', fontFamily: 'var(--font-heading)' }}>
                    BARBER
                </a>

                {/* Desktop Menu */}
                <ul className="nav-links desktop-only" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    {navLinks.map((link) => (
                        <li key={link.name}>
                            <a href={link.href} style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px' }}>{link.name}</a>
                        </li>
                    ))}
                    <li>
                        <a href="#contact" className="btn btn-primary" style={{ padding: '0.5rem 1.5rem', fontSize: '0.8rem' }}>Book Now</a>
                    </li>
                </ul>

                {/* Mobile Menu Button */}
                <button
                    className="mobile-menu-btn mobile-only"
                    onClick={() => setIsOpen(!isOpen)}
                    style={{ fontSize: '1.5rem', color: 'var(--text-primary)', display: 'none' }}
                >
                    {isOpen ? <FaTimes /> : <FaBars />}
                </button>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            className="mobile-menu"
                            initial={{ opacity: 0, x: '100%' }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: '100%' }}
                            transition={{ type: 'tween' }}
                            style={{
                                position: 'fixed',
                                top: 0,
                                right: 0,
                                height: '100vh',
                                width: '100%',
                                background: 'var(--bg-dark)',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'center',
                                alignItems: 'center',
                                zIndex: 999
                            }}
                        >
                            <button
                                onClick={() => setIsOpen(false)}
                                style={{ position: 'absolute', top: '2rem', right: '2rem', fontSize: '2rem', color: 'var(--text-primary)' }}
                            >
                                <FaTimes />
                            </button>
                            <ul style={{ display: 'flex', flexDirection: 'column', gap: '2rem', textAlign: 'center', fontSize: '1.5rem' }}>
                                {navLinks.map((link) => (
                                    <li key={link.name}>
                                        <a href={link.href} onClick={() => setIsOpen(false)}>{link.name}</a>
                                    </li>
                                ))}
                                <li><a href="#contact" className="btn btn-primary" onClick={() => setIsOpen(false)}>Book Now</a></li>
                            </ul>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <style>{`
        @media (max-width: 768px) {
          .desktop-only { display: none !important; }
          .mobile-only { display: block !important; }
        }
      `}</style>
        </motion.nav>
    );
};

export default Navbar;
