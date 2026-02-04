"use client";
import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

const Hero = () => {
    return (
        <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '80px' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'var(--glass)', padding: '0.5rem 1rem', borderRadius: '100px', marginBottom: '2rem', border: '1px solid var(--glass-border)', color: 'var(--accent)', fontSize: '0.9rem' }}
                >
                    <Sparkles size={16} /> Lead the Digital Revolution
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    style={{ fontSize: 'clamp(2.5rem, 8vw, 4.5rem)', fontWeight: '800', lineHeight: '1.1', marginBottom: '1.5rem', maxWidth: '900px', marginInline: 'auto' }}
                >
                    Accelerate Your <span className="gradient-text">Brand's Growth</span> with Aura
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    style={{ fontSize: '1.25rem', color: 'var(--muted)', maxWidth: '600px', margin: '0 auto 3rem' }}
                >
                    We blend data-driven strategies with cutting-edge creativity to deliver measurable results for your online marketing campaigns.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}
                >
                    <button className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                        Get Started Now
                    </button>
                    <button style={{ padding: '1rem 2rem', background: 'transparent', border: '1px solid var(--border)', borderRadius: '8px', color: 'white', fontWeight: '600' }}>
                        View Our Work
                    </button>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
