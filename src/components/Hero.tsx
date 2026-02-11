import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBg from '../assets/hero/hero_bg_banner.jpg';
import { useLanguage } from '../context/LanguageContext';
import { useContact } from '../context/ContactContext';

const Hero: React.FC = () => {
    const { t } = useLanguage();
    const { openModal } = useContact();

    return (
        <section className="hero" style={{
            height: '100vh',
            display: 'flex',
            alignItems: 'center',
            position: 'relative',
            paddingTop: '140px',
            overflow: 'hidden',
        }}>
            {/* Background Image - Filling the entire section */}
            <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex: 0
            }}>
                <img
                    src={heroBg}
                    alt="Shading System Background"
                    style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center'
                    }}
                />
            </div>

            <div className="container" style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ maxWidth: '750px' }}>
                    <motion.h1
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        style={{
                            fontSize: 'clamp(2.5rem, 8vw, 5.5rem)',
                            fontWeight: 800,
                            lineHeight: 1.1,
                            marginBottom: '30px',
                            letterSpacing: '-2px',
                            color: '#ffffff',
                            textShadow: '0 4px 15px rgba(0,0,0,0.4)'
                        }}
                    >
                        {t.hero.title1} <br />
                        {t.hero.title2} <span>{t.hero.accent}</span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                        style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}
                    >
                        <button
                            onClick={openModal}
                            className="btn btn-primary"
                            style={{ backgroundColor: '#000000', color: '#ffffff', border: '1px solid rgba(255,255,255,0.1)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
                        >
                            {t.hero.cta1} <ArrowRight size={18} />
                        </button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
