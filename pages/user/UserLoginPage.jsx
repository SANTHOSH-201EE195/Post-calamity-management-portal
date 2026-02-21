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
            <h2 className="text-3xl font-bold text-gray-800 mb-6">SIGN IN</h2>
            {error && <p className="text-red-500 mb-4 bg-red-50 p-2 rounded">{error}</p>}
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="email">
                        Email:
                    </label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Your email address"
                        required
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                        Password:
                    </label>
                    <input
                        id="password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full p-2.5 bg-white border border-gray-300 text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Password"
                        required
                    />
                </div>
                <Link to="/reset-password" className="inline-block align-baseline font-bold text-sm text-blue-500 hover:text-blue-800 mb-6 block">
                    Forgot password?
                </Link>
                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-[#E2A051] hover:bg-[#ca9045] disabled:bg-gray-400 text-white font-bold py-3 px-4 rounded focus:outline-none transition-colors"
                >
                    {loading ? 'Signing in...' : 'Sign In'}
                </button>
                <p className="text-center mt-6">
                    <Link to="/register" className="font-bold text-sm text-blue-500 hover:text-blue-800">
                        Don't have an account? Register
                    </Link>
                </p>
            </form>
        </AuthLayout>
    );
};

export default UserLoginPage;
