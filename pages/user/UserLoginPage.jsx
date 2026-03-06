import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthLayout from '../../components/AuthLayout';
import { useAuth } from '../../context/AuthContext';

const UserLoginPage = () => {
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
        const result = await login({ email, password }, 'user');
        setLoading(false);
        if (result.success) {
            navigate('/dashboard');
        } else if (result.requireVerification) {
            navigate('/verify-email', { state: { email: result.email } });
        } else {
            setError(result.error || 'Invalid email or password.');
        }
    };

    return (
        <AuthLayout title="User Login" subtitle="Welcome to User panel!">
            <h2 className="text-3xl font-extrabold text-gray-900 mb-8 tracking-tight">Sign in to your account</h2>
            {error && <p className="text-red-600 mb-6 bg-red-50 p-4 rounded-xl border border-red-100 text-sm font-medium">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="mb-5">
                    <label className="block text-gray-700 text-sm font-semibold mb-2" htmlFor="email">
                        Email Address
                    </label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-3 bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-brand-500 transition-colors"
                        placeholder="you@example.com"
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
                    <Link to="/reset-password" className="font-medium text-sm text-brand-600 hover:text-brand-500 transition-colors">
                        Forgot password?
                    </Link>
                </div>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-brand-600 hover:bg-brand-700 disabled:bg-brand-400 text-white font-bold py-3.5 px-4 rounded-xl focus:outline-none focus:ring-4 focus:ring-brand-100 transition-all shadow-md hover:shadow-lg"
                >
                    {loading ? 'Signing in...' : 'Sign in'}
                </button>
                <p className="text-center mt-8 text-gray-600 text-sm">
                    Don't have an account?{' '}
                    <Link to="/register" className="font-semibold text-brand-600 hover:text-brand-500 transition-colors">
                        Create an account
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
};

export default UserLoginPage;
