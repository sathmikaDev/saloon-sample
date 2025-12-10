import React from 'react';
import { motion } from 'framer-motion';

const images = [
    {
        url: "https://images.unsplash.com/photo-1599351431202-6e0000a403a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        title: "Classic Cut"
    },
    {
        url: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        title: "Beard Styling"
    },
    {
        url: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        title: "Premium Products"
    },
    {
        url: "https://images.unsplash.com/photo-1503951914875-befbb3633916?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        title: "The Shop"
    }
];

const Gallery = () => {
    return (
        <section id="gallery" className="section" style={{ padding: '0' }}>
            <div className="container-fluid" style={{ width: '100%' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    width: '100%'
                }}>
                    {images.map((img, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="gallery-item"
                            style={{
                                position: 'relative',
                                height: '400px',
                                overflow: 'hidden',
                                cursor: 'pointer'
                            }}
                        >
                            <motion.img
                                src={img.url}
                                alt={img.title}
                                whileHover={{ scale: 1.1 }}
                                transition={{ duration: 0.6 }}
                                style={{
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover'
                                }}
                            />
                            <motion.div
                                initial={{ opacity: 0 }}
                                whileHover={{ opacity: 1 }}
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    background: 'rgba(0,0,0,0.5)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    pointerEvents: 'none'
                                }}
                            >
                                <h3 style={{
                                    color: '#fff',
                                    fontSize: '1.5rem',
                                    fontFamily: 'var(--font-heading)',
                                    letterSpacing: '1px'
                                }}>
                                    {img.title}
                                </h3>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Gallery;
