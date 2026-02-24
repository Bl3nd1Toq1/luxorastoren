import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const AdminUpload: React.FC = () => {
    const { t } = useLanguage();
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [message, setMessage] = useState('');
    const [password, setPassword] = useState('');
    const [isAuthorized, setIsAuthorized] = useState(false);

    const openWidget = () => {
        const cloudName = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
        const uploadPreset = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;
        const tag = import.meta.env.VITE_CLOUDINARY_GALLERY_TAG || 'gallery';

        if (!cloudName || !uploadPreset) {
            setStatus('error');
            setMessage(t.admin.configError);
            return;
        }

        // @ts-ignore
        const widget = window.cloudinary.createUploadWidget(
            {
                cloudName: cloudName,
                uploadPreset: uploadPreset,
                tags: [tag],
                sources: ['local', 'url', 'camera'],
                multiple: true,
                cropping: false,
                styles: {
                    palette: {
                        window: '#000000',
                        sourceBg: '#000000',
                        windowBorder: '#var(--accent)',
                        tabIcon: '#var(--accent)',
                        inactiveTabIcon: '#cccccc',
                        menuIcons: '#var(--accent)',
                        link: '#var(--accent)',
                        action: '#var(--accent)',
                        inProgress: '#var(--accent)',
                        complete: '#20B832',
                        error: '#c43737',
                        textDark: '#000000',
                        textLight: '#ffffff'
                    }
                }
            },
            (error: any, result: any) => {
                if (!error && result && result.event === "success") {
                    console.log('Done! Here is the image info: ', result.info);
                    setStatus('success');
                    setMessage(t.admin.successMsg);
                }
                if (error) {
                    setStatus('error');
                    setMessage(t.admin.errorMsg);
                }
            }
        );
        widget.open();
    };

    useEffect(() => {
        // Load Cloudinary script dynamically
        const script = document.createElement('script');
        script.src = "https://upload-widget.cloudinary.com/global/all.js";
        script.async = true;
        document.body.appendChild(script);

        return () => {
            document.body.removeChild(script);
        };
    }, []);

    return (
        <div style={{ padding: '40px', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', border: '1px solid var(--glass-border)', maxWidth: '600px', margin: '150px auto' }}>
            <h2 style={{ color: 'white', marginBottom: '20px', textAlign: 'center' }}>{t.admin.title}</h2>

            {!isAuthorized ? (
                <div style={{ textAlign: 'center' }}>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>{t.admin.passwordPrompt}</p>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => {
                            const val = e.target.value;
                            setPassword(val);
                            if (val === '1111') setIsAuthorized(true);
                        }}
                        placeholder="****"
                        style={{
                            background: 'rgba(255,255,255,0.05)',
                            border: '1px solid var(--glass-border)',
                            padding: '12px 20px',
                            borderRadius: '8px',
                            color: 'white',
                            textAlign: 'center',
                            fontSize: '1.2rem',
                            letterSpacing: '5px',
                            width: '150px',
                            marginBottom: '20px',
                            outline: 'none'
                        }}
                    />
                    {password.length >= 4 && password !== '1111' && (
                        <p style={{ color: '#c43737', fontSize: '0.9rem' }}>{t.admin.passwordError}</p>
                    )}
                </div>
            ) : (
                <>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '30px', textAlign: 'center' }}>
                        {t.admin.description}
                    </p>

                    <div style={{ textAlign: 'center' }}>
                        <button
                            onClick={openWidget}
                            className="btn btn-primary"
                            style={{ display: 'inline-flex', alignItems: 'center', gap: '10px', padding: '15px 30px' }}
                        >
                            <Upload size={20} /> {t.admin.uploadBtn}
                        </button>
                    </div>

                    {status === 'success' && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{ marginTop: '30px', padding: '15px', background: 'rgba(32, 184, 50, 0.1)', border: '1px solid #20B832', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '10px', color: '#20B832' }}
                        >
                            <CheckCircle2 size={20} />
                            <span>{message}</span>
                        </motion.div>
                    )}

                    {status === 'error' && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{ marginTop: '30px', padding: '15px', background: 'rgba(196, 55, 55, 0.1)', border: '1px solid #c43737', borderRadius: '10px', display: 'flex', alignItems: 'center', gap: '10px', color: '#c43737' }}
                        >
                            <AlertCircle size={20} />
                            <span>{message}</span>
                        </motion.div>
                    )}
                </>
            )}
        </div>
    );
};

export default AdminUpload;
