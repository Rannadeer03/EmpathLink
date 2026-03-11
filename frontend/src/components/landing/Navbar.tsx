import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Training', href: '#solution' },
    { label: 'Community', href: '#testimonials' },
];

const Navbar: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const navigate = useNavigate();

    const handleLogin = () => {
        navigate('/login');
    };

    return (
        <motion.nav
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? 'bg-white/80 backdrop-blur-xl shadow-sm border-b border-gray-100'
                : 'bg-transparent'
                }`}
        >
            <div className="section-container">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <a href="#" className="flex items-center gap-2.5 group">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-extrabold text-sm shadow-md shadow-indigo-500/30" style={{ background: 'linear-gradient(135deg, #4F46E5, #6366F1)' }}>
                            EL
                        </div>
                        <span className="text-lg font-extrabold text-gray-900 group-hover:text-indigo-600 transition-colors">EmpathLink</span>
                    </a>

                    {/* Desktop Nav Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.label}
                                href={link.href}
                                className="text-sm font-medium text-gray-600 hover:text-indigo-600 transition-colors"
                            >
                                {link.label}
                            </a>
                        ))}
                    </div>

                    {/* Desktop CTA */}
                    <div className="hidden md:flex items-center gap-3">
                        <button
                            type="button"
                            id="nav-login-btn"
                            onClick={handleLogin}
                            className="text-sm font-semibold text-gray-700 hover:text-indigo-600 transition-colors px-4 py-2"
                        >
                            Login
                        </button>
                        <button
                            type="button"
                            id="nav-get-started-btn"
                            onClick={handleLogin}
                            className="btn-primary text-sm px-5 py-2.5"
                        >
                            Get Started
                        </button>
                    </div>

                    {/* Mobile hamburger */}
                    <button
                        id="nav-mobile-menu-btn"
                        className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileMenuOpen ? <X size={22} className="text-gray-700" /> : <Menu size={22} className="text-gray-700" />}
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            {mobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="md:hidden bg-white border-t border-gray-100 px-4 py-5 space-y-4 shadow-xl"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="block text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors py-1"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <div className="pt-4 flex flex-col gap-3">
                        <button
                            type="button"
                            onClick={() => { setMobileMenuOpen(false); handleLogin(); }}
                            className="text-sm font-semibold text-center text-gray-700 hover:text-indigo-600 transition-colors"
                        >
                            Login
                        </button>
                        <button
                            type="button"
                            onClick={() => { setMobileMenuOpen(false); handleLogin(); }}
                            className="btn-primary text-sm text-center"
                        >
                            Get Started
                        </button>
                    </div>
                </motion.div>
            )}
        </motion.nav>
    );
};

export default Navbar;
