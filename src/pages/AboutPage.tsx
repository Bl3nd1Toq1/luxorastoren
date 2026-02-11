import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Header from '../components/Header';
import Footer from '../components/Footer';
import CTASection from '../components/CTASection';

import img1 from '../assets/about/about-1.jpg';
import img2 from '../assets/about/about-2.jpg';
import img3 from '../assets/about/about-3.jpg';
import img4 from '../assets/about/about-4.jpg';
import img5 from '../assets/about/about-5.jpg';
import img6 from '../assets/about/about-6.jpg';
import img7 from '../assets/about/about-7.jpg';
import img8 from '../assets/about/about-8.jpg';
import img9 from '../assets/about/about-9.jpg';

import fisnikImg from '../assets/team/fisnik.jpg';
import omerImg from '../assets/team/omer.jpg';
import swissskills1 from '../assets/about/swissskills-1.jpg';
import swissskills2 from '../assets/about/swissskills-2.jpg';

const galleryImages = [img1, img2, img3, img4, img5, img6, img7, img8, img9];
const teamPhotos: Record<string, string> = {
    'Fisnik Zeneli': fisnikImg,
    'Omer Gojnovci': omerImg
};

const AboutPage: React.FC = () => {
    const { t } = useLanguage();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="app">
            <Header />
            <main style={{ paddingTop: '100px', minHeight: '100vh' }}>
                <section className="container" style={{ padding: '60px 20px' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        style={{ marginBottom: '40px' }}
                    >
                        <a href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--accent)', fontWeight: 500, marginBottom: '20px' }}>
                            <ArrowLeft size={20} /> Zurück zur Startseite
                        </a>
                        <h1 className="section-title" style={{ textAlign: 'left', fontSize: '3rem', color: '#ffffff' }}>
                            {t.about.title1} <span>{t.about.accent}</span>
                        </h1>
                    </motion.div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '60px', marginBottom: '100px' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '20px', color: 'white' }}>{t.about.storyTitle}</h3>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '20px' }}>
                                {t.about.storyText1}
                            </p>
                            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8 }}>
                                {t.about.storyText2}
                            </p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                        >
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '20px', color: 'white' }}>{t.about.valuesTitle}</h3>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                <li style={{ marginBottom: '20px', paddingLeft: '20px', borderLeft: '2px solid var(--accent)' }}>
                                    <strong style={{ color: 'white', display: 'block', marginBottom: '5px' }}>{t.about.values.quality.title}</strong>
                                    <span style={{ color: 'var(--text-secondary)' }}>{t.about.values.quality.text}</span>
                                </li>
                                <li style={{ marginBottom: '20px', paddingLeft: '20px', borderLeft: '2px solid var(--accent)' }}>
                                    <strong style={{ color: 'white', display: 'block', marginBottom: '5px' }}>{t.about.values.customer.title}</strong>
                                    <span style={{ color: 'var(--text-secondary)' }}>{t.about.values.customer.text}</span>
                                </li>
                                <li style={{ marginBottom: '20px', paddingLeft: '20px', borderLeft: '2px solid var(--accent)' }}>
                                    <strong style={{ color: 'white', display: 'block', marginBottom: '5px' }}>{t.about.values.innovation.title}</strong>
                                    <span style={{ color: 'var(--text-secondary)' }}>{t.about.values.innovation.text}</span>
                                </li>
                            </ul>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{ marginBottom: '100px' }}
                    >
                        <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '40px' }}>{t.about.teamTitle}</h2>

                        {/* Team Members */}
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '40px', marginBottom: '60px' }}>
                            {t.about.team && t.about.team.map((member, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    className="glass"
                                    style={{ padding: '20px', borderRadius: '15px', textAlign: 'center' }}
                                >
                                    <div style={{ width: '150px', height: '150px', borderRadius: '50%', overflow: 'hidden', margin: '0 auto 20px', border: '3px solid var(--accent)' }}>
                                        <img
                                            src={teamPhotos[member.name] || ''}
                                            alt={member.name}
                                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                        />
                                    </div>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '5px', color: 'white' }}>{member.name}</h3>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{member.role}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* SwissSkills 2025 Section */}
                        <div style={{ marginBottom: '80px', textAlign: 'center' }}>
                            <h3 style={{ fontSize: '1.8rem', fontWeight: 700, marginBottom: '20px', color: 'var(--accent)' }}>
                                {t.about.swissSkills?.title || 'SwissSkills 2025'}
                            </h3>
                            <div style={{ maxWidth: '800px', margin: '0 auto 40px' }}>
                                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.8, fontSize: '1.1rem', marginBottom: '20px' }}>
                                    {t.about.swissSkills?.description}
                                </p>
                                <div style={{ padding: '20px', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', background: 'rgba(255,255,255,0.02)' }}>
                                    <p style={{ color: 'white', fontWeight: 600, marginBottom: '5px' }}>
                                        {t.about.swissSkills?.specialMoment}
                                    </p>
                                    <p style={{ color: 'var(--accent)', fontStyle: 'italic' }}>
                                        {t.about.swissSkills?.selfieText}
                                    </p>
                                </div>
                            </div>
                            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5 }}
                                    style={{ borderRadius: '15px', overflow: 'hidden', height: '350px' }}
                                >
                                    <img src={swissskills1} alt="SwissSkills 2025 Impression 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </motion.div>
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5, delay: 0.2 }}
                                    style={{ borderRadius: '15px', overflow: 'hidden', height: '350px' }}
                                >
                                    <img src={swissskills2} alt="SwissSkills 2025 Impression 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                </motion.div>
                            </div>
                        </div>

                        {/* Gallery Section Title */}
                        <div style={{
                            marginBottom: '40px',
                            textAlign: 'center'
                        }}>
                            <h2 style={{ color: '#ffffff', margin: 0, fontWeight: 800, fontSize: '1.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                                {t.gallery.subtitle}
                            </h2>
                        </div>

                        {/* Gallery */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                            gap: '20px'
                        }}>
                            {galleryImages.map((img, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    style={{
                                        borderRadius: '10px',
                                        overflow: 'hidden',
                                        height: '250px',
                                        boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                                    }}
                                >
                                    <img
                                        src={img}
                                        alt={`Luxora Impression ${index + 1}`}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s' }}
                                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>


                </section>
                <CTASection />
            </main>
            <Footer />
        </div>
    );
};

export default AboutPage;
