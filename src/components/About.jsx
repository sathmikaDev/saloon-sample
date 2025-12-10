import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
    return (
        <section id="about" className="section" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container" style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4rem',
                flexWrap: 'wrap'
            }}>
                <motion.div
                    style={{ flex: '1 1 500px' }}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Experience the Difference</h2>
                    <div className="line" style={{ width: '60px', height: '3px', background: 'var(--accent-gold)', marginBottom: '2rem' }}></div>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1.1rem' }}>
                        We believe grooming is an art form. Our barbers aren't just cutting hair; they're crafting confidence.
                        We combine traditional techniques with modern styling to give you a look that is uniquely yours.
                    </p>

                    <div style={{ display: 'grid', gap: '2rem' }}>
                        <div style={{ display: 'flex', gap: '1.5rem' }}>
                            <span style={{ fontSize: '3rem', color: 'rgba(255,255,255,0.1)', fontWeight: '700', lineHeight: 1 }}>01</span>
                            <div>
                                <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>Expert Barbers</h4>
                                <p style={{ color: 'var(--text-secondary)' }}>Years of experience and continuous training.</p>
                            </div>
                        </div>
                        <div style={{ display: 'flex', gap: '1.5rem' }}>
                            <span style={{ fontSize: '3rem', color: 'rgba(255,255,255,0.1)', fontWeight: '700', lineHeight: 1 }}>02</span>
                            <div>
                                <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>Premium Products</h4>
                                <p style={{ color: 'var(--text-secondary)' }}>We use only the best for your hair and skin.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    style={{ flex: '1 1 400px' }}
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div style={{ position: 'relative' }}>
                        <img
                            src="https://images.unsplash.com/photo-1532710093739-9470acff878f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                            alt="Barber shop vibe"
                            style={{ width: '100%', borderRadius: '5px' }}
                        />
                        <div style={{
                            position: 'absolute',
                            bottom: '-20px',
                            right: '-20px',
                            width: '100%',
                            height: '100%',
                            border: '2px solid var(--accent-gold)',
                            zIndex: -1,
                            borderRadius: '5px'
                        }}></div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
