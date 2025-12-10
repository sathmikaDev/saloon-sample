import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <header id="home" style={{
            height: '100vh',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            overflow: 'hidden'
        }}>
            {/* Background with Overlay */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                backgroundImage: 'url("https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                zIndex: -2
            }}></div>
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(to right, rgba(10,10,10,0.9) 0%, rgba(10,10,10,0.6) 50%, rgba(10,10,10,0.4) 100%)',
                zIndex: -1
            }}></div>

            <div className="container">
                <div style={{ maxWidth: '800px' }}>
                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        style={{
                            fontSize: 'clamp(3rem, 5vw, 5rem)',
                            marginBottom: '1.5rem',
                            lineHeight: 1.1
                        }}
                    >
                        Own your style<br />
                        <span className="text-accent" style={{ fontStyle: 'italic' }}>embrace your power</span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                        style={{
                            fontSize: '1.1rem',
                            color: 'var(--text-secondary)',
                            marginBottom: '2.5rem',
                            maxWidth: '500px'
                        }}
                    >
                        Ultimate grooming for the modern man. Look and feel your best with our skilled stylists and premium products.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                        style={{ display: 'flex', gap: '1rem' }}
                    >
                        <a href="#services" className="btn btn-primary">Our Services</a>
                        <a href="#contact" className="btn btn-outline">Book Appointment</a>
                    </motion.div>

                    {/* Quick Info */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        style={{
                            marginTop: '4rem',
                            display: 'flex',
                            gap: '3rem',
                            borderTop: '1px solid rgba(255,255,255,0.1)',
                            paddingTop: '2rem'
                        }}
                    >
                        <div>
                            <span className="text-accent" style={{ fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Location</span>
                            <p>123 Main Street, Cityville</p>
                        </div>
                        <div>
                            <span className="text-accent" style={{ fontSize: '0.8rem', letterSpacing: '1px', textTransform: 'uppercase' }}>Open Hours</span>
                            <p>Mon - Fri: 9am - 8pm</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </header>
    );
};

export default Hero;
