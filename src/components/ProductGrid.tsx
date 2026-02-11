import { motion } from 'framer-motion';
import { Layers, Wind, Home, Sun, Eye, Maximize } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

import venetianImg from '../assets/products/venetian.png';
import fabricImg from '../assets/products/fabric_new.jpg';
import rollersImg from '../assets/products/rollers.png';
import awningsImg from '../assets/products/awnings.png';
import insectImg from '../assets/products/insect.png';
import wintergartenImg from '../assets/products/wintergarten.jpg';

const ProductGrid: React.FC = () => {
    const { t } = useLanguage();

    const productAssets = {
        venetian: { icon: <Layers size={24} />, image: venetianImg },
        fabric: { icon: <Wind size={24} />, image: fabricImg },
        rollers: { icon: <Home size={24} />, image: rollersImg },
        awnings: { icon: <Sun size={24} />, image: awningsImg },
        insect: { icon: <Eye size={24} />, image: insectImg },
        terrace: { icon: <Maximize size={24} />, image: wintergartenImg },
    };

    const products = Object.entries(t.products.items).map(([key, value]) => ({
        ...value,
        ...productAssets[key as keyof typeof productAssets]
    }));

    return (
        <section id="produkte" style={{ background: 'var(--bg-secondary)', width: '100vw', marginLeft: '50%', transform: 'translateX(-50%)', padding: '100px 0' }}>
            <div id="service" style={{ scrollMarginTop: '100px' }}>
                <div className="container">
                    <span className="section-subtitle">{t.products.subtitle}</span>
                    <h2 className="section-title">{t.products.title}</h2>
                    <p style={{ textAlign: 'center', color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 60px' }}>
                        {t.products.description}
                    </p>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
                        gap: '40px'
                    }}>
                        {products.map((product, index) => (
                            <motion.div
                                key={product.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="glass"
                                style={{
                                    padding: '30px',
                                    borderRadius: '30px',
                                    background: 'rgba(255,255,255,0.02)',
                                    border: '1px solid rgba(255,255,255,0.05)',
                                    overflow: 'hidden',
                                    position: 'relative'
                                }}
                            >
                                <div style={{
                                    width: '100%',
                                    height: '220px',
                                    borderRadius: '20px',
                                    overflow: 'hidden',
                                    marginBottom: '25px',
                                    background: 'var(--bg-tertiary)'
                                }}>
                                    <img
                                        src={product.image}
                                        alt={product.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
                                        className="product-image"
                                    />
                                </div>

                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                                    <div style={{ color: 'var(--accent)', background: 'rgba(212, 175, 55, 0.1)', padding: '12px', borderRadius: '15px' }}>
                                        {product.icon}
                                    </div>
                                    <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--text-muted)', fontWeight: 600 }}>
                                        {product.tag}
                                    </span>
                                </div>

                                <h3 style={{ fontSize: '1.5rem', fontWeight: 700, marginBottom: '15px' }}>{product.title}</h3>
                                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '10px' }}>
                                    {product.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
            <style>{`
                .product-image:hover {
                    transform: scale(1.1);
                }
            `}</style>
        </section>
    );
};

export default ProductGrid;
