import {
    BookOpen,
    Headphones,
    LayoutDashboard,
    LogOut,
    Menu,
    Shield,
    User,
    X,
    Zap,
} from 'lucide-react';
import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../hooks';
import { logout } from '../../store/slices/authSlice';

const commonItems = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/profile', label: 'My Profile', icon: User },
];

const listenerItems = [
    ...commonItems,
    { to: '/listener/rooms', label: 'Listening Rooms', icon: Headphones },
    { to: '/listener/training', label: 'Training Center', icon: BookOpen },
    { to: '/listener/badges', label: 'My Badges', icon: Shield },
];

const speakerItems = [
    ...commonItems,
    { to: '/speaker/create', label: 'Create Circle', icon: Zap },
    { to: '/speaker/analytics', label: 'Session Analytics', icon: Shield },
];

interface AppLayoutProps {
    children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const user = useAppSelector((state) => state.auth.user);
    const navItems = user?.role === 'speaker' ? speakerItems : listenerItems;
    const [sidebarOpen, setSidebarOpen] = useState(false);

    React.useEffect(() => {
        console.log("[Layout] AppLayout mounted");
        return () => console.log("[Layout] AppLayout unmounted");
    }, []);

    const handleLogout = async () => {
        await dispatch(logout());
        navigate('/');
    };

    const SidebarContent = () => (
        <div className="flex flex-col h-full">
            {/* Logo */}
            <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
                <div className="w-9 h-9 rounded-xl bg-indigo-400/30 flex items-center justify-center">
                    <Zap size={18} className="text-indigo-200" />
                </div>
                <span className="text-lg font-extrabold text-white tracking-tight">EmpathLink</span>
            </div>

            {/* Nav items */}
            <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
                {navItems.map(({ to, label, icon: Icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        onClick={() => setSidebarOpen(false)}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${isActive
                                ? 'bg-indigo-500/30 text-white shadow-md shadow-indigo-900/20'
                                : 'text-indigo-200 hover:bg-white/10 hover:text-white'
                            }`
                        }
                    >
                        <Icon size={18} />
                        {label}
                    </NavLink>
                ))}
            </nav>

            {/* Logout */}
            <div className="px-3 py-4 border-t border-white/10">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-indigo-200 hover:bg-red-500/20 hover:text-red-300 transition-all duration-200"
                >
                    <LogOut size={18} />
                    Sign Out
                </button>
            </div>
        </div>
    );

    return (
        <div className="flex h-screen overflow-hidden bg-gray-50">
            {/* Desktop sidebar */}
            <aside
                className="hidden lg:flex flex-col w-60 flex-shrink-0"
                style={{ background: 'linear-gradient(180deg, #1e1b4b 0%, #312e81 100%)' }}
            >
                <SidebarContent />
            </aside>

            {/* Mobile sidebar overlay */}
            {sidebarOpen && (
                <div className="lg:hidden fixed inset-0 z-50 flex">
                    <div
                        className="absolute inset-0 bg-black/60"
                        onClick={() => setSidebarOpen(false)}
                    />
                    <aside
                        className="relative flex flex-col w-64 z-10"
                        style={{ background: 'linear-gradient(180deg, #1e1b4b 0%, #312e81 100%)' }}
                    >
                        <button
                            className="absolute top-4 right-4 text-indigo-200 hover:text-white"
                            onClick={() => setSidebarOpen(false)}
                        >
                            <X size={20} />
                        </button>
                        <SidebarContent />
                    </aside>
                </div>
            )}

            {/* Main content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Topbar */}
                <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3 flex items-center justify-between flex-shrink-0">
                    <button
                        className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-600"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <Menu size={20} />
                    </button>
                    <div className="hidden lg:block" />
                    <div className="flex items-center gap-3">
                        <span className="text-sm text-gray-500 hidden sm:block">Demo User</span>
                        <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                            DU
                        </div>
                    </div>
                </header>

                {/* Page content */}
                <main className="flex-1 overflow-y-auto">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AppLayout;
