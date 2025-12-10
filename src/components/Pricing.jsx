import React from 'react';
import { motion } from 'framer-motion';

const Pricing = () => {
    const hairServices = [
        { name: "Classic Cut", price: "$35", desc: "Scissor cut, wash & style" },
        { name: "Skin Fade", price: "$45", desc: "Precision fade with foil finish" },
        { name: "Restyle", price: "$55", desc: "Complete change of style" },
        { name: "Buzz Cut", price: "$25", desc: "One grade all over" }
    ];

    const beardServices = [
        { name: "Beard Trim", price: "$25", desc: "Shape up & trim with scissors/clippers" },
        { name: "Hot Towel Shave", price: "$40", desc: "Traditional wet shave experience" },
        { name: "Full Works", price: "$75", desc: "Haircut + Beard Trim or Shave" },
        { name: "Express Facial", price: "$30", desc: "Cleanse, scrub & moisturize" }
    ];

    const PricingList = ({ title, items }) => (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ flex: 1 }}
        >
            <h3 style={{ marginBottom: '2rem', fontSize: '1.8rem', color: 'var(--accent-gold)' }}>{title}</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                {items.map((item, index) => (
                    <li key={index} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '0.5rem' }}>
                            <span style={{ fontSize: '1.2rem', fontWeight: '500' }}>{item.name}</span>
                            <span style={{ fontSize: '1.2rem', color: 'var(--accent-gold)', fontWeight: '600' }}>{item.price}</span>
                        </div>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{item.desc}</p>
                    </li>
                ))}
            </ul>
        </motion.div>
    );

    return (
        <section id="pricing" className="section">
            <div className="container">
                <div className="section-header">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        Service Menu
                    </motion.h2>
                    <motion.div
                        className="line"
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    ></motion.div>
                    <p style={{ color: 'var(--text-secondary)' }}>Transparent pricing for premium services</p>
                </div>

                <div style={{
                    display: 'flex',
                    flexDirection: 'row',
                    gap: '4rem',
                    flexWrap: 'wrap'
                }}>
                    <PricingList title="Hair" items={hairServices} />
                    <PricingList title="Beard & Face" items={beardServices} />
                </div>
            </div>
        </section>
    );
};

export default Pricing;
