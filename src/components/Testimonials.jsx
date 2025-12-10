import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

const testimonials = [
    {
        text: "Best haircut I've had in years. The attention to detail is unmatched. Great vibe and professional service.",
        name: "James Wilson"
    },
    {
        text: "Finally found a barber who understands exactly what I want. The hot towel shave is a game changer.",
        name: "Michael Thompson"
    },
    {
        text: "Premium experience from start to finish. The booking is easy, the shop looks amazing, and the cut is perfect.",
        name: "David Chen"
    }
];

const Testimonials = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section className="section" style={{ textAlign: 'center' }}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                >
                    <div style={{ color: 'var(--accent-gold)', fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', justifyContent: 'center', gap: '0.2rem' }}>
                        {[...Array(5)].map((_, i) => <FiStar key={i} fill="currentColor" />)}
                    </div>

                    <div style={{ height: '200px', position: 'relative', overflow: 'hidden' }}>
                        <AnimatePresence mode='wait'>
                            <motion.div
                                key={current}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                                style={{
                                    position: 'absolute',
                                    width: '100%',
                                    top: '20px'
                                }}
                            >
                                <blockquote style={{
                                    fontFamily: 'var(--font-heading)',
                                    fontSize: '1.8rem',
                                    fontStyle: 'italic',
                                    marginBottom: '1.5rem',
                                    lineHeight: '1.4',
                                    maxWidth: '800px',
                                    margin: '0 auto 1.5rem'
                                }}>
                                    "{testimonials[current].text}"
                                </blockquote>
                                <cite style={{
                                    color: 'var(--text-secondary)',
                                    fontStyle: 'normal',
                                    fontWeight: '600',
                                    letterSpacing: '1px',
                                    textTransform: 'uppercase'
                                }}>
                                    - {testimonials[current].name}
                                </cite>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'center', gap: '0.5rem', marginTop: '1rem' }}>
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrent(index)}
                                style={{
                                    width: '10px',
                                    height: '10px',
                                    borderRadius: '50%',
                                    background: current === index ? 'var(--accent-gold)' : 'var(--bg-tertiary)',
                                    transition: 'background 0.3s ease'
                                }}
                            />
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Testimonials;
