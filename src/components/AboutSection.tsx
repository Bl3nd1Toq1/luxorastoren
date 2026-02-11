import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

const AboutSection: React.FC = () => {
    const { t } = useLanguage();

    return (
        <section id="uber-uns" style={{ padding: '80px 20px', textAlign: 'center' }}>
            <div className="container">
                <Link to="/about" className="btn btn-primary" style={{ padding: '15px 40px', fontSize: '1.2rem' }}>
                    {t.about.cta}
                </Link>
            </div>
        </section>
    );
};

export default AboutSection;
