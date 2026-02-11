import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import logoImg from '../assets/logo.png';
import { useLanguage } from '../context/LanguageContext';
import { useContact } from '../context/ContactContext';

const Header: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { t, language, setLanguage } = useLanguage();
    const { openModal } = useContact();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: t.nav.products, href: '/#produkte' },
        { name: t.gallery.subtitle, href: '/#gallery' },
        { name: t.nav.about, href: '/#uber-uns' },
        { name: t.nav.service, href: '/#service' },
        { name: t.nav.contact, href: '#', isContact: true },
    ];

    const handleLinkClick = (e: React.MouseEvent, link: any) => {
        if (link.isContact) {
            e.preventDefault();
            openModal();
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <header
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-4' : 'bg-transparent py-6'
                }`}
        >
            <div className="container px-6 flex justify-between items-center" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div
                    className="logo-wrapper"
                    style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0px', height: '80px' }}
                    onClick={() => window.location.href = '/'}
                >
                    <div className="logo-container" style={{ position: 'relative', height: '80px', display: 'flex', alignItems: 'center', zIndex: 1 }}>
                        <img
                            src={logoImg}
                            alt="Luxora Storen"
                            className="logo-img"
                            style={{
                                height: '200px',
                                objectFit: 'contain',
                                mixBlendMode: 'screen',
                                marginLeft: '-60px'
                            }}
                        />
                    </div>

                    {/* Vertical Line - Hidden on mobile */}
                    <div className="nav-separator" style={{
                        height: '22px',
                        width: '1px',
                        backgroundColor: 'rgba(255,255,255,0.4)',
                        marginLeft: '-140px',
                        marginRight: '12px',
                        zIndex: 2
                    }}></div>

                    {/* Motto - Hidden on mobile */}
                    <span className="nav-motto" style={{
                        color: 'white',
                        fontSize: '14px',
                        fontStyle: 'italic',
                        fontWeight: 300,
                        display: 'flex',
                        alignItems: 'center',
                        whiteSpace: 'nowrap',
                        opacity: 1,
                        letterSpacing: '0.2px',
                        zIndex: 2
                    }}>
                        Mir machets
                    </span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:block" style={{ display: 'flex', gap: '30px' }}>
                    <ul style={{ display: 'flex', gap: '30px', margin: 0, padding: 0 }}>
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    onClick={(e) => handleLinkClick(e, link)}
                                    style={{
                                        fontSize: '0.9rem',
                                        fontWeight: 500,
                                        color: 'var(--text-secondary)',
                                        transition: 'var(--transition)'
                                    }}
                                    onMouseOver={(e) => (e.currentTarget.style.color = 'var(--text-primary)')}
                                    onMouseOut={(e) => (e.currentTarget.style.color = 'var(--text-secondary)')}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-4" style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                    {/* Language Switcher - Simplified for mobile if needed, but keeping for now */}
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        <Globe size={16} className="hidden sm:block" style={{ color: 'var(--text-muted)' }} />
                        <button
                            onClick={() => setLanguage('de')}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: language === 'de' ? 'var(--accent)' : 'var(--text-muted)',
                                cursor: 'pointer',
                                fontWeight: language === 'de' ? 700 : 400,
                                fontSize: '0.8rem'
                            }}
                        >
                            DE
                        </button>
                        <span style={{ color: 'var(--glass-border)', fontSize: '0.8rem' }}>|</span>
                        <button
                            onClick={() => setLanguage('en')}
                            style={{
                                background: 'none',
                                border: 'none',
                                color: language === 'en' ? 'var(--accent)' : 'var(--text-muted)',
                                cursor: 'pointer',
                                fontWeight: language === 'en' ? 700 : 400,
                                fontSize: '0.8rem'
                            }}
                        >
                            EN
                        </button>
                    </div>

                    <button
                        className="md:hidden"
                        style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            {isMobileMenuOpen && (
                <div
                    className="md:hidden glass"
                    style={{
                        position: 'fixed',
                        top: '80px',
                        left: 0,
                        width: '100%',
                        background: 'rgba(0,0,0,0.95)',
                        backdropFilter: 'blur(15px)',
                        padding: '40px 20px',
                        zIndex: 40,
                        borderBottom: '1px solid var(--glass-border)'
                    }}
                >
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '25px', alignItems: 'center', padding: 0 }}>
                        {navLinks.map((link) => (
                            <li key={link.name}>
                                <a
                                    href={link.href}
                                    onClick={(e) => handleLinkClick(e, link)}
                                    style={{
                                        fontSize: '1.2rem',
                                        fontWeight: 500,
                                        color: 'white',
                                        textDecoration: 'none'
                                    }}
                                >
                                    {link.name}
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            )}

            <style>{`
        @media (max-width: 768px) {
          nav.hidden { display: none !important; }
          .md\\:hidden { display: block !important; }
          .logo-img { height: 120px !important; margin-left: -40px !important; }
          .nav-separator { display: block !important; height: 16px !important; margin-left: -70px !important; margin-right: 6px !important; }
          .nav-motto { display: flex !important; font-size: 11px !important; }
          .container { padding-left: 5px !important; padding-right: 15px !important; }
        }

        .awning-logo {
          transform-origin: top center;
          animation: openAwning 3s ease-in-out infinite;
        }

        .text-main-logo, .text-sub-logo {
          animation: fadeText 3s ease-in-out infinite;
        }

        @keyframes openAwning {
          0% { transform: scaleY(0); opacity: 0; }
          20% { transform: scaleY(1); opacity: 1; }
          70% { transform: scaleY(1); opacity: 1; }
          100% { transform: scaleY(0); opacity: 0; }
        }

        @keyframes fadeText {
          0% { opacity: 0; }
          30% { opacity: 1; }
          70% { opacity: 1; }
          100% { opacity: 0; }
        }
      `}</style>
        </header>
    );
};

export default Header;
