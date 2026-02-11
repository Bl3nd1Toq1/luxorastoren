import React from 'react';
import { Instagram } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Footer: React.FC = () => {
    const { t } = useLanguage();

    return (
        <footer style={{ background: '#000', padding: '100px 20px', borderTop: '1px solid var(--glass-border)' }}>
            <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '80px' }}>
                <div>
                    <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.6 }}>
                        {t.footer.description}
                    </p>
                </div>

                <div>
                    <h4 style={{ marginBottom: '30px', fontSize: '1.2rem', fontWeight: 700 }}>{t.footer.column1}</h4>
                    <ul style={{ color: 'var(--text-muted)', fontSize: '1rem', display: 'grid', gap: '15px' }}>
                        {Object.values(t.products.items).map(item => (
                            <li key={item.title}>{item.title}</li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h4 style={{ marginBottom: '30px', fontSize: '1.2rem', fontWeight: 700 }}>{t.footer.column2}</h4>
                    <ul style={{ color: 'var(--text-muted)', fontSize: '1rem', display: 'grid', gap: '15px' }}>
                        <li>{t.footer.address}</li>
                        {t.footer.phones.map(phone => (
                            <li key={phone}>{phone}</li>
                        ))}
                        <li>{t.footer.email}</li>
                    </ul>
                    <div style={{ display: 'flex', gap: '15px', marginTop: '25px' }}>
                        <a
                            href="https://www.instagram.com/luxorastorengmbh/"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                color: 'var(--text-muted)',
                                transition: 'var(--transition)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                border: '1px solid var(--glass-border)',
                                background: 'var(--glass)'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.color = 'white';
                                e.currentTarget.style.borderColor = '#C13584';
                                e.currentTarget.style.background = 'linear-gradient(45deg, #405DE6, #5851DB, #833AB4, #C13584, #E1306C, #FD1D1D)';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.color = 'var(--text-muted)';
                                e.currentTarget.style.borderColor = 'var(--glass-border)';
                                e.currentTarget.style.background = 'var(--glass)';
                            }}
                        >
                            <Instagram size={20} />
                        </a>
                        <a
                            href="https://www.tiktok.com/@luxora.storen.gmbh"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                color: 'var(--text-muted)',
                                transition: 'var(--transition)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                border: '1px solid var(--glass-border)',
                                background: 'var(--glass)'
                            }}
                            onMouseOver={(e) => {
                                e.currentTarget.style.color = 'white';
                                e.currentTarget.style.borderColor = '#fe2c55';
                                e.currentTarget.style.background = '#000000';
                            }}
                            onMouseOut={(e) => {
                                e.currentTarget.style.color = 'var(--text-muted)';
                                e.currentTarget.style.borderColor = 'var(--glass-border)';
                                e.currentTarget.style.background = 'var(--glass)';
                            }}
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 1 0-1 13.6 6.84 6.84 0 0 0 6.84-6.84V9.47a7.34 7.34 0 0 0 4.39 1.47v-3.44a3.9 3.9 0 0 1-1-.81z" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            <div className="container" style={{ marginTop: '100px', paddingTop: '40px', borderTop: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                © {new Date().getFullYear()} LUXORA Storen GmbH. {t.footer.rights}
            </div>
        </footer>
    );
};

export default Footer;
