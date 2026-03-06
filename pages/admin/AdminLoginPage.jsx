import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/AuthLayout';
import { useAuth } from '../../context/AuthContext';

const AdminLoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        const result = await login({ email, password }, 'admin');
        setLoading(false);
        if (result.success) {
            navigate('/admin/dashboard');
        } else if (result.requireVerification) {
            navigate('/verify-email', { state: { email: result.email } });
        } else {
            setError(result.error || 'Invalid credentials or not an admin account.');
        }
    };

    return (
        <AuthLayout title="Admin Login" subtitle="Welcome to Admin portal!">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-8 tracking-tight">Admin Sign in</h2>
            {error && <p className="text-red-600 mb-6 bg-red-50 p-4 rounded-xl border border-red-100 text-sm font-medium">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="mb-5">
                    <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="email">
                        Admin Email Address
                    </label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-3 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-500 transition-colors"
                        placeholder="admin@portal.com"
                        required
                    />
                </div>
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="password">
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-3 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-500 transition-colors"
                        placeholder="••••••••"
                        required
                    />
                </div>
                <div className="flex items-center justify-between mb-8">
                    <Link to="/admin/reset-password" className="font-medium text-sm text-brand-600 hover:text-brand-500 transition-colors">
                        Forgot admin password?
                    </Link>
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-slate-800 hover:bg-slate-900 disabled:bg-slate-400 text-white font-bold py-3.5 px-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-slate-200 transition-all shadow-md hover:shadow-lg"
                >
                    {loading ? 'Authenticating...' : 'Sign in to Admin Dashboard'}
                </button>
            </form>
        </AuthLayout>
    );
};

export default AdminLoginPage;
