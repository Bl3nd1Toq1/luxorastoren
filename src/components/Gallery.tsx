import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

// Import fallback project images
import p1 from '../assets/projects/1.jpeg';
import p2 from '../assets/projects/2.jpeg';
import p3 from '../assets/projects/3.jpeg';
import p4 from '../assets/projects/4.jpeg';
import p5 from '../assets/projects/5.jpeg';
import p6 from '../assets/projects/WhatsApp Image 2026-01-29 at 18.01.45 (1).jpeg';
import p7 from '../assets/projects/WhatsApp Image 2026-01-29 at 18.01.45.jpeg';
import p8 from '../assets/projects/WhatsApp Image 2026-01-29 at 18.01.46 (1).jpeg';
import p9 from '../assets/projects/WhatsApp Image 2026-01-29 at 18.01.46 (2).jpeg';
import p10 from '../assets/projects/WhatsApp Image 2026-01-29 at 18.01.46 (3).jpeg';
import p11 from '../assets/projects/WhatsApp Image 2026-01-29 at 18.01.46 (4).jpeg';
import p12 from '../assets/projects/WhatsApp Image 2026-01-29 at 18.01.46.jpeg';
import p13 from '../assets/projects/WhatsApp Image 2026-01-29 at 18.01.47 (1).jpeg';
import p14 from '../assets/projects/WhatsApp Image 2026-01-29 at 18.01.47 (2).jpeg';
import p15 from '../assets/projects/WhatsApp Image 2026-01-29 at 18.01.47 (3).jpeg';
import p16 from '../assets/projects/WhatsApp Image 2026-01-29 at 18.01.47.jpeg';

const staticImages = [
    p1, p2, p3, p4, p5, p6, p7, p8,
    p9, p10, p11, p12, p13, p14, p15, p16
];

const Gallery: React.FC = () => {
    const { t } = useLanguage();
    const carouselRef = useRef<HTMLDivElement>(null);
    const [images, setImages] = useState<string[]>(staticImages);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchImages = async () => {
            const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
            const tag = import.meta.env.VITE_CLOUDINARY_GALLERY_TAG || 'gallery';

            if (!cloudName) {
                console.log('Cloudinary cloud name not configured');
                return;
            }

            setLoading(true);
            try {
                // IMPORTANT: The "Resource list" feature must be enabled in Cloudinary Settings -> Security
                const response = await fetch(`https://res.cloudinary.com/${cloudName}/image/list/${tag}.json`);
                if (response.ok) {
                    const data = await response.json();
                    const cloudImages = data.resources.map((res: any) =>
                        `https://res.cloudinary.com/${cloudName}/image/upload/v${res.version}/${res.public_id}.${res.format}`
                    );
                    if (cloudImages.length > 0) {
                        setImages([...cloudImages, ...staticImages]);
                    }
                } else {
                    console.warn('Failed to fetch from Cloudinary. Ensure "Resource list" is enabled in Cloudinary Security settings.');
                }
            } catch (error) {
                console.error('Error fetching images from Cloudinary:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchImages();
    }, []);

    const scroll = (direction: 'left' | 'right') => {
        if (carouselRef.current) {
            const { current } = carouselRef;
            const scrollAmount = direction === 'left' ? -400 : 400;
            current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        }
    };

    return (
        <section id="gallery" style={{ padding: '100px 0', background: 'var(--bg-primary)', overflow: 'hidden' }}>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '60px' }}>
                    <div>
                        <span className="section-subtitle">{t.gallery.subtitle}</span>
                        <h2 className="section-title">{t.gallery.title}</h2>
                        <p style={{ color: 'var(--text-secondary)', maxWidth: '500px' }}>
                            {t.gallery.description}
                        </p>
                    </div>

                    <div style={{ display: 'flex', gap: '15px' }}>
                        <button
                            onClick={() => scroll('left')}
                            className="glass"
                            style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: 'white',
                                border: '1px solid var(--glass-border)'
                            }}
                        >
                            <ChevronLeft size={24} />
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            className="glass"
                            style={{
                                width: '50px',
                                height: '50px',
                                borderRadius: '50%',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                cursor: 'pointer',
                                color: 'white',
                                border: '1px solid var(--glass-border)'
                            }}
                        >
                            <ChevronRight size={24} />
                        </button>
                    </div>
                </div>

                <motion.div
                    ref={carouselRef}
                    className="carousel"
                    style={{
                        display: 'flex',
                        gap: '30px',
                        overflowX: 'auto',
                        paddingBottom: '40px',
                        cursor: 'grab',
                        width: '100%',
                        scrollSnapType: 'x mandatory',
                        minHeight: '500px'
                    }}
                    whileTap={{ cursor: 'grabbing' }}
                >
                    {loading ? (
                        <div style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                            <div className="flex flex-col items-center gap-4">
                                <Loader2 size={48} className="animate-spin" style={{ color: 'var(--accent)' }} />
                                <p style={{ color: 'var(--text-secondary)' }}>{t.gallery.loading}</p>
                            </div>
                        </div>
                    ) : (
                        images.map((src, index) => (
                            <motion.div
                                key={src + index}
                                style={{
                                    minWidth: '400px',
                                    height: '500px',
                                    borderRadius: '20px',
                                    overflow: 'hidden',
                                    position: 'relative',
                                    scrollSnapAlign: 'start',
                                    border: '1px solid var(--glass-border)'
                                }}
                                initial={{ opacity: 0, x: 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <img
                                    src={src}
                                    alt={`Project ${index + 1}`}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        pointerEvents: 'none'
                                    }}
                                />
                            </motion.div>
                        ))
                    )}
                </motion.div>
            </div>

            <style>{`
                .carousel::-webkit-scrollbar {
                    height: 8px;
                }
                .carousel::-webkit-scrollbar-track {
                    background: rgba(255, 255, 255, 0.05);
                    border-radius: 4px;
                }
                .carousel::-webkit-scrollbar-thumb {
                    background: var(--accent);
                    border-radius: 4px;
                }
                .animate-spin {
                    animation: spin 1s linear infinite;
                }
                @keyframes spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @media (max-width: 768px) {
                    .carousel > div {
                        min-width: 300px !important;
                        height: 400px !important;
                    }
                }
            `}</style>
        </section>
    );
};

export default Gallery;
