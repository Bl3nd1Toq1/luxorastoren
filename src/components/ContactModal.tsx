import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useContact } from '../context/ContactContext';

const ContactModal: React.FC = () => {
    const { t } = useLanguage();
    const { isModalOpen, closeModal } = useContact();
    const [submitted, setSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: 'venetian',
        message: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        setSubmitted(true);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.currentTarget;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleClose = () => {
        closeModal();
        setTimeout(() => setSubmitted(false), 300); // Reset after animation
    };

    return (
        <AnimatePresence>
            {isModalOpen && (
                <div style={{ position: 'fixed', inset: 0, zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(8px)' }}
                    />

                    {/* Modal Content */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="glass"
                        style={{
                            position: 'relative',
                            width: '100%',
                            maxWidth: '600px',
                            maxHeight: '90vh',
                            overflowY: 'auto',
                            borderRadius: '30px',
                            background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(212, 175, 55, 0.05) 100%)',
                            padding: '40px',
                            border: '1px solid rgba(255,255,255,0.1)'
                        }}
                    >
                        <button
                            onClick={handleClose}
                            style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: 'white', cursor: 'pointer', opacity: 0.7 }}
                        >
                            <X size={24} />
                        </button>

                        {submitted ? (
                            <div style={{ textAlign: 'center', padding: '40px 0' }}>
                                <CheckCircle2 size={60} color="var(--accent)" style={{ marginBottom: '20px' }} />
                                <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '15px' }}>{t.cta.title}</h2>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
                                    {t.cta.form.success}
                                </p>
                                <button
                                    onClick={handleClose}
                                    className="btn btn-primary"
                                    style={{ marginTop: '30px', backgroundColor: 'var(--accent)', color: '#000', border: 'none' }}
                                >
                                    Schliessen
                                </button>
                            </div>
                        ) : (
                            <>
                                <div style={{ marginBottom: '30px' }}>
                                    <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '10px' }}>{t.cta.title}</h2>
                                    <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>
                                        {t.cta.description}
                                    </p>
                                </div>

                                <form onSubmit={handleSubmit} style={{ display: 'grid', gap: '20px' }}>
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <label style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{t.cta.form.name}</label>
                                        <input
                                            required
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            style={{ padding: '12px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                                        />
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <label style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{t.cta.form.email}</label>
                                        <input
                                            required
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            style={{ padding: '12px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white' }}
                                        />
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <label style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{t.cta.form.service}</label>
                                        <select
                                            name="service"
                                            value={formData.service}
                                            onChange={handleChange}
                                            style={{ padding: '12px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', cursor: 'pointer' }}
                                        >
                                            {Object.entries(t.cta.form.services).map(([key, label]) => (
                                                <option key={key} value={key} style={{ background: '#1a1a1a' }}>{label as string}</option>
                                            ))}
                                        </select>
                                    </div>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                                        <label style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>{t.cta.form.message}</label>
                                        <textarea
                                            required
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows={3}
                                            style={{ padding: '12px', borderRadius: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'white', resize: 'none' }}
                                        />
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        style={{ width: '100%', padding: '15px', borderRadius: '10px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', backgroundColor: 'var(--accent)', color: '#000', border: 'none', fontWeight: 700, marginTop: '10px' }}
                                    >
                                        <Send size={18} /> {t.cta.form.submit}
                                    </button>
                                </form>
                            </>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ContactModal;
