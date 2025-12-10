import React from 'react';
import { motion } from 'framer-motion';
import { FiScissors, FiSmile, FiUser, FiSun } from 'react-icons/fi';

const services = [
    {
        icon: <FiScissors />,
        title: "Haircuts & Styling",
        description: "Precision cuts tailored to your face shape and lifestyle. From classic to modern fades."
    },
    {
        icon: <FiUser />,
        title: "Beard Grooming",
        description: "Hot towel shaves, beard sculpting, and maintenance for the perfect facial hair."
    },
    {
        icon: <FiSun />,
        title: "Treatments",
        description: "Scalp treatments, facials, and hair coloring services for complete care."
    },
    {
        icon: <FiSmile />,
        title: "Kids Cuts",
        description: "Patient and stylish haircuts for the younger gentlemen (under 12)."
    }
];

const Services = () => {
    return (
        <section id="services" className="section" style={{ background: 'var(--bg-secondary)' }}>
            <div className="container">
                <div className="section-header">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        Our Specialties
                    </motion.h2>
                    <motion.div
                        className="line"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    ></motion.div>
                </div>

                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '2rem'
                }}>
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ y: -10, transition: { duration: 0.2 } }}
                            style={{
                                background: 'var(--bg-tertiary)',
                                padding: '2.5rem',
                                borderRadius: '5px',
                                textAlign: 'center',
                                border: '1px solid transparent',
                                cursor: 'pointer'
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.borderColor = 'var(--accent-gold)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.borderColor = 'transparent';
                            }}
                        >
                            <div style={{
                                fontSize: '2.5rem',
                                color: 'var(--accent-gold)',
                                marginBottom: '1.5rem',
                                display: 'inline-block'
                            }}>
                                {service.icon}
                            </div>
                            <h3 style={{ marginBottom: '1rem', fontSize: '1.25rem' }}>{service.title}</h3>
                            <p style={{ color: 'var(--text-secondary)' }}>{service.description}</p>
                            <a href="#pricing" style={{
                                display: 'inline-block',
                                marginTop: '1.5rem',
                                color: 'var(--accent-gold)',
                                fontWeight: '500',
                                fontSize: '0.9rem'
                            }}>
                                View Prices
                            </a>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Services;
