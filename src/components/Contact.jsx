import React from 'react';
import { motion } from 'framer-motion';

const Contact = () => {
    return (
        <section id="contact" className="section" style={{ background: 'var(--bg-tertiary)' }}>
            <div className="container">
                <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '4rem',
                    justifyContent: 'space-between'
                }}>
                    {/* Contact Info */}
                    <motion.div
                        style={{ flex: '1 1 400px' }}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="section-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
                            <h2>Get in Touch</h2>
                            <div className="line" style={{ margin: '0 0 1rem' }}></div>
                            <p style={{ color: 'var(--text-secondary)' }}>Ready for your new look? Book online or give us a call.</p>
                        </div>

                        <div style={{ display: 'grid', gap: '2rem' }}>
                            <div>
                                <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>Address</h4>
                                <p>123 Main Street, Cityville,<br />Stateburg, 98765</p>
                            </div>
                            <div style={{ display: 'flex', gap: '2rem' }}>
                                <div>
                                    <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>Phone</h4>
                                    <p><a href="tel:+15551234567" style={{ textDecoration: 'none' }}>(555) 123-4567</a></p>
                                </div>
                                <div>
                                    <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>Email</h4>
                                    <p><a href="mailto:info@barbershop.com" style={{ textDecoration: 'none' }}>info@barbershop.com</a></p>
                                </div>
                            </div>
                            <div>
                                <h4 style={{ color: 'var(--accent-gold)', marginBottom: '0.5rem' }}>Hours</h4>
                                <p>Mon - Fri: 9:00am - 8:30pm</p>
                                <p>Sat: 10:00am - 6:30pm</p>
                                <p>Sun: Closed</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.form
                        style={{ flex: '1 1 400px' }}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        onSubmit={(e) => e.preventDefault()}
                    >
                        <div style={{ marginBottom: '1.5rem' }}>
                            <input
                                type="text"
                                placeholder="Name"
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    background: 'var(--bg-dark)',
                                    border: '1px solid var(--border-color)',
                                    color: 'var(--text-primary)',
                                    borderRadius: '4px',
                                    fontSize: '1rem',
                                    outline: 'none'
                                }}
                            />
                        </div>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <input
                                type="email"
                                placeholder="Email"
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    background: 'var(--bg-dark)',
                                    border: '1px solid var(--border-color)',
                                    color: 'var(--text-primary)',
                                    borderRadius: '4px',
                                    fontSize: '1rem',
                                    outline: 'none'
                                }}
                            />
                        </div>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <select style={{
                                width: '100%',
                                padding: '1rem',
                                background: 'var(--bg-dark)',
                                border: '1px solid var(--border-color)',
                                color: 'var(--text-primary)',
                                borderRadius: '4px',
                                fontSize: '1rem',
                                outline: 'none',
                                appearance: 'none'
                            }}>
                                <option value="">Select Service</option>
                                <option value="haircut">Haircut</option>
                                <option value="beard">Beard Trim</option>
                                <option value="full">Full Service</option>
                            </select>
                        </div>
                        <div style={{ marginBottom: '1.5rem' }}>
                            <textarea
                                placeholder="Message (Optional)"
                                rows="4"
                                style={{
                                    width: '100%',
                                    padding: '1rem',
                                    background: 'var(--bg-dark)',
                                    border: '1px solid var(--border-color)',
                                    color: 'var(--text-primary)',
                                    borderRadius: '4px',
                                    fontSize: '1rem',
                                    resize: 'vertical',
                                    outline: 'none'
                                }}
                            ></textarea>
                        </div>
                        <button
                            type="submit"
                            className="btn btn-primary"
                            style={{ width: '100%', cursor: 'pointer' }}
                        >
                            Send Message
                        </button>
                    </motion.form>
                </div>
            </div>
        </section>
    );
};

export default Contact;
