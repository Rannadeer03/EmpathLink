import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '../hooks';

const DashboardRedirect: React.FC = () => {
    const navigate = useNavigate();
    const user = useAppSelector((state) => state.auth.user);

    useEffect(() => {
        if (user) {
            if (user.role === 'speaker') {
                navigate('/speaker/home');
            } else {
                navigate('/listener/home');
            }
        } else {
            navigate('/login');
        }
    }, [user, navigate]);

    return (
        <div className="flex h-screen items-center justify-center">
            <div className="animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-indigo-600"></div>
        </div>
    );
};

export default DashboardRedirect;
