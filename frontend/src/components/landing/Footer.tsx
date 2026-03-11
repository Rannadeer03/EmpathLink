import React from 'react';
import { Twitter, Github, Linkedin, Instagram, Heart } from 'lucide-react';

const footerLinks = {
    Product: ['Features', 'How It Works', 'Pricing', 'Changelog'],
    Company: ['About Us', 'Blog', 'Careers', 'Press'],
    Community: ['Listening Circles', 'Training Center', 'Certification', 'Partners'],
    Support: ['Help Center', 'Privacy Policy', 'Terms of Service', 'Contact'],
};

const socialLinks = [
    { icon: <Twitter size={18} />, label: 'Twitter', href: '#' },
    { icon: <Linkedin size={18} />, label: 'LinkedIn', href: '#' },
    { icon: <Github size={18} />, label: 'GitHub', href: '#' },
    { icon: <Instagram size={18} />, label: 'Instagram', href: '#' },
];

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-900 text-gray-400 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-6 gap-8 mb-12">
                    {/* Logo & tagline — spans 2 cols on md */}
                    <div className="col-span-2">
                        <a href="#" className="flex items-center gap-2.5 mb-4 group">
                            <div
                                className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-extrabold text-sm"
                                style={{ background: 'linear-gradient(135deg, #4F46E5, #6366F1)' }}
                            >
                                EL
                            </div>
                            <span className="text-lg font-extrabold text-white group-hover:text-indigo-400 transition-colors">
                                EmpathLink
                            </span>
                        </a>
                        <p className="text-sm text-gray-500 leading-relaxed max-w-[220px]">
                            A safe space to speak and a community that listens. Building empathy, one conversation at a time.
                        </p>
                        {/* Social icons */}
                        <div className="flex gap-3 mt-6">
                            {socialLinks.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    aria-label={s.label}
                                    className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-indigo-600 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-200"
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Link columns */}
                    {Object.entries(footerLinks).map(([group, links]) => (
                        <div key={group}>
                            <p className="text-xs font-bold uppercase tracking-widest text-gray-500 mb-4">{group}</p>
                            <ul className="space-y-2.5">
                                {links.map((link) => (
                                    <li key={link}>
                                        <a
                                            href="#"
                                            className="text-sm text-gray-400 hover:text-indigo-400 transition-colors"
                                        >
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-gray-500">
                        © {new Date().getFullYear()} EmpathLink. All rights reserved.
                    </p>
                    <p className="text-xs text-gray-500 flex items-center gap-1.5">
                        Made with <Heart size={12} className="text-rose-500 fill-rose-500" /> for a more empathetic world
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
