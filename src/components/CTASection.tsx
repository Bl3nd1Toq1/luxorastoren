import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useContact } from '../context/ContactContext';
import { Send } from 'lucide-react';

const CTASection: React.FC = () => {
    const { t } = useLanguage();
    const { openModal } = useContact();

    return (
        <section id="kontakt" style={{ marginBottom: '100px', scrollMarginTop: '100px' }}>
            <div className="container glass" style={{ padding: '80px', borderRadius: '40px', textAlign: 'center', background: 'linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(212, 175, 55, 0.05) 100%)' }}>
                <h2 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '20px' }}>{t.cta.title}</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginBottom: '40px', maxWidth: '600px', margin: '0 auto 40px' }}>
                    {t.cta.description}
                </p>
                <div style={{ display: 'flex', justifyContent: 'center' }}>
                    <button
                        onClick={openModal}
                        className="btn btn-primary"
                        style={{ padding: '15px 40px', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--accent)', color: '#000', border: 'none', fontWeight: 700, cursor: 'pointer' }}
                    >
                        <Send size={20} /> {t.cta.cta1}
                    </button>
                </div>
            </div>
        </section>
    );
};

export default CTASection;
